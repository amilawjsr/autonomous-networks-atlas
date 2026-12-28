// The 3D stage: one renderer, one camera, one scene at a time.
import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'; import { Kit, C } from './kit.js'; import { SCENES, use } from './scenes.js'; import { SCENES2, use2 } from './scenes2.js';
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const FMAX = 760;

export function createWorld(canvas, layer, { onPick, onZoom = () => {}, name = () => '', data }) {
  use(data); use2(data); const ALL = { ...SCENES }; for (const [n, f] of Object.entries(SCENES2)) ALL[n] = k => (f(k), k);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); R.setClearColor(0, 0); R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.06; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(36, 1, .1, 200); scene.fog = new T.Fog(0x0a171c, 26, 70);
  const pm = new T.PMREMGenerator(R); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .42; pm.dispose();
  scene.add(new T.HemisphereLight(0xdff3ff, 0x10242b, .75)); const key = new T.DirectionalLight(0xfff1dc, 2.1); key.position.set(6, 13, 8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0006; key.shadow.normalBias = .03; Object.assign(key.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 40 }); scene.add(key); const rim = new T.DirectionalLight(0x6fa8ff, 1.3); rim.position.set(-8, 5, -7); scene.add(rim);

  /* Streams: small lights that travel along a path, and show the direction. */
  const fp = new Float32Array(FMAX * 3), fc = new Float32Array(FMAX * 3), fs = new Float32Array(FMAX), fg = new T.BufferGeometry(); fg.setAttribute('position', new T.BufferAttribute(fp, 3)); fg.setAttribute('col', new T.BufferAttribute(fc, 3)); fg.setAttribute('sz', new T.BufferAttribute(fs, 1));
  const fm = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { px: { value: 1 } }, vertexShader: 'attribute vec3 col;attribute float sz;uniform float px;varying vec3 c;varying float a;void main(){c=col;a=min(1.,sz*4.);vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=sz*px*(330./-m.z);}', fragmentShader: 'varying vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;float g=pow(max(0.,1.-d),2.2);gl_FragColor=vec4(mix(c,vec3(1.),smoothstep(.45,0.,d)*.75),g*a);}' });
  const streams = new T.Points(fg, fm); streams.frustumCulled = false; scene.add(streams);

  let cur = null, beat = null, old = [], W = 1, H = 1, ins = { t: 0, r: 0, b: 0, l: 0 }, insT = ins, running = false, raf = 0, last = 0, time = 0, spin = true, tags = [], dets = [], dpr = Math.min(2, devicePixelRatio || 1), hotTag = null;
  const view = { az: .5, el: .4, d: 16, x: 0, y: 0, z: 0 }, goal = { ...view }, user = { az: 0, el: 0, z: 1, zt: 1, vx: 0, x: 0, y: 0, xt: 0, yt: 0 }, lead = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); lead.setAttribute('class', 'leads'); layer.append(lead);
  const cache = {}, make = n => cache[n] ||= (n.startsWith('tree:') && trees(n), ALL[n.split(':')[0]](new Kit(n))), seenT = [];
  // Only the last few document trees stay in memory.
  const trees = n => { seenT.push(n); if (seenT.length > 4) { const o = seenT.shift(), k = cache[o]; if (!k || k === cur || old.includes(k)) return; k.root.traverse(q => { for (const m of q.material ? [q.material].flat() : []) m.map?.dispose(); }); delete cache[o]; } };

  function go(b) { // b: one step of a chapter
    const k = make(b.s), fresh = cur !== k; beat = b;
    if (fresh) { if (cur) { cur.bye = 1; if (!old.includes(cur)) old.push(cur); } old = old.filter(x => x !== k); cur = k; k.bye = 0; k.age = 0; scene.add(k.root); if (still.matches) k.enter = 1; for (const p of Object.values(k.parts)) { p.v = Math.min(p.v, .02); } }
    k.prep?.(b); if ('focus' in b) k.focus(b.focus);
    const show = b.only ? new Set(b.only) : b.show === undefined ? null : new Set(b.show.split(' ')), dim = b.dimx ? new Set(Object.keys(k.parts).filter(n => !b.dimx.includes(n))) : new Set((b.dim || '').split(' ')), flow = new Set((b.flow || '').split(' ')); let i = 0;
    for (const [n, p] of Object.entries(k.parts)) { const on = !show || show.has(n) || show.has(p.group); p.tv = on ? 1 : 0; p.to = dim.has(n) || dim.has(p.group) ? .22 : 1; const lay = b.layout || (W < 700 && k.layouts?.slim ? 'slim' : ''), m = b.p?.[n] || (lay && k.layouts?.[lay][n]) || p.base; p.tp.set(m[0], m[1], m[2]); p.ts = b.z?.[n] || m[3] || 1; p.wait = on && p.v < .5 ? Math.min(.9, (fresh ? .35 : 0) + i++ * .045) : 0; }
    for (const [n, f] of Object.entries(k.flows)) f.ta = flow.has(n) || flow.has(f.group) ? 1 : 0;
    k.mode = b.mode; k.set?.(b.mode, b);
    Object.assign(goal, { az: b.az ?? .5, el: b.el ?? .38, el0: b.el ?? .38, r: b.r ?? 5, h: b.h ?? (b.r ?? 5) * .72, x: b.at?.[0] ?? 0, y: b.at?.[1] ?? 0, z: b.at?.[2] ?? 0 }); if (b.focus) { const q = k.wpos[b.focus]; Object.assign(goal, { x: q[0], y: q[1], z: q[2], az: Math.atan2(q[0], q[2]) }); } spin = !b.still; if (b.near) { const v = V(), q = k.tags[b.near]; if (q) { q.at(v); Object.assign(goal, { x: v.x, y: v.y - 1, z: v.z }); } } home(); hotTag = null; layer.classList.remove('spot'); clearDet(); fit(); label(b); if (still.matches) Object.assign(view, goal);
  }
  const zoomTo = (z, sx = 0, sy = 0) => { z = Math.min(7, Math.max(.55, z)); const h = Math.tan(cam.fov * Math.PI / 360) / (H / 2) * goal.d, k = 1 / user.zt - 1 / z; user.xt += sx * h * k; user.yt -= sy * h * k; user.zt = z; if (z <= 1) { user.xt *= .5; user.yt *= .5; } if (z <= .98) user.xt = user.yt = 0; clampPan(); onZoom(z); };
  const clampPan = () => { const m = goal.d * .55; user.xt = Math.min(m, Math.max(-m, user.xt)); user.yt = Math.min(m, Math.max(-m, user.yt)); };
  const home = () => { user.az = user.el = user.vx = user.xt = user.yt = 0; user.zt = 1; onZoom(1); };
  const free = () => ({ w: Math.max(80, W - ins.l - ins.r), h: Math.max(80, H - ins.t - ins.b) });
  // Every corner of everything that matters must be inside the free area. The best distance and centre follow directly.
  function points() {
    const P = [], v = V(); if (!cur || !beat) return P; for (const p of Object.values(cur.parts)) { if (!p.tv || p.name === 'ground' || p.group === 'ground' || p.bb.isEmpty()) continue; const { min: a, max: b } = p.bb; for (let i = 0; i < 8; i++) P.push(v.set(i & 1 ? a.x : b.x, i & 2 ? a.y : b.y, i & 4 ? a.z : b.z).multiplyScalar(p.ts).add(p.tp).clone()); }
    for (const n of (beat.tags || '').split(' ')) { const t = cur.tags[n]; if (!t) continue; if (Array.isArray(t.where)) { P.push(V(...t.where)); if (t.side && cur.name === 'levels') P.push(V(...t.where).add(V(t.side * (W < 700 ? 3.6 : 1.9), 0, 0))); } else if (t.where?.tp) P.push(t.where.tp.clone().setY(t.where.tp.y + t.dy * t.where.ts)); }
    for (const f of Object.values(cur.flows)) if (f.ta) for (let i = 0; i <= 90; i += 15) P.push(f.lut[i]); return P;
  }
  // The next picture is built and compiled while you read this one, so the step to it never stutters.
  function warm(n) { if (cache[n]) return; const k = make(n); k.root.visible = false; scene.add(k.root); const show = Object.values(k.parts).map(p => p.obj); show.forEach(o => { o.visible = true; }); k.root.visible = true; R.compileAsync(k.root, cam, scene).catch(() => {}).then(() => { k.root.traverse(o => { for (const m of o.material ? [o.material].flat() : []) if (m.map) R.initTexture(m.map); }); }); if (cur !== k) scene.remove(k.root); }
  function fit() {
    cam.aspect = W / H; cam.setViewOffset(W, H, (ins.r - ins.l) / 2, (ins.b - ins.t) / 2, W, H); cam.updateProjectionMatrix(); if (!goal.r) return;
    const { w: fw, h: fh } = free(), perPx = Math.tan(cam.fov * Math.PI / 360) / (H / 2), tall = fh / fw; if (goal.el0 > .15 && goal.el0 < .8 && beat && !beat.still) goal.el = goal.el0 + Math.min(.24, Math.max(0, tall - .7) * .35);
    const P = beat && !beat.focus && !beat.near && cur?.name !== 'words' ? points() : []; if (!P.length) { goal.d = Math.max(goal.r / (fw / 2 * perPx), goal.h / (fh / 2 * perPx)) + 1; return; }
    const px = Math.min(56, fw * .07), top = Math.min(58, fh * .13), bot1 = Math.min(26, fh * .06), tx = (fw / 2 - px) * perPx, ty = (fh / 2 - (top + bot1) / 2) * perPx, ce = Math.cos(goal.el), f = V(ce * Math.sin(goal.az), Math.sin(goal.el), ce * Math.cos(goal.az)), r = V(Math.cos(goal.az), 0, -Math.sin(goal.az)), u = V().crossVectors(f, r);
    let x0 = -1e9, x1 = 1e9, y0 = -1e9, y1 = 1e9, c0 = 1e9, c1 = -1e9; for (const p of P) { const a = p.dot(r), b = p.dot(u), c = p.dot(f); x0 = Math.max(x0, a + tx * c); x1 = Math.min(x1, a - tx * c); y0 = Math.max(y0, b + ty * c); y1 = Math.min(y1, b - ty * c); c0 = Math.min(c0, c); c1 = Math.max(c1, c); }
    const D = Math.max((x0 - x1) / (2 * tx), (y0 - y1) / (2 * ty), c1 + 2.4), A = (x0 + x1) / 2, B = (y0 + y1) / 2, mid = (c0 + c1) / 2; goal.d = (D - mid) * 1.03; const q = V().addScaledVector(r, A).addScaledVector(u, B + (top - bot1) / 2 * perPx * goal.d).addScaledVector(f, mid); goal.x = q.x; goal.y = q.y; goal.z = q.z;
  }
  const clearDet = () => { dets.forEach(t => { t.el.remove(); t.ln.remove(); }); dets = []; }; let detT = 0;
  function details(dt) { // closer means more: small labels appear around the middle of the view
    if ((detT -= dt) > 0) return; detT = .28; const L = cur?.det || [], n = user.z < 1.42 || !L.length ? 0 : W < 700 ? 5 : 10, { w: fw, h: fh } = free(), cx = ins.l + fw / 2, cy = ins.t + fh / 2, c = [];
    if (n) for (const d of L) { if (d.part && (d.part.v < .7 || d.part.o < .6)) continue; if (beat?.focus && Object.keys(cur.tags).some(q => q[0] === 'n' && cur.tags[q].go === d.go)) continue; d.at(tmp); tmp.project(cam); if (tmp.z > 1) continue; const x = (tmp.x * .5 + .5) * W, y = (-tmp.y * .5 + .5) * H; if (x < ins.l + 20 || x > W - ins.r - 20 || y < ins.t + 24 || y > H - ins.b - 8) continue; c.push([Math.hypot(x - cx, y - cy) + tmp.z * 900 - (dets.some(t => t.d === d) ? 40 : 0), d]); }
    const keep = new Set(c.sort((a, b) => a[0] - b[0]).slice(0, n).map(q => q[1])); dets = dets.filter(t => { if (keep.has(t.d)) { keep.delete(t.d); return true; } t.el.classList.remove('in'); t.ln.remove(); setTimeout(() => t.el.remove(), 200); return false; }); for (const d of keep) dets.push(mk(d, d.text, 'tag det', 30));
  }
  const mk = (d, text, cls, wait) => { const el = document.createElement(d.go ? 'button' : 'span'); el.className = cls; el.style.setProperty('--c', '#' + new T.Color(d.c || '#fff').getHexString()); el.textContent = text; if (d.go) el.onclick = e => { if (!e.detail || moved < 9) onPick(d.go); }; layer.append(el); const ln = document.createElementNS('http://www.w3.org/2000/svg', 'path'); lead.append(ln); setTimeout(() => el.classList.add('in'), wait); return { d, el, ln, w: 0, x: 0, y: 0, first: true }; };
  function label(b) {
    tags.forEach(t => { t.el.classList.remove('in'); setTimeout(() => t.el.remove(), 250); }); lead.innerHTML = ''; const list = (b.tags || '').split(' ').filter(Boolean);
    tags = list.map((n, i) => { const d = cur.tags[n]; if (!d) { if (!cur.name.endsWith(':s')) console.warn('no tag', n); return null; } const text = b.say?.[n] || d.text, t = mk(d, text, 'tag' + (text.length < 3 ? ' sm' : '') + (d.pin ? ' pin' : ''), 420 + i * 90); t.n = n; return t; }).filter(Boolean);
  }
  const tmp = V(), up = V(0, 1, 0);
  /* Labels. Each one tries places around its point and takes the best: not on another label, not on a picture or on written text, and close to its point.
     It keeps that place while the camera moves, so nothing jumps. */
  const crn = V(), rects = []; let pickT = 0;
  function blocks() {
    rects.length = 0; if (!cur) return; const { w: fw, h: fh } = free(), big = fw * fh * .1;
    for (const p of Object.values(cur.parts)) { if (!p.tv || p.v < .4 || p.name === 'ground' || p.group === 'ground') continue; for (const o of p.obs) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, bad = false; for (let i = 0; i < 8; i++) { crn.set(i & 1 ? o.min.x : o.max.x, i & 2 ? o.min.y : o.max.y, i & 4 ? o.min.z : o.max.z).multiplyScalar(p.ts).add(p.tp).project(cam); if (crn.z > 1) { bad = true; break; } const x = (crn.x * .5 + .5) * W, y = (-crn.y * .5 + .5) * H; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      if (bad || (!o.text && (x1 - x0) * (y1 - y0) > big)) continue; const ix = (x1 - x0) * .07, iy = (y1 - y0) * .07; rects.push([x0 + ix, y0 + iy, x1 - ix, y1 - iy, o.text ? (W < 700 ? 5 : 2.4) : p.o < .6 ? .3 : W < 700 ? .55 : 1]); } }
  }
  const spots = t => { const w = t.w / 2, h = t.h / 2, S = []; if (t.d.pin) return [t.d.pin === 'left' ? [-w - 6, 0, 0] : [0, t.d.pin === 'below' ? h + 4 : -h - 4, 0]]; for (const g of [12, 34, 60, 92, 130, 175]) S.push([0, -g - h, g / 95], [w * .7 + 12, -g - h, g / 95 + .12], [-w * .7 - 12, -g - h, g / 95 + .12]); for (const g of [16, 44, 80, 125]) S.push([w + g, 0, g / 95 + .15], [-w - g, 0, g / 95 + .15], [w + g, -h - 22, g / 95 + .2], [-w - g, -h - 22, g / 95 + .2], [w + g, h + 22, g / 95 + .3], [-w - g, h + 22, g / 95 + .3]); for (const g of [14, 42, 78, 120]) S.push([0, g + h, g / 95 + .4], [w * .7 + 12, g + h, g / 95 + .5], [-w * .7 - 12, g + h, g / 95 + .5]); return S; };
  const lap = (x, y, w, h, r) => { const a = Math.min(x + w, r[2]) - Math.max(x, r[0]), b = Math.min(y + h, r[3]) - Math.max(y, r[1]); return a > 0 && b > 0 ? a * b : 0; };
  const keepIn = (t, x, y) => [Math.min(W - ins.r - t.w - 8, Math.max(ins.l + 8, x)), Math.min(H - ins.b - t.h - 6, Math.max(ins.t + 6, y))];
  const cut = (a, b, c, d) => { const q = (p, r, s) => (r[0] - p[0]) * (s[1] - p[1]) - (r[1] - p[1]) * (s[0] - p[0]); return q(a, b, c) * q(a, b, d) < 0 && q(c, d, a) * q(c, d, b) < 0; };
  const rank = t => (t.n === hotTag && hotTag ? 0 : t.d.part ? 1000 : 1 + tags.indexOf(t));
  function place(dt) {
    const L = []; let redo = (pickT -= dt) <= 0;
    for (const t of [...tags, ...dets]) { t.d.at(tmp); tmp.project(cam); t.ax = (tmp.x * .5 + .5) * W; t.ay = (-tmp.y * .5 + .5) * H; if (!t.w) { t.w = t.el.offsetWidth; t.h = t.el.offsetHeight; t.S = spots(t); redo = true; } const off = tmp.z > 1 || t.ax < ins.l - 20 || t.ax > W - ins.r + 20 || t.ay < ins.t - 50 || t.ay > H - ins.b + 30; if (off) { if (!t.off) redo = true; t.off = true; hide(t); continue; } if (t.off) { t.off = false; t.first = redo = true; } L.push(t); }
    L.sort((a, b) => rank(a) - rank(b));
    if (redo) {
      pickT = .22; blocks(); const done = [];
      for (const t of L) { let best = 1e9, bi = -1; t.S.forEach(([ox, oy, far], i) => { const [x, y] = keepIn(t, t.ax + ox - t.w / 2, t.ay + oy - t.h / 2), A = t.w * t.h, sx = x + t.w / 2 - t.ax - ox, sy = y + t.h / 2 - t.ay - oy; let c = far + Math.hypot(sx, sy) / 60 + (i === t.i ? -.4 : 0) + (t.d.side ? (Math.sign(ox) === t.d.side && !oy ? -.4 : .7) : 0), m = [x + t.w / 2, y + t.h / 2], an = [t.ax, t.ay]; if (c >= best) return;
        for (const r of rects) { c += lap(x, y, t.w, t.h, r) / A * r[4]; if (c >= best) return; }
        for (const q of done) { if (lap(x - 6, y - 5, t.w + 12, t.h + 10, [q.px, q.py, q.px + q.w, q.py + q.h])) c += 100; else if (cut(m, an, [q.px + q.w / 2, q.py + q.h / 2], [q.ax, q.ay])) c += .8; if (q.ax > x - 3 && q.ax < x + t.w + 3 && q.ay > y - 3 && q.ay < y + t.h + 3) c += .8; }
        if (c < best) { best = c; bi = i; } });
        if (best >= 100 || bi < 0) { t.hid = true; continue; } if (t.hid) { t.hid = false; t.first = true; } t.i = bi; const [x, y] = keepIn(t, t.ax + t.S[bi][0] - t.w / 2, t.ay + t.S[bi][1] - t.h / 2); t.px = x; t.py = y; done.push(t); }
    }
    for (const t of L) { // No room left: the less important one waits. A closer view brings it back.
      if (t.hid) { hide(t); t.first = true; continue; } const [ox, oy] = t.S[t.i]; if (t.first) { t.ox = ox; t.oy = oy; t.first = false; } t.ox = damp(t.ox, ox, 9, dt); t.oy = damp(t.oy, oy, 9, dt); [t.x, t.y] = keepIn(t, t.ax + t.ox - t.w / 2, t.ay + t.oy - t.h / 2); t.el.style.visibility = ''; t.el.style.transform = `translate(${t.x.toFixed(1)}px,${t.y.toFixed(1)}px)`;
      const cx = Math.min(t.x + t.w - 12, Math.max(t.x + 12, t.ax)), cy = Math.min(t.y + t.h, Math.max(t.y, t.ay)), far = Math.hypot(cx - t.ax, cy - t.ay) > 8, X = t.ax.toFixed(1), Y = t.ay.toFixed(1); t.ln.setAttribute('d', far && t.el.classList.contains('in') ? `M${cx.toFixed(1)} ${cy.toFixed(1)}L${X} ${Y}m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0` : 'M0 0'); }
  }
  const hide = t => { t.el.style.visibility = 'hidden'; t.ln.setAttribute('d', 'M0 0'); };
  function tick(k, dt, act) {
    k.age += dt; k.vis = damp(k.vis ?? 0, act ? 1 : 0, act ? 3.4 : 8, dt); let i = 0;
    for (const p of Object.values(k.parts)) { if (p.wait > 0 && act) { p.wait -= dt; } const tv = act ? (p.wait > 0 ? 0 : p.tv) : 0; if (still.matches) { p.v = tv; p.o = p.to; p.obj.position.copy(p.tp); p.s = p.ts; } else { p.v = damp(p.v, tv, act ? 6 : 10, dt); p.o = damp(p.o, p.to, 7, dt); p.obj.position.lerp(p.tp, 1 - Math.exp(-4.5 * dt)); p.s = damp(p.s, p.ts, 5, dt); } p.obj.visible = p.v > .012; if (p.obj.visible) { const e = p.v < 1 ? 1 - Math.pow(1 - p.v, 2) : 1; p.obj.scale.setScalar(Math.max(.001, e * p.s * (p.name === hotTag && act && !still.matches ? 1.04 + .035 * Math.sin(time * 5) : 1))); p.fade(p.o); } i++; }
    k.az = view.az + user.az; if (act || k.vis > .02) k.tick?.(time, still.matches ? 0 : dt, k);
  }
  function flows(dt) {
    let n = 0; const c = new T.Color(), all = cur ? [cur, ...old] : old;
    for (const k of all) for (const f of Object.values(k.flows)) { f.a = damp(f.a, k === cur ? f.ta : 0, k === cur ? 4 : 9, dt); f.lm.opacity = f.a * .55; if (f.card) { f.card.visible = f.a > .25; f.u = (f.u + dt * .2 * (still.matches ? 0 : 1)) % 1; f.at(still.matches ? .5 : f.u, f.card.position); f.card.position.y += .12; f.card.quaternion.copy(cam.quaternion); f.card.scale.setScalar(Math.max(.01, f.a * Math.min(1, f.u * 8, (1 - f.u) * 8) || .01)); if (still.matches) f.card.scale.setScalar(1); } f.line.visible = f.a > .02; if (f.a < .03) continue; f.t = (f.t + dt * f.speed * (still.matches ? 0 : 1)) % 1; c.set(f.c); for (let i = 0; i < f.n && n < FMAX; i++) for (let q = 0; q < 3 && n < FMAX; q++) { const u = (f.t + i / f.n - q * .012 + 1) % 1; f.at(u, tmp); fp[n * 3] = tmp.x; fp[n * 3 + 1] = tmp.y; fp[n * 3 + 2] = tmp.z; fc[n * 3] = c.r; fc[n * 3 + 1] = c.g; fc[n * 3 + 2] = c.b; fs[n] = f.size * f.a * (1 - q * .28) * Math.min(1, u * 12, (1 - u) * 12); n++; } }
    fs.fill(0, n); fg.setDrawRange(0, n); for (const a of ['position', 'col', 'sz']) fg.attributes[a].needsUpdate = true;
  }
  function frame(now) {
    if (!running) return; raf = requestAnimationFrame(frame); const ms = Math.max(0, now - last); step(Math.min(.05, ms / 1000 || .016)); last = now; tune(ms);
  }
  // A slow device gets fewer pixels, then no shadows. A fast one keeps everything.
  let slow = 0, seen = 0; const tune = ms => { if (ms > 200 || document.hidden) return; seen++; slow = slow * .97 + (ms > 27 ? 1 : 0) * .03; if (seen > 90 && slow > .6) { seen = 0; slow = 0; if (dpr > 1) { dpr = Math.max(1, dpr - .5); resize(); } else if (key.castShadow) key.castShadow = false; } };
  function step(dt) {
    { let ch = false; for (const q of ['t', 'r', 'b', 'l']) if (ins[q] !== insT[q]) { ins[q] = Math.abs(ins[q] - insT[q]) < .6 ? insT[q] : damp(ins[q], insT[q], 7, dt); ch = true; } if (ch) fit(); }
    time += dt;
    if (cur) tick(cur, dt, true); old = old.filter(k => { tick(k, dt, false); if (k.vis < .03 && Object.values(k.parts).every(p => p.v < .02)) { scene.remove(k.root); return false; } return true; }); flows(dt);
    if (!drag.on) { user.az += user.vx * dt; user.vx *= Math.exp(-3 * dt); } const k = still.matches ? 60 : 3.2, sway = still.matches || !spin ? 0 : Math.sin(time * .22) * .13;
    for (const q of ['az', 'el', 'd', 'x', 'y', 'z']) view[q] = damp(view[q], goal[q], k, dt);
    const az = view.az + user.az + sway, el = Math.min(1.45, Math.max(-.25, view.el + user.el)), d = view.d / user.z; { const q = still.matches ? 60 : 9; user.z = damp(user.z, user.zt, q, dt); user.x = damp(user.x, user.xt, q, dt); user.y = damp(user.y, user.yt, q, dt); } const rx = Math.cos(az), rz = -Math.sin(az), se = Math.sin(el), ce = Math.cos(el), tx = view.x + rx * user.x - se * Math.sin(az) * user.y, ty = view.y + ce * user.y, tz = view.z + rz * user.x - se * Math.cos(az) * user.y; cam.position.set(tx + d * ce * Math.sin(az), ty + d * se, tz + d * ce * Math.cos(az)); cam.up.copy(up); cam.lookAt(tx, ty, tz); { const n = Math.max(.08, d * .06); if (Math.abs(n / cam.near - 1) > .15) { cam.near = n; cam.far = d + 90; cam.updateProjectionMatrix(); } } cam.updateMatrixWorld(); scene.fog.near = d + 6; scene.fog.far = d + 42;
    details(dt); if (over.e) hover(); place(dt); R.render(scene, cam);
  }
  function resize() { const b = layer.getBoundingClientRect(); if (!b.width) return; W = b.width; H = b.height; R.setPixelRatio(dpr); R.setSize(W, H, false); fm.uniforms.px.value = dpr * Math.min(1.15, Math.max(.75, H / 800)); lead.setAttribute('viewBox', `0 0 ${W} ${H}`); fit(); }

  /* Drag to turn. Two fingers, or the right button, or Shift: move. Pinch, wheel or double click: come closer to that point. Tap: open. */
  const drag = { on: false, pan: false }, over = { e: null }, pt = new Map(), ray = new T.Raycaster(), m = new T.Vector2(); let moved = 0, pinch = 0, mx = 0, my = 0;
  const hit = (e, r = 9) => { for (const [x, y] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) { const g = hit1({ clientX: e.clientX + x, clientY: e.clientY + y }); if (g) return g; } return null; };
  const hit1 = e => { const b = canvas.getBoundingClientRect(); m.set((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1); ray.setFromCamera(m, cam); if (!cur) return null; for (const h of ray.intersectObjects(Object.values(cur.parts).filter(p => p.v > .6 && p.go).map(p => p.obj), true)) { if (!h.object.isMesh) continue; let o = h.object; while (o && !o.userData.part) o = o.parent; if (o) return cur.pick?.(h, o.userData.part) || (o.userData.part.go === 'x' ? null : o.userData.part.go); } return null; };
  const tip = document.createElement('div'); tip.className = 'hov'; layer.append(tip); const hover = () => { const e = over.e; over.e = null; if (e === 'off') { tip.classList.remove('in'); if (cur) cur.hot = null; return; } const g = hit(e), t = g && name(g); canvas.style.cursor = g ? 'pointer' : 'grab'; cur.hot = g?.startsWith('s:') ? g.slice(2) : null; tip.classList.toggle('in', !!t); if (t) { tip.textContent = t; tip.style.transform = `translate(${Math.min(W - 180, e.clientX + 14)}px,${Math.max(8, e.clientY - 38)}px)`; } };
  const off = (x, y) => { const b = canvas.getBoundingClientRect(), { w, h } = free(); return [x - b.left - ins.l - w / 2, y - b.top - ins.t - h / 2]; }, pan = (dx, dy) => { const h = Math.tan(cam.fov * Math.PI / 360) / (H / 2) * goal.d / user.zt; user.xt -= dx * h; user.yt += dy * h; clampPan(); };
  const stage = canvas.parentElement; stage.addEventListener('pointerdown', e => { if (e.target.closest('.ctl')) return; drag.tag = e.target !== canvas; pt.set(e.pointerId, [e.clientX, e.clientY]); moved = pt.size > 1 ? 99 : 0; drag.on = true; drag.pan = e.button === 2 || e.button === 1 || e.shiftKey; user.vx = 0; pinch = 0; over.e = 'off'; canvas.classList.add('held'); });
  addEventListener('pointermove', e => { const o = pt.get(e.pointerId); if (!o) { if (e.pointerType === 'mouse') over.e = e.target === canvas ? e : 'off'; return; } const dx = e.clientX - o[0], dy = e.clientY - o[1]; pt.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy); if (moved < 5) return; if (pt.size === 1 && drag.pan) pan(dx, dy); else if (pt.size === 1) { user.az -= dx * .0075 / Math.sqrt(user.zt); user.vx = user.vx * .6 - dx * .0075 * 24 / user.zt; user.el = Math.min(1.2, Math.max(-.7, user.el + dy * .005)); } else { const [a, b] = [...pt.values()], q = Math.hypot(a[0] - b[0], a[1] - b[1]), cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2; if (pinch) { pan(cx - mx, cy - my); zoomTo(user.zt * q / pinch, ...off(cx, cy)); } pinch = q; mx = cx; my = cy; } });
  const end = e => { if (!pt.delete(e.pointerId)) return; pinch = 0; if (!pt.size) { drag.on = false; canvas.classList.remove('held'); } if (e.type === 'pointerup' && moved < 9 && !drag.pan && !drag.tag) { const g = hit(e, e.pointerType === 'touch' ? 16 : 9); if (g) onPick(g); } }; addEventListener('pointerup', end); addEventListener('pointercancel', end);
  stage.addEventListener('wheel', e => { e.preventDefault(); const u = e.deltaMode ? 24 : 1; zoomTo(user.zt * Math.exp(-Math.max(-90, Math.min(90, e.deltaY * u)) * (e.ctrlKey ? .011 : .0028)), ...off(e.clientX, e.clientY)); }, { passive: false });
  canvas.addEventListener('dblclick', e => { if (!hit(e)) zoomTo(user.zt > 3 ? 1 : user.zt * 1.8, ...off(e.clientX, e.clientY)); }); stage.addEventListener('contextmenu', e => e.preventDefault()); let g0 = 1; canvas.addEventListener('gesturestart', e => { e.preventDefault(); g0 = user.zt; }); canvas.addEventListener('gesturechange', e => { e.preventDefault(); if (!pt.size) zoomTo(g0 * e.scale, ...off(e.clientX, e.clientY)); });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); }); canvas.addEventListener('webglcontextrestored', () => resize());
  addEventListener('resize', resize); document.addEventListener('visibilitychange', () => { last = performance.now(); });
  resize(); if (location.hostname === 'localhost') window.W3I = { points, cam, free, hit, blocks, rects };
  return { go, warm, resize, inset(t, r, b, l) { insT = { t, r, b, l }; [...tags, ...dets].forEach(x => x.w = 0); if (!cur || still.matches) ins = { ...insT }; fit(); }, run(on) { if (on === running) return; running = on; if (on) { last = performance.now(); raf = requestAnimationFrame(frame); } else cancelAnimationFrame(raf); }, zoom(f) { zoomTo(user.zt * f); }, home, move: pan, hot(n) { hotTag = n; layer.classList.toggle('spot', !!n); tags.forEach(t => t.el.classList.toggle('hot', t.n === n)); }, get z() { return user.zt; }, get dets() { return dets; }, set spin(v) { spin = v; }, focus(name) { const p = cur?.parts[name]; if (p) Object.assign(goal, { x: p.tp.x, y: p.tp.y, z: p.tp.z }); }, step, get scene() { return cur; }, get info() { return R.info.render; }, get tags() { return tags; } };
}
