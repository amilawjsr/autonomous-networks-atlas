// The 3D stage: one renderer, one camera, one particle cloud that rebuilds itself into every new scene.
import * as T from 'three';
import { Kit, C } from './kit.js'; import { SCENES, use } from './scenes.js';
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const FMAX = 760;

export function createWorld(canvas, layer, { onPick, data }) {
  use(data);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); R.setClearColor(0, 0);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(36, 1, .1, 200); scene.fog = new T.Fog(0x0a171c, 26, 70);
  scene.add(new T.HemisphereLight(0xdff3ff, 0x10242b, 1.7)); const key = new T.DirectionalLight(0xfff1dc, 2.2); key.position.set(6, 11, 8); scene.add(key); const rim = new T.DirectionalLight(0x6fa8ff, 1.1); rim.position.set(-8, 4, -7); scene.add(rim);

  /* The cloud. Every particle knows where it was and where it goes next. */
  const N = Math.min(innerWidth, innerHeight) < 700 ? 1500 : 2400, from = new Float32Array(N * 3), to = new Float32Array(N * 3), cf = new Float32Array(N * 3), ct = new Float32Array(N * 3), rnd = new Float32Array(N), cg = new T.BufferGeometry();
  for (let i = 0; i < N; i++) { rnd[i] = Math.random(); const a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1), r = 9 + Math.random() * 8; from.set([r * Math.sin(b) * Math.cos(a), r * Math.cos(b), r * Math.sin(b) * Math.sin(a)], i * 3); to.set(from.subarray(i * 3, i * 3 + 3), i * 3); cf.fill(.5, i * 3, i * 3 + 3); ct.fill(.5, i * 3, i * 3 + 3); }
  for (const [k, a, s] of [['position', from, 3], ['to', to, 3], ['cf', cf, 3], ['ct', ct, 3], ['rnd', rnd, 1]]) cg.setAttribute(k, new T.BufferAttribute(a, s));
  const cm = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { p: { value: 1 }, t: { value: 0 }, a: { value: .5 }, px: { value: 1 } },
    vertexShader: `attribute vec3 to,cf,ct;attribute float rnd;uniform float p,t,px;varying vec3 c;varying float f;
    void main(){float k=smoothstep(0.,1.,clamp(p*1.7-rnd*.7,0.,1.));vec3 q=mix(position,to,k);float w=sin(k*3.1416);float an=w*(1.6+rnd*2.);q.xz=mat2(cos(an),-sin(an),sin(an),cos(an))*q.xz;q*=1.+w*.35;q.y+=w*(rnd-.5)*5.;
    q+=.05*vec3(sin(t*.7+rnd*40.),cos(t*.6+rnd*70.),sin(t*.5+rnd*90.));vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(px*(1.2+rnd*1.9)*(26./-m.z)*(1.+w*.9),px*9.);c=mix(cf,ct,k);f=.45+.55*sin(t*(.6+rnd)+rnd*30.)*.5+w*.5;}`,
    fragmentShader: `uniform float a;varying vec3 c;varying float f;void main(){float d=length(gl_PointCoord-.5);float s=smoothstep(.5,.05,d);gl_FragColor=vec4(c,s*a*f);}` });
  const cloud = new T.Points(cg, cm); cloud.frustumCulled = false; scene.add(cloud); let cloudA = .5, cloudP = 1;
  const reform = fn => { const p = cm.uniforms.p.value, L = [0, 0, 0, 0, 0, 0], col = new T.Color();
    for (let i = 0; i < N; i++) { const k = Math.min(1, Math.max(0, p * 1.7 - rnd[i] * .7)); for (let j = 0; j < 3; j++) { const q = i * 3 + j; from[q] += (to[q] - from[q]) * k; cf[q] += (ct[q] - cf[q]) * k; } const o = fn(i / N, i, rnd[i]) || L; to[i * 3] = o[0]; to[i * 3 + 1] = o[1]; to[i * 3 + 2] = o[2]; col.set(o[3] || C.dust); ct[i * 3] = col.r; ct[i * 3 + 1] = col.g; ct[i * 3 + 2] = col.b; }
    for (const k of ['position', 'to', 'cf', 'ct']) cg.attributes[k].needsUpdate = true; cm.uniforms.p.value = still.matches ? 1 : 0; cloudP = 1; };

  /* Streams: small lights that travel along a path, and show the direction. */
  const fp = new Float32Array(FMAX * 3), fc = new Float32Array(FMAX * 3), fs = new Float32Array(FMAX), fg = new T.BufferGeometry(); fg.setAttribute('position', new T.BufferAttribute(fp, 3)); fg.setAttribute('col', new T.BufferAttribute(fc, 3)); fg.setAttribute('sz', new T.BufferAttribute(fs, 1));
  const fm = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { px: { value: 1 } }, vertexShader: 'attribute vec3 col;attribute float sz;uniform float px;varying vec3 c;varying float a;void main(){c=col;a=min(1.,sz*4.);vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=sz*px*(330./-m.z);}', fragmentShader: 'varying vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;float g=pow(max(0.,1.-d),2.2);gl_FragColor=vec4(mix(c,vec3(1.),smoothstep(.45,0.,d)*.75),g*a);}' });
  const streams = new T.Points(fg, fm); streams.frustumCulled = false; scene.add(streams);

  let cur = null, beat = null, old = [], W = 1, H = 1, ins = { t: 0, r: 0, b: 0, l: 0 }, running = false, raf = 0, last = 0, time = 0, spin = true, tags = [];
  const view = { az: .5, el: .4, d: 16, x: 0, y: 0, z: 0 }, goal = { ...view }, user = { az: 0, el: 0, z: 1, vx: 0 }, lead = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); lead.setAttribute('class', 'leads'); layer.append(lead);
  const cache = {}, make = n => cache[n] ||= SCENES[n](new Kit(n));

  function go(b) { // b: one step of a chapter
    const k = make(b.s), fresh = cur !== k; beat = b;
    if (fresh) { if (cur) { cur.bye = 1; if (!old.includes(cur)) old.push(cur); } old = old.filter(x => x !== k); cur = k; k.bye = 0; k.age = 0; scene.add(k.root); if (still.matches) k.enter = 1; reform(k.cloudFn); for (const p of Object.values(k.parts)) { p.v = Math.min(p.v, .02); } }
    if ('focus' in b) k.focus(b.focus);
    const show = b.only ? new Set(b.only) : b.show === undefined ? null : new Set(b.show.split(' ')), dim = b.dimx ? new Set(Object.keys(k.parts).filter(n => !b.dimx.includes(n))) : new Set((b.dim || '').split(' ')), flow = new Set((b.flow || '').split(' ')); let i = 0;
    for (const [n, p] of Object.entries(k.parts)) { const on = !show || show.has(n) || show.has(p.group); p.tv = on ? 1 : 0; p.to = dim.has(n) || dim.has(p.group) ? .22 : 1; const m = b.p?.[n] || (b.layout && k.layouts?.[b.layout][n]) || p.base; p.tp.set(m[0], m[1], m[2]); p.ts = b.z?.[n] || 1; p.wait = on && p.v < .5 ? Math.min(.9, (fresh ? .35 : 0) + i++ * .045) : 0; }
    for (const [n, f] of Object.entries(k.flows)) f.ta = flow.has(n) || flow.has(f.group) ? 1 : 0;
    k.mode = b.mode; k.set?.(b.mode, b); if (b.cloudA !== undefined) cloudA = b.cloudA; else cloudA = .34;
    Object.assign(goal, { az: b.az ?? .5, el: b.el ?? .38, el0: b.el ?? .38, r: b.r ?? 5, h: b.h ?? (b.r ?? 5) * .72, x: b.at?.[0] ?? 0, y: b.at?.[1] ?? 0, z: b.at?.[2] ?? 0 }); if (b.focus) { const q = k.wpos[b.focus]; Object.assign(goal, { x: q[0], y: q[1], z: q[2], az: Math.atan2(q[0], q[2]) }); } spin = !b.still; if (b.near) { const v = V(), q = k.tags[b.near]; if (q) { q.at(v); Object.assign(goal, { x: v.x, y: v.y - 1, z: v.z }); } } user.az = user.el = 0; user.z = 1; user.vx = 0; fit(); label(b); if (still.matches) Object.assign(view, goal);
  }
  function fit() { // the camera moves back until the important part fits in the free area
    if (!goal.r) return; const fw = Math.max(80, W - ins.l - ins.r), fh = Math.max(80, H - ins.t - ins.b), tv = Math.tan(cam.fov * Math.PI / 360), perPx = tv / (H / 2); const tall = fh / fw; if (goal.el0 > .15 && goal.el0 < .8 && beat && !beat.still) goal.el = goal.el0 + Math.min(.24, Math.max(0, tall - .7) * .35); goal.d = Math.max(goal.r / (fw / 2 * perPx), goal.h / (fh / 2 * perPx)) + 1;
    cam.aspect = W / H; cam.setViewOffset(W, H, (ins.r - ins.l) / 2, (ins.b - ins.t) / 2, W, H); cam.updateProjectionMatrix();
  }
  function label(b) {
    tags.forEach(t => { t.el.classList.remove('in'); setTimeout(() => t.el.remove(), 250); }); lead.innerHTML = ''; const list = b.tagx || (b.tags || '').split(' ').filter(Boolean);
    tags = list.map((n, i) => { const d = cur.tags[n]; if (!d) { console.warn('no tag', n); return null; } const el = document.createElement(d.go ? 'button' : 'span'); el.className = 'tag' + ((b.say?.[n] || d.text).length < 3 ? ' sm' : ''); el.style.setProperty('--c', '#' + new T.Color(d.c || '#fff').getHexString()); el.textContent = b.say?.[n] || d.text; if (d.go) { el.onclick = () => onPick(d.go); } layer.append(el); const ln = document.createElementNS('http://www.w3.org/2000/svg', 'path'); lead.append(ln); setTimeout(() => el.classList.add('in'), 420 + i * 90); return { d, el, ln, w: 0, x: 0, y: 0, dx: 0, dy: 0, first: true }; }).filter(Boolean);
  }
  const tmp = V(), up = V(0, 1, 0);
  function place(dt) { // labels stay on screen and never cover each other
    const L = []; for (const t of tags) { t.d.at(tmp); tmp.project(cam); t.ax = (tmp.x * .5 + .5) * W; t.ay = (-tmp.y * .5 + .5) * H; if (!t.w) { t.w = t.el.offsetWidth; t.h = t.el.offsetHeight; } const side = t.d.side || 0; t.wx = Math.min(W - ins.r - t.w - 8, Math.max(ins.l + 8, t.ax - t.w / 2 + side * (t.w / 2 + 14))); t.wy = Math.min(H - ins.b - t.h - 6, Math.max(ins.t + 6, t.ay - (t.d.side ? t.h / 2 : t.h + 12))); L.push(t); }
    L.sort((a, b) => a.wy - b.wy); for (let r = 0; r < 6; r++) for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j], ox = Math.min(a.wx + a.w, b.wx + b.w) - Math.max(a.wx, b.wx) + 6, oy = Math.min(a.wy + a.h, b.wy + b.h) - Math.max(a.wy, b.wy) + 5; if (ox > 0 && oy > 0) { if (a.wy > b.wy) { a.wy += oy / 2; b.wy -= oy / 2; } else { a.wy -= oy / 2; b.wy += oy / 2; } a.wy = Math.min(H - ins.b - a.h - 6, Math.max(ins.t + 6, a.wy)); b.wy = Math.min(H - ins.b - b.h - 6, Math.max(ins.t + 6, b.wy)); } }
    for (const t of L) { if (t.first) { t.x = t.wx; t.y = t.wy; t.first = false; } t.x = damp(t.x, t.wx, 14, dt); t.y = damp(t.y, t.wy, 14, dt); t.el.style.transform = `translate(${t.x.toFixed(1)}px,${t.y.toFixed(1)}px)`; const cx = Math.min(t.x + t.w - 10, Math.max(t.x + 10, t.ax)), cy = t.ay > t.y + t.h ? t.y + t.h : t.ay < t.y ? t.y : t.ay, far = Math.hypot(cx - t.ax, cy - t.ay) > 9; t.ln.setAttribute('d', far && t.el.classList.contains('in') && t.ax > -20 && t.ax < W + 20 && t.ay > -20 && t.ay < H + 20 ? `M${cx.toFixed(1)} ${cy.toFixed(1)}L${t.ax.toFixed(1)} ${t.ay.toFixed(1)}` : 'M0 0'); }
  }
  function tick(k, dt, act) {
    k.age += dt; k.vis = damp(k.vis ?? 0, act ? 1 : 0, act ? 3.4 : 8, dt); let i = 0;
    for (const p of Object.values(k.parts)) { if (p.wait > 0 && act) { p.wait -= dt; } const tv = act ? (p.wait > 0 ? 0 : p.tv) : 0; if (still.matches) { p.v = tv; p.o = p.to; p.obj.position.copy(p.tp); p.s = p.ts; } else { p.v = damp(p.v, tv, act ? 6 : 10, dt); p.o = damp(p.o, p.to, 7, dt); p.obj.position.lerp(p.tp, 1 - Math.exp(-4.5 * dt)); p.s = damp(p.s, p.ts, 5, dt); } p.obj.visible = p.v > .012; if (p.obj.visible) { const e = p.v < 1 ? 1 - Math.pow(1 - p.v, 2) : 1; p.obj.scale.setScalar(Math.max(.001, e * p.s)); p.fade(p.o); } i++; }
    if (act || k.vis > .02) k.tick?.(time, still.matches ? 0 : dt, k);
  }
  function flows(dt) {
    let n = 0; const c = new T.Color(), all = cur ? [cur, ...old] : old;
    for (const k of all) for (const f of Object.values(k.flows)) { f.a = damp(f.a, k === cur ? f.ta : 0, k === cur ? 4 : 9, dt); f.line.material.opacity = f.a * .6; f.line.visible = f.a > .02; if (f.a < .03) continue; f.t = (f.t + dt * f.speed * (still.matches ? 0 : 1)) % 1; c.set(f.c); for (let i = 0; i < f.n && n < FMAX; i++) for (let q = 0; q < 3 && n < FMAX; q++) { const u = (f.t + i / f.n - q * .012 + 1) % 1; f.at(u, tmp); fp[n * 3] = tmp.x; fp[n * 3 + 1] = tmp.y; fp[n * 3 + 2] = tmp.z; fc[n * 3] = c.r; fc[n * 3 + 1] = c.g; fc[n * 3 + 2] = c.b; fs[n] = f.size * f.a * (1 - q * .28) * Math.min(1, u * 12, (1 - u) * 12); n++; } }
    fs.fill(0, n); fg.setDrawRange(0, n); for (const a of ['position', 'col', 'sz']) fg.attributes[a].needsUpdate = true;
  }
  function frame(now) {
    if (!running) return; raf = requestAnimationFrame(frame); step(Math.min(.05, (now - last) / 1000 || .016)); last = now;
  }
  function step(dt) {
    time += dt; cm.uniforms.t.value = still.matches ? 0 : time; cm.uniforms.p.value = Math.min(1, cm.uniforms.p.value + dt / 1.7); cm.uniforms.a.value = damp(cm.uniforms.a.value, cm.uniforms.p.value < .8 ? .95 : cloudA, 3, dt);
    if (cur) tick(cur, dt, true); old = old.filter(k => { tick(k, dt, false); if (k.vis < .03 && Object.values(k.parts).every(p => p.v < .02)) { scene.remove(k.root); return false; } return true; }); flows(dt);
    if (!drag.on) { user.az += user.vx * dt; user.vx *= Math.exp(-3 * dt); } const k = still.matches ? 60 : 3.2, sway = still.matches || !spin ? 0 : Math.sin(time * .22) * .13;
    for (const q of ['az', 'el', 'd', 'x', 'y', 'z']) view[q] = damp(view[q], goal[q], k, dt);
    const az = view.az + user.az + sway, el = Math.min(1.45, Math.max(-.25, view.el + user.el)), d = view.d / user.z; cam.position.set(view.x + d * Math.cos(el) * Math.sin(az), view.y + d * Math.sin(el), view.z + d * Math.cos(el) * Math.cos(az)); cam.up.copy(up); cam.lookAt(view.x, view.y, view.z); cam.updateMatrixWorld(); scene.fog.near = d + 6; scene.fog.far = d + 42;
    place(dt); R.render(scene, cam);
  }
  function resize() { const b = layer.getBoundingClientRect(); if (!b.width) return; W = b.width; H = b.height; const dpr = Math.min(2, devicePixelRatio || 1); R.setPixelRatio(dpr); R.setSize(W, H, false); cm.uniforms.px.value = fm.uniforms.px.value = dpr * Math.min(1.15, Math.max(.75, H / 800)); lead.setAttribute('viewBox', `0 0 ${W} ${H}`); fit(); }

  /* Touch: drag to turn, pinch to come closer, tap a thing to open it. */
  const drag = { on: false }, pt = new Map(), ray = new T.Raycaster(), m = new T.Vector2(); let moved = 0, pinch = 0;
  const hit = e => { const b = canvas.getBoundingClientRect(); m.set((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1); ray.setFromCamera(m, cam); if (!cur) return null; for (const h of ray.intersectObjects(Object.values(cur.parts).filter(p => p.v > .6 && p.go).map(p => p.obj), true)) { if (!h.object.isMesh) continue; let o = h.object; while (o && !o.userData.part) o = o.parent; if (o) return cur.pick?.(h, o.userData.part) || o.userData.part.go; } return null; };
  canvas.addEventListener('pointerdown', e => { pt.set(e.pointerId, [e.clientX, e.clientY]); moved = pt.size > 1 ? 99 : 0; drag.on = true; user.vx = 0; pinch = 0; });
  addEventListener('pointermove', e => { const o = pt.get(e.pointerId); if (!o) { if (e.target === canvas && e.pointerType === 'mouse') canvas.style.cursor = hit(e) ? 'pointer' : 'grab'; return; } const dx = e.clientX - o[0], dy = e.clientY - o[1]; pt.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy); if (pt.size === 1) { user.az -= dx * .0075; user.vx = user.vx * .6 - dx * .0075 * 24; if (canvas.dataset.pan !== 'y') user.el = Math.min(1.2, Math.max(-.7, user.el + dy * .005)); } else { const [a, b] = [...pt.values()], q = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) user.z = Math.min(3.4, Math.max(.6, user.z * q / pinch)); pinch = q; } });
  const end = e => { if (!pt.delete(e.pointerId)) return; pinch = 0; if (!pt.size) drag.on = false; if (e.type === 'pointerup' && moved < 9) { const g = hit(e); if (g) onPick(g); } }; addEventListener('pointerup', end); addEventListener('pointercancel', end);
  canvas.addEventListener('wheel', e => { if (canvas.dataset.pan === 'y') return; e.preventDefault(); user.z = Math.min(3.4, Math.max(.6, user.z * Math.exp(-e.deltaY * .0012))); }, { passive: false });
  addEventListener('resize', resize); document.addEventListener('visibilitychange', () => { last = performance.now(); });
  resize();
  return { go, resize, inset(t, r, b, l) { ins = { t, r, b, l }; tags.forEach(x => x.w = 0); fit(); }, run(on) { if (on === running) return; running = on; if (on) { last = performance.now(); raf = requestAnimationFrame(frame); } else cancelAnimationFrame(raf); }, zoom(f) { user.z = Math.min(3.4, Math.max(.6, user.z * f)); }, home() { user.az = user.el = user.vx = 0; user.z = 1; }, set spin(v) { spin = v; }, focus(name) { const p = cur?.parts[name]; if (p) Object.assign(goal, { x: p.tp.x, y: p.tp.y, z: p.tp.z }); }, step, get scene() { return cur; }, get info() { return R.info.render; }, get tags() { return tags; } };
}
