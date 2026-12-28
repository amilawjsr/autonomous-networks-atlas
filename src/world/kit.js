// Building bricks of the 3D world. Colour always means the same thing: see C.
import * as T from 'three'; import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export const C = { biz: '#ffb347', svc: '#35d0b3', res: '#5a9bff', know: '#b48cff', wish: '#ffe08a', proof: '#8ff0a4', bad: '#ff5a55', human: '#ff9f80', dust: '#7fb4bd', metal: '#9db4ba', dark: '#28424b', pale: '#dbe9ea', ground: '#0a242b' };
const V = (x, y, z) => new T.Vector3(x, y, z);
export const mat = (c, { o = 1, e = 0, r = .55, m = .08, side } = {}) => { const k = new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m, transparent: o < 1, opacity: o, emissive: c, emissiveIntensity: e, depthWrite: o >= .9 }); if (side) k.side = T.DoubleSide; return k; };
const mesh = (g, c, o) => new T.Mesh(g, c.isMaterial ? c : mat(c, o)), at = (o, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); return o; };
export const group = (...a) => { const g = new T.Group(); if (a.length) g.add(...a); return g; };
export const box = (w, h, d, c, o = {}) => mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(o.rad ?? .07, w / 2.1, h / 2.1, d / 2.1)), c, o);
export const cyl = (a, b, h, c, o = {}) => mesh(new T.CylinderGeometry(a, b, h, o.n || 28), c, o);
export const sph = (r, c, o = {}) => mesh(new T.SphereGeometry(r, 24, 16), c, o);
export const ico = (r, c, o = {}) => mesh(new T.IcosahedronGeometry(r, o.n || 0), c, o);
export const oct = (r, c, o = {}) => mesh(new T.OctahedronGeometry(r, 0), c, o);
export const tor = (R, r, c, o = {}) => { const t = mesh(new T.TorusGeometry(R, r, 10, 72, o.arc || Math.PI * 2), c, o); if (o.flat !== false) t.rotation.x = -Math.PI / 2; return t; };
export const edge = (g, c, o = .8) => new T.LineSegments(new T.EdgesGeometry(g, 24), new T.LineBasicMaterial({ color: c, transparent: true, opacity: o }));
export const poly = (pts, c, o = .8) => new T.Line(new T.BufferGeometry().setFromPoints(pts.map(p => V(...p))), new T.LineBasicMaterial({ color: c, transparent: true, opacity: o }));
export const plate = (w, d, c, o = .16) => { const g = new RoundedBoxGeometry(w, .1, d, 2, .05), s = []; const r = .5, k = [[w / 2 - r, d / 2 - r, 0], [-w / 2 + r, d / 2 - r, 1], [-w / 2 + r, -d / 2 + r, 2], [w / 2 - r, -d / 2 + r, 3]]; void k; s.push([-w / 2, .06, -d / 2], [w / 2, .06, -d / 2], [w / 2, .06, d / 2], [-w / 2, .06, d / 2], [-w / 2, .06, -d / 2]); return group(mesh(g, c, { o, e: .25 }), poly(s, c, .9)); };
export const glow = (c, s = 1.4, o = .5) => { const k = document.createElement('canvas'); k.width = k.height = 64; const x = k.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); const p = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(k), color: c, transparent: true, opacity: o, depthWrite: false, blending: T.AdditiveBlending })); p.scale.set(s, s, 1); return p; };

/* Real things, simplified */
export const phone = (c = C.biz) => group(at(box(.42, .8, .07, '#e8f1f2', { rad: .06 }), 0, .4), at(box(.34, .64, .02, c, { e: .7, rad: .01 }), 0, .41, .04));
export const person = (c = C.human) => group(at(sph(.17, c, { e: .15 }), 0, .78), at(cyl(.13, .25, .55, c, { e: .15 }), 0, .3));
export const house = (c = '#e6d6bd') => { const r = mesh(new T.ConeGeometry(.56, .4, 4), '#c4674e'); r.rotation.y = Math.PI / 4; return group(at(box(.75, .5, .75, c), 0, .25), at(r, 0, .7), at(box(.16, .2, .02, C.wish, { e: .8, rad: .01 }), .14, .28, .38)); };
export const office = (h = 1.6, c = '#c9d9dc') => { const g = group(at(box(.8, h, .8, c), 0, h / 2)); for (let y = .25; y < h - .1; y += .3) for (const x of [-.2, .02, .24]) g.add(at(box(.13, .14, .02, (x * 10 + y * 7) % 2 > 1 ? C.wish : '#6f8b92', { e: .5, rad: .01 }), x, y, .405)); return g; };
export const tower = (c = C.res, h = 2.1) => { const g = new T.Group(); for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const l = cyl(.025, .035, h, '#cfdde0', { n: 6 }); l.position.set(x * .13, h / 2, z * .13); l.rotation.set(z * -.075, 0, x * .075); g.add(l); } for (const y of [.35, .8, 1.25, 1.65]) g.add(at(box(.5 - y * .2, .03, .5 - y * .2, '#cfdde0', { rad: .01 }), 0, y)); for (let i = 0; i < 3; i++) { const a = i * 2.094, p = box(.14, .5, .07, c, { e: .55, rad: .02 }); p.position.set(Math.sin(a) * .2, h - .08, Math.cos(a) * .2); p.rotation.y = a; g.add(p); } return g; };
export const rack = (c = C.res, h = 1.3) => { const g = group(at(box(.62, h, .6, '#2b4650'), 0, h / 2)); for (let y = .16; y < h - .08; y += .17) g.add(at(box(.5, .09, .02, '#0f2229', { rad: .01 }), 0, y, .305), at(box(.05, .04, .02, c, { e: 1.2, rad: .01 }), .17, y, .32), at(box(.05, .04, .02, C.proof, { e: 1, rad: .01 }), .09, y, .32)); return g; };
export const router = (c = C.res) => group(at(cyl(.42, .42, .26, '#5b7f8b'), 0, .13), at(cyl(.36, .36, .03, c, { e: .7 }), 0, .27), at(tor(.42, .02, c, { e: .8 }), 0, .13));
export const ear = c => group(at(cyl(.4, .22, .34, c, { e: .25 }), 0, .2), at(cyl(.12, .12, .2, c, { e: .25 }), 0, .02));
export const ringLoop = (R, c, o = 1) => { const g = group(tor(R, .035, c, { o, e: .6 })); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .8, k = mesh(new T.ConeGeometry(.12, .28, 12), c, { o, e: .8 }); k.position.set(Math.cos(a) * R, 0, Math.sin(a) * R); k.quaternion.setFromUnitVectors(V(0, 1, 0), V(-Math.sin(a), 0, Math.cos(a))); g.add(k); } return g; };
export const dome = (R, c, o = .13) => { const g = new T.SphereGeometry(R, 40, 18, 0, Math.PI * 2, 0, Math.PI / 2), m = mat(c, { o, e: .35, side: true }), l = new T.LineSegments(new T.EdgesGeometry(new T.IcosahedronGeometry(R, 2), 1), new T.LineBasicMaterial({ color: c, transparent: true, opacity: .2 })); l.material.clippingPlanes = null; const pos = l.geometry.attributes.position, keep = []; for (let i = 0; i < pos.count; i += 2) if (pos.getY(i) > -.01 && pos.getY(i + 1) > -.01) keep.push(pos.getX(i), pos.getY(i), pos.getZ(i), pos.getX(i + 1), pos.getY(i + 1), pos.getZ(i + 1)); l.geometry = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(keep, 3)); return group(new T.Mesh(g, m), l, tor(R, .035, c, { e: .7 })); };
export const base = (R, c = C.ground) => group(at(new T.Mesh(new T.CylinderGeometry(R, R * .97, .22, 72), [new T.MeshBasicMaterial({ color: '#0a2027' }), new T.MeshBasicMaterial({ color: '#12343d' }), new T.MeshBasicMaterial({ color: '#0a2027' })]), 0, -.11), at(tor(R * .66, .01, '#2a5560', { e: .2 }), 0, .005), at(tor(R * .33, .01, '#2a5560', { e: .2 }), 0, .005), at(tor(R, .018, '#4a7f8a', { e: .4 }), 0, 0));
export const agent = (c, s = .3) => group(ico(s, c, { e: .55, m: .2, r: .3 }), glow(c, s * 5, .35), at(sph(s * .28, '#fff', { e: 1 }), 0, 0, s * .72));
export const doc = (c, w = .7) => { const g = group(box(w, w * 1.3, .06, '#f2f6f4', { rad: .03 }), at(box(w, w * .28, .07, c, { e: .4, rad: .03 }), 0, w * .51)); for (const y of [.15, 0, -.15, -.3]) g.add(at(box(w * .7, .035, .02, '#9fb3b5', { rad: .01 }), 0, y * w / .7, .035)); return g; };
export { at, mesh, V, T };

export class Kit {
  constructor(n) { this.name = n; this.root = new T.Group(); this.parts = {}; this.flows = {}; this.tags = {}; this.vis = 0; this.age = 0; this.cloudFn = (u, i, r) => { const a = i * 2.39996, R = 11 * Math.sqrt(u) + 1.5; return [R * Math.cos(a), -1.4 + r * .3, R * Math.sin(a)]; }; }
  // A part appears, moves, dims and can be tapped. `tag` is its label; `go` is what a tap opens.
  part(n, obj, { p = [0, 0, 0], go, group: g, tag, c, dy = 0, side } = {}) {
    const w = group(obj); w.position.set(...p); const ms = []; obj.traverse(x => { for (const m of x.material ? [x.material].flat() : []) ms.push([m, m.opacity, m.transparent, m.depthWrite]); }); let lo = 1;
    const q = { name: n, obj: w, base: p, tp: V(...p), go, group: g, v: 0, tv: 0, o: 1, to: 1, s: 1, ts: 1, wait: 0, fade: o => { if (Math.abs(o - lo) < .004) return; lo = o; for (const [m, b, t, d] of ms) { m.opacity = b * o; m.transparent = t || o < .99; m.depthWrite = d && o > .6; } } };
    w.userData.part = q; this.parts[n] = q; this.root.add(w); if (tag) this.tag(n, tag, q, { go, c, dy, side }); return q;
  }
  tag(n, text, where, { go, c, dy = 0, side } = {}) { this.tags[n] = { text, go, c, side, at: v => Array.isArray(where) ? v.set(...where) : v.copy(where.obj.position).setY(where.obj.position.y + dy * where.s) }; }
  // A stream of light from a to b. `lift` bends it upwards.
  flow(n, pts, c, { n: k = 8, speed = .22, size = .5, lift = 0, group: g, closed = false, smooth = true } = {}) {
    let P = pts.map(p => V(...p)); if (P.length === 2 && lift) { const m = P[0].clone().lerp(P[1], .5); m.y += lift; P = [P[0], m, P[1]]; }
    const cv = P.length === 2 ? new T.LineCurve3(P[0], P[1]) : new T.CatmullRomCurve3(P, closed, 'catmullrom', smooth ? .5 : 0), lut = cv.getSpacedPoints(90), line = new T.Line(new T.BufferGeometry().setFromPoints(lut), new T.LineBasicMaterial({ color: c, transparent: true, opacity: 0 })); line.visible = false; this.root.add(line);
    this.flows[n] = { c, n: k, speed, size, group: g, a: 0, ta: 0, t: Math.random(), line, at: (u, v) => { const q = u * 90, i = Math.min(89, Math.floor(q)); return v.copy(lut[i]).lerp(lut[i + 1], q - i); } };
  }
}
