// Every scene is a small set: parts, paths of light and labels. The chapters decide what is shown.
import { T, V, C, at, mesh, mat, group, box, cyl, sph, ico, oct, tor, edge, poly, plate, glow, phone, person, house, office, tower, rack, router, ear, ringLoop, dome, base, agent, doc } from './kit.js';
let SPECS, BODIES, CONCEPTS, STAGES; export const use = d => { ({ SPECS, BODIES, CONCEPTS, STAGES } = d); }; // the text lives in the main bundle, so it is not shipped twice
const TAU = Math.PI * 2, circ = (n, R, y = 0, a0 = 0) => Array.from({ length: n }, (_, i) => { const a = a0 + i / n * TAU; return [Math.cos(a) * R, y, Math.sin(a) * R]; });
const disc = (R, y, c) => (u, i, r) => { const a = i * 2.39996, q = R * Math.sqrt(u); return [q * Math.cos(a), y + r * .15, q * Math.sin(a), c]; };
const LAY = [['biz', 'Business', C.biz, 3.4], ['svc', 'Service', C.svc, 0], ['res', 'Resource', C.res, -3.4]];

/* 1. A network you could walk through */
function net(k) {
  k.part('ground', base(6.6));
  k.part('phoneA', phone(), { p: [-5, 0, -.4], group: 'users', tag: 'Sender', dy: 1, c: C.biz });
  k.part('phoneB', phone(), { p: [-4.4, 0, 2.4], group: 'users', tag: 'Receiver', dy: 1, c: C.biz });
  k.part('home1', house(), { p: [-3.7, 0, -2.9], group: 'users', tag: 'Homes', dy: 1.1, c: C.biz }); k.part('home2', house('#d8cdbf'), { p: [-2.5, 0, -3.7], group: 'users' });
  k.part('firm', office(1.5), { p: [-1.6, 0, 3.9], group: 'users', tag: 'Companies', dy: 1.7, c: C.biz });
  for (const [i, p] of [[1, [-3, 0, -.9]], [2, [-3, 0, 1.4]], [3, [-1.1, 0, 2.2]]]) k.part('tower' + i, tower(), { p, group: 'radio', go: 'ran', ...(i === 1 ? { tag: 'Radio network', dy: 2.4, c: C.res } : {}) });
  for (const [i, p] of [[1, [-.6, 0, -1.7]], [2, [.6, 0, .7]], [3, [1.5, 0, -1.6]]]) k.part('router' + i, router(), { p, group: 'transport', go: 'transport', ...(i === 1 ? { tag: 'Transport network', dy: .7, c: C.res } : {}) });
  for (const [i, p] of [[1, [3.6, 0, -1.3]], [2, [4.35, 0, -.7]], [3, [3.6, 0, -.1]]]) k.part('rack' + i, rack(), { p, group: 'core', go: 'core', ...(i === 2 ? { tag: 'Core network', dy: 1.6, c: C.res } : {}) });
  k.part('noc', group(at(box(1.9, .1, 1.3, '#38545d'), 0, .05), at(box(1.6, .8, .06, '#0f2229'), 0, .9, -.5), at(box(1.45, .65, .02, C.res, { e: .35, rad: .01 }), 0, .9, -.46)), { p: [2.8, 0, 3.2], group: 'people', go: 'noc', tag: 'Control room', dy: 1.6, c: C.human });
  for (const i of [0, 1, 2]) k.part('eng' + i, person(), { p: [2.2 + i * .6, .1, 3.35], group: 'people' });
  const L = [[-5, .5, -.4], [-3, 2, -.9], [-.6, .3, -1.7], [1.5, .3, -1.6], [3.6, .7, -1.3]], B = [[3.6, .7, -.1], [.6, .3, .7], [-1.1, 1.9, 2.2], [-3, 2, 1.4], [-4.4, .5, 2.4]];
  k.flow('direct', [[-5, .5, -.4], [-4.4, .5, 2.4]], C.wish, { n: 5, lift: 1.4, size: .6 });
  k.flow('up', L, C.wish, { n: 9, speed: .16, smooth: false, size: .55 }); k.flow('down', B, C.wish, { n: 9, speed: .16, smooth: false, size: .55 }); k.flow('homes', [[-3.7, .5, -2.9], [-.6, .3, -1.7]], C.wish, { n: 5, size: .4 }); k.flow('mesh1', [[-.6, .3, -1.7], [.6, .3, .7], [1.5, .3, -1.6]], C.res, { n: 6, smooth: false, size: .4 }); k.flow('firm', [[-1.6, .8, 3.9], [.6, .3, .7]], C.wish, { n: 5, size: .4 });
  k.flow('detour', [[-3, 2, 1.4], [-1.1, 1.9, 2.2], [-.6, .3, -1.7], [1.5, .3, -1.6], [3.6, .7, -1.3]], C.proof, { n: 12, speed: .2, smooth: false, size: .6 });
  // the crowd of devices nobody can manage by hand
  const P = [], S = []; for (let i = 0; i < 210; i++) { const a = i * 2.39996, r = 1.2 + 5.2 * Math.sqrt(i / 210), y = .5 + (i * 7 % 11) * .2; P.push(V(r * Math.cos(a), y, r * Math.sin(a))); } for (let i = 0; i < 210; i++) for (const j of [i + 8, i + 13]) if (j < 210) S.push(P[i], P[j]);
  const inst = new T.InstancedMesh(new T.BoxGeometry(.13, .13, .13), mat(C.res, { e: .7 }), 210), m = new T.Matrix4(); P.forEach((p, i) => inst.setMatrixAt(i, m.makeTranslation(p.x, p.y, p.z)));
  k.part('mass', group(inst, new T.LineSegments(new T.BufferGeometry().setFromPoints(S), new T.LineBasicMaterial({ color: C.res, transparent: true, opacity: .32 }))), { go: 'complexity' }); k.tag('mass', 'Thousands of links', [0, 3, 0], { go: 'complexity', c: C.res });
  const al = group(); for (const i of [3, 17, 29, 44, 58, 71, 90, 113, 131, 150, 171, 188]) al.add(at(glow(C.bad, 1.3, .9), P[i].x, P[i].y, P[i].z), at(sph(.11, C.bad, { e: 1.2 }), P[i].x, P[i].y, P[i].z)); k.part('alarms', al, { go: 'alarm' }); k.tag('alarms', 'Alarms everywhere', [1.4, 2.6, 2], { go: 'alarm', c: C.bad });
  k.part('dRan', dome(2.35, C.res), { p: [-2.4, 0, .9], group: 'domes', go: 'domain', tag: 'Radio domain', dy: 2.4, c: C.res }); k.part('dTrans', dome(1.75, C.svc), { p: [.55, 0, -.95], group: 'domes', go: 'domain', tag: 'Transport domain', dy: 1.8, c: C.svc }); k.part('dCore', dome(1.45, C.know), { p: [3.85, 0, -.7], group: 'domes', go: 'domain', tag: 'Core domain', dy: 1.5, c: C.know });
  for (const [n, p, c] of [['lRan', [-2.4, .06, .9], C.res], ['lTrans', [.55, .06, -.95], C.svc], ['lCore', [3.85, .06, -.7], C.know]]) k.part(n, ringLoop(n === 'lRan' ? 1.7 : n === 'lTrans' ? 1.35 : 1.1, c), { p, group: 'loops', go: 'closed-loop' });
  k.part('fault', group(glow(C.bad, 2.2, .9), at(tor(.6, .04, C.bad, { e: 1 }), 0, 0)), { p: [.6, .3, .7], go: 'fault', tag: 'Broken link', dy: .6, c: C.bad }); k.part('fixed', group(glow(C.proof, 2, .8), tor(.6, .04, C.proof, { e: 1 })), { p: [.6, .3, .7], go: 'self-healing', tag: 'Repaired', dy: .6, c: C.proof });
  k.part('wish', group(oct(.42, C.wish, { e: .7 }), glow(C.wish, 2, .6)), { p: [0, 4.2, 0], go: 'intent', tag: 'The wish', dy: .6, c: C.wish }); for (const [n, x, z] of [['w1', -2.4, .9], ['w2', .55, -.95], ['w3', 3.85, -.7]]) k.flow(n, [[0, 4, 0], [x, 1.2, z]], C.wish, { n: 6, group: 'wishes', lift: 0, size: .55 });
  k.tag('users', 'People and things', [-4.6, 1.2, 1], { c: C.biz });
  k.cloudFn = disc(9, -.4, C.dust); k.tick = (t, dt) => { al.children.forEach((g, i) => { if (g.isSprite) g.scale.setScalar(1 + .5 * Math.sin(t * 4 + i)); }); for (const n of ['lRan', 'lTrans', 'lCore']) k.parts[n].obj.rotation.y -= dt * .8; k.parts.wish.obj.rotation.y += dt; };
}

/* 2. The loop: aware, analyse, decide, execute, around shared knowledge */
function loop(k) {
  const S = [['aware', 'Awareness', C.res, 'awareness'], ['analyse', 'Analysis', C.svc, 'analysis'], ['decide', 'Decision', C.biz, 'decision'], ['act', 'Execution', C.human, 'execution']], P = circ(4, 3, 0, -Math.PI * .75);
  const icon = [() => group(tor(.42, .06, '#fff', { flat: false, e: .3 }), sph(.2, C.res, { e: 1 })), () => group(...[-.3, 0, .3].map((x, i) => at(box(.18, .3 + i * .22, .18, '#fff', { e: .2 }), x, (.3 + i * .22) / 2 - .3))), () => group(at(box(.08, .7, .08, '#fff'), 0, 0), at(box(.42, .12, .08, C.biz, { e: .8 }), .2, .24), at(box(.42, .12, .08, '#fff'), -.2, .02)), () => group(ico(.36, '#fff', { n: 0, e: .15 }), tor(.5, .05, C.human, { flat: false, e: .8 }))];
  S.forEach(([n, t, c, go], i) => k.part(n, group(at(cyl(.85, .95, .3, c, { e: .3 }), 0, .15), at(icon[i](), 0, .95)), { p: P[i], go, tag: t, dy: 1.75, c, group: 'st' }));
  k.part('ring', tor(3, .03, '#6fa3ad', { e: .5 }), { p: [0, .12, 0], go: 'aade' });
  k.part('know', group(at(ico(.75, C.know, { n: 1, e: .4, o: .85 }), 0, .9), at(edge(new T.IcosahedronGeometry(1.05, 1), C.know, .5), 0, .9), at(cyl(.7, .85, .15, '#33515b'), 0, .07)), { go: 'knowledge', tag: 'Knowledge', dy: 2.1, c: C.know });
  k.part('sys', group(at(router(C.res), 0, 0), at(cyl(.7, .7, .06, '#33515b'), 0, -.02)), { p: [0, 0, 0], go: 'resource-layer', tag: 'The network', dy: .6, c: C.res });
  k.flow('go', circ(24, 3, .25, -Math.PI * .75), C.wish, { n: 16, speed: .1, closed: true, size: .6 }); P.forEach((p, i) => k.flow('k' + i, i % 2 ? [[0, .9, 0], [p[0], .5, p[2]]] : [[p[0], .5, p[2]], [0, .9, 0]], C.know, { n: 5, size: .38, group: 'kn' }));
  k.part('script', group(...[-2.6, -.9, .8, 2.5].map((x, i) => at(box(1.1, .5, 1.1, i < 3 ? '#8aa6ad' : C.bad, { e: i < 3 ? 0 : .5 }), x, .25))), { go: 'automatic' }); k.flow('line', [[-4.2, .7, 0], [4.6, .7, 0]], '#cfe3e6', { n: 8, size: .5 }); k.tag('step', 'Fixed steps', [-1.6, 1.1, 0], { go: 'automatic' }); k.tag('stop', 'Surprise: it stops', [2.5, 1.1, 0], { go: 'automatic', c: C.bad });
  k.part('reflex', group(at(sph(.5, C.bad, { e: .5 }), -2.4, .6), at(ico(.55, C.human, { e: .3, n: 1 }), 2.4, .6)), { go: 'autonomic' }); k.flow('snap', [[-2.4, .6, 0], [2.4, .6, 0]], C.human, { n: 4, lift: 2, speed: .9, size: .9 }); k.tag('hot', 'Trigger', [-2.4, 1.4, 0], { c: C.bad, go: 'autonomic' }); k.tag('back', 'Reflex', [2.4, 1.5, 0], { c: C.human, go: 'autonomic' });
  k.part('human', person(), { p: [0, 3.1, 0], go: 'human-on-loop', tag: 'A person watches', dy: 1.1, c: C.human }); k.part('deck', group(cyl(.8, .8, .06, '#5c7f89', { o: .8 }), tor(.8, .03, C.human, { e: .8 })), { p: [0, 3, 0] }); k.flow('ask', [[-2.12, 1, 2.12], [0, 3.4, 0]], C.human, { n: 5, lift: 1, size: .5 });
  k.part('fast', ringLoop(1.3, C.res), { p: [0, .15, 0], go: 'fast-slow', tag: 'Fast loop: milliseconds', c: C.res, dy: .3 }); k.part('mid', ringLoop(2.5, C.svc), { p: [0, .15, 0], go: 'inner-outer' }); k.part('slow', ringLoop(3.8, C.biz), { p: [0, .15, 0], go: 'fast-slow' }); k.tag('mid', 'Medium loop: minutes', [2.5, .4, 0], { c: C.svc, go: 'inner-outer' }); k.tag('slow', 'Slow loop: days', [-3.8, .4, 0], { c: C.biz, go: 'fast-slow' });
  k.part('mapek', group(...['#fff'].map(() => at(tor(3, .09, C.know, { e: .5, o: .5 }), 0, .1))), {});
  k.cloudFn = (u, i, r) => { const a = u * TAU * 7, R = 3 + (r - .5) * 1.1; return i % 5 ? [R * Math.cos(a), (r - .5) * .5, R * Math.sin(a), [C.res, C.svc, C.biz, C.human][Math.floor(((a % TAU) / TAU) * 4)]] : disc(10, -1.2)(u, i, r); };
  k.tick = (t, dt) => { k.parts.fast.obj.rotation.y -= dt * 3; k.parts.mid.obj.rotation.y -= dt * .9; k.parts.slow.obj.rotation.y -= dt * .2; k.parts.know.obj.rotation.y += dt * .25; };
}

/* 3. Domains: a wall, a gate, a loop inside */
function domain(k) {
  k.part('ground', base(5.2));
  k.part('dome', dome(3, C.svc), { go: 'domain', tag: 'The wall', dy: 3.1, c: C.svc }); k.part('gate', group(at(box(1.1, 1.3, .16, C.wish, { e: .35 }), 0, .65), at(box(.75, 1, .2, '#0f2229'), 0, .5), glow(C.wish, 2.2, .3)), { p: [0, 0, 3.05], go: 'domain-services', tag: 'One gate', dy: 1.5, c: C.wish });
  k.part('kit', group(at(rack(), -1.2, 0, -.7), at(rack(), -1.9, 0, .1), at(router(), 1.3, 0, -.9), at(router(), 1.8, 0, .3), at(tower(C.res, 1.7), 0, 0, -1.7)), { go: 'domain-services', tag: 'Hidden inside', dy: 1.9, c: C.res }); k.part('loop', ringLoop(1.2, C.proof), { p: [0, .1, .3], go: 'closed-loop', tag: 'Its own loop', dy: .4, c: C.proof });
  k.part('brain', group(at(ico(.42, C.know, { n: 1, e: .6 }), 0, .75), at(glow(C.know, 1.8, .4), 0, .75)), { p: [0, 0, .3], go: 'domain-intelligence', tag: 'Its own brain', dy: 1.4, c: C.know });
  k.part('menu', group(...[C.biz, C.svc, C.res].map((c, i) => at(box(1.2, .34, .1, c, { e: .4 }), 0, 2.2 - i * .45))), { p: [2.4, 0, 3.4], go: 'domain-services', tag: 'Service catalogue', dy: 2.6, c: C.biz }); k.part('asker', group(oct(.4, C.wish, { e: .8 }), glow(C.wish, 2, .5)), { p: [0, 1, 6], go: 'intent', tag: 'Wish', dy: .6, c: C.wish });
  k.flow('in', [[0, 1, 6], [0, .8, 3], [0, .7, .4]], C.wish, { n: 7, size: .6 }); k.flow('out', [[.35, .7, .4], [.35, .8, 3], [.35, 1, 6]], C.proof, { n: 7, size: .6 });
  k.part('nestA', dome(1.15, C.res, .22), { p: [-1.3, .02, .2], group: 'nest', go: 'nested-domain', tag: 'Inner domain', dy: 1.2, c: C.res }); k.part('nestB', dome(1.15, C.know, .22), { p: [1.3, .02, .2], group: 'nest', go: 'nested-domain' });
  k.part('fedA', dome(1.6, C.res), { p: [-3, 0, 1], group: 'fed', go: 'federated-domain', tag: 'Operator A', dy: 1.7, c: C.res }); k.part('fedB', dome(1.6, C.svc), { p: [3, 0, 1], group: 'fed', go: 'federated-domain', tag: 'Operator B', dy: 1.7, c: C.svc }); k.part('fedC', dome(1.6, C.know), { p: [0, 0, -3], group: 'fed', go: 'federated-domain', tag: 'Cloud provider', dy: 1.7, c: C.know });
  [[-3, 1, 3, 1], [3, 1, 0, -3], [0, -3, -3, 1]].forEach(([a, b, c, d], i) => k.flow('f' + i, [[a, .6, b], [c, .6, d]], C.wish, { n: 7, group: 'peer', lift: .8, size: .5 }));
  k.part('ghost', group(...[-1.6, 0, 1.6].map((x, i) => at(person(), x, 0, 5 + i % 2 * .5))), { go: 'human-on-loop' });
  k.cloudFn = (u, i, r) => { if (i % 3 === 0) return disc(9, -1)(u, i, r); const y = r, a = i * 2.39996, R = 3 * Math.sqrt(1 - y * y); return [R * Math.cos(a), y * 3, R * Math.sin(a), C.svc]; }; k.tick = (t, dt) => { k.parts.loop.obj.rotation.y -= dt; k.parts.asker.obj.rotation.y += dt; k.parts.brain.obj.position.y = .06 * Math.sin(t * 2); };
}

/* 4. The big picture: three layers, one brain, nine connections */
function stack(k) {
  const BL = [['im', 'Intent management', -3, 'imf', C.wish], ['di', 'Domain intelligence', 0, 'domain-intelligence', C.know], ['clm', 'Closed loop', 3, 'closed-loop', C.proof]];
  LAY.forEach(([n, t, c, y], i) => {
    k.part(n, plate(9, 5, c, .2), { p: [0, y, 0], go: n === 'biz' ? 'business-layer' : n === 'svc' ? 'service-layer' : 'resource-layer', tag: t + ' layer', c, group: 'layers', side: 0 }); k.tag(n, t + ' layer', [-4.3, y + .1, 2.5], { c, go: n === 'biz' ? 'business-layer' : n === 'svc' ? 'service-layer' : 'resource-layer' });
    BL.forEach(([b, bt, x, go, bc]) => { const o = b === 'im' ? group(at(oct(.52, C.wish, { e: .5 }), 0, .7), at(cyl(.6, .7, .16, '#38555f'), 0, .12)) : b === 'di' ? group(at(ico(.52, C.know, { n: 1, e: .5 }), 0, .7), at(cyl(.6, .7, .16, '#38555f'), 0, .12)) : group(at(ringLoop(.62, C.proof), 0, .4), at(cyl(.7, .8, .16, '#38555f'), 0, .12)); k.part(b + i, o, { p: [x, y, 0], go, group: 'blocks', ...(i === 1 ? { tag: bt, dy: 1.4, c: bc } : {}) }); });
    k.part('n' + i, group(plate(2.6, 3.4, c, .12), at(cyl(.4, .5, .5, c, { e: .3 }), 0, .3)), { p: [-7.3, y, 0], go: 'federated-domain', group: 'neigh' });
    k.flow('F' + (i + 1), [[-3, y + .6, 0], [-7.3, y + .6, 0]], c, { n: 7, group: 'F', lift: .9, size: .55 }); k.tag('F' + (i + 1), 'F' + (i + 1), [-5.1, y + 1.1, 0], { c, go: 'f-points' });
    k.flow('K' + (i + 1), [[0, y + .8, 0], [3, y + 1.4, -1.4], [6.8, y + .3, -.6]], C.know, { n: 8, group: 'K', size: .5 }); k.tag('K' + (i + 1), 'K' + (i + 1), [5.4, y + .9, -1], { c: C.know, go: 'k-points' });
  });
  k.part('users', group(at(phone(C.biz), -1, 0), at(house(), .4, 0), at(office(1.2), 1.9, 0, 0), at(person(), -2, 0)), { p: [-3, 6.4, 0], go: 'an-consumers', tag: 'Users', dy: 1.6, c: C.human });
  k.part('domains', group(at(dome(1.15, C.res, .25), -3, 0), at(tower(C.res, .95), -3, 0), at(dome(1.15, C.res, .25), 0, 0), at(router(), 0, 0), at(dome(1.15, C.res, .25), 3, 0), at(rack(C.res, .8), 3, 0)), { p: [0, -3.35, 1.5], go: 'domain', tag: 'Autonomous domains', dy: 1.2, c: C.res });
  k.part('ki', group(box(.5, 9.4, 4.4, C.know, { o: .16, e: .3 }), ...[3, 1, -1, -3].map((y, i) => at(box(.7, 1.1, 2.6, [C.know, '#9a74ee', '#c5a6ff', '#8866d6'][i], { e: .3 }), 0, y))), { p: [7.4, .3, 0], go: 'ki-plane', tag: 'Knowledge and intelligence', dy: 5, c: C.know });
  [[6.8, 3.9], [3.9, .5], [.5, -2.9]].forEach(([a, b], i) => { k.flow('I' + (i + 1), [[-3, a, 0], [-3, b, 0]], C.wish, { n: 6, group: 'I', size: .75, speed: .3 }); k.flow('R' + (i + 1), [[-2.2, b, .5], [-2.2, a, .5]], C.proof, { n: 6, group: 'R', size: .65, speed: .3 }); k.tag('I' + (i + 1), 'I' + (i + 1), [-3, (a + b) / 2 + .2, 0], { c: C.wish, go: 'i-points', side: -1 }); });
  const lp = (n, x, y0, y1, z, c) => k.flow(n, [[x, y0, z], [x + 1.1, (y0 + y1) / 2 + .4, z], [x, y1, z], [x - 1.1, (y0 + y1) / 2, z]], c, { n: 14, speed: .16, closed: true, group: 'four', size: .6 });
  lp('ub', -4, 6.8, -3, 1.6, C.human); lp('bs', -.8, 3.6, .3, 1.6, C.biz); lp('sr', 1.5, .3, -3, 1.6, C.svc); k.flow('rr', circ(16, 1, -2.7).map(p => [p[0] + 3.4, p[1], p[2] + 1.6]), C.res, { n: 9, speed: .3, closed: true, group: 'four', size: .6 });
  k.tag('lu', 'User loop', [-4.6, 4.9, 1.6], { c: C.human, go: 'user-loop' }); k.tag('lb', 'Business loop', [.4, 2.2, 1.6], { c: C.biz, go: 'business-loop' }); k.tag('ls', 'Service loop', [2.6, -1.2, 1.6], { c: C.svc, go: 'service-loop' }); k.tag('lr', 'Resource loop', [4.2, -2.9, 1.6], { c: C.res, go: 'resource-loop' });
  k.cloudFn = (u, i, r) => { const j = i % 4; if (j === 3) return disc(13, -5.6)(u, i, r); const a = i * .618 % 1; return [(a - .5) * 9, LAY[j][3], (r - .5) * 5, LAY[j][2]]; };
  k.tick = (t, dt) => { for (const i of [0, 1, 2]) { k.parts['im' + i].obj.rotation.y += dt * .7; k.parts['clm' + i].obj.rotation.y -= dt * (.5 + i); k.parts['di' + i].obj.rotation.y += dt * .3; } };
}

/* 5. Owner and handler, and the messages between them */
function deal(k) {
  k.part('owner', group(at(cyl(1.2, 1.35, .4, C.biz, { e: .25 }), 0, .2), at(oct(.8, C.biz, { e: .45 }), 0, 1.6)), { p: [-4, 0, 0], go: 'intent-owner', tag: 'Intent owner', dy: 2.7, c: C.biz }); k.part('handler', group(at(cyl(1.2, 1.35, .4, C.svc, { e: .25 }), 0, .2), at(ico(.8, C.svc, { e: .4, n: 1 }), 0, 1.6)), { p: [4, 0, 0], go: 'intent-handler', tag: 'Intent handler', dy: 2.7, c: C.svc });
  k.part('ground', base(6)); k.part('handler2', group(at(cyl(.9, 1, .3, C.svc, { e: .15 }), 0, .15), at(ico(.55, C.svc, { e: .3, n: 1 }), 0, 1.1)), { p: [3.4, 0, -3.2], group: 'more', go: 'one-one', tag: 'Another handler', dy: 1.9, c: C.svc });
  const M = [['set', 'SET', C.wish, 2.4, 0, 1], ['remove', 'REMOVE', C.bad, 1.3, .9, 1], ['report', 'REPORT', C.proof, .5, 1.7, -1], ['probe', 'PROBE', '#8fd0ff', 3.6, -.9, 1], ['best', 'BEST', '#ffd1a1', 4.8, -1.8, 1], ['judge', 'JUDGE', C.know, -.1, 2.5, -1]];
  for (const [n, t, c, y, z, d] of M) { const a = [-3.2, 1.5, z * .5], b = [3.2, 1.5, z * .5]; k.flow(n, d > 0 ? [a, [0, y, z], b] : [b, [0, y, z], a], c, { n: 9, size: .7, group: 'msg' }); k.tag(n, t, [0, y + .1, z], { c, go: ['probe', 'best', 'judge'].includes(n) ? n : 'set-remove-report' }); }
  k.flow('set2', [[-3.2, 1.5, -.5], [0, 2.6, -2.2], [3, 1.2, -3]], C.wish, { n: 9, size: .6 });
  k.part('registry', group(at(cyl(1, 1.1, .3, C.know, { e: .3 }), 0, .15), ...[0, 1, 2, 3].map(i => at(box(1.1, .16, .8, i % 2 ? '#dfe9ea' : C.know, { e: .15 }), 0, .45 + i * .22))), { p: [0, 0, -3.8], go: 'registry', tag: 'Registry', dy: 1.9, c: C.know }); k.flow('reg', [[4, 1.4, 0], [2.4, 1.8, -2.6], [0, 1, -3.8]], C.know, { n: 7 }); k.flow('look', [[0, 1, -3.8], [-2.4, 1.8, -2.6], [-4, 1.4, 0]], C.know, { n: 7 });
  k.part('net', group(...[-1.1, 0, 1.1].map(z => at(router(), 0, 0, z))), { p: [7, 0, 0], go: 'resource-layer', tag: 'Its own network', dy: .8, c: C.res }); k.flow('inner', circ(16, 1.7, .9).map(p => [p[0] + 5.6, p[1], p[2]]), C.proof, { n: 12, closed: true, speed: .2 });
  k.part('person', person(), { p: [-4, 0, 2.2], go: 'delegation', tag: 'Accountable person', dy: 1.1, c: C.human });
  k.cloudFn = (u, i, r) => { const s = i % 2 ? 1 : -1; if (i % 4 === 0) return disc(9, -1.2)(u, i, r); const a = i * 2.39996, y = r * 2 - 1, R = Math.sqrt(1 - y * y); return [s * 4 + R * Math.cos(a) * 1.5, 1.5 + y * 1.5, R * Math.sin(a) * 1.5, s > 0 ? C.svc : C.biz]; }; k.tick = (t, dt) => { k.parts.owner.obj.children[0].children[1].rotation.y += dt * .6; k.parts.handler.obj.children[0].children[1].rotation.y += dt * .4; };
}

/* 6. A path with stations: phases, steps, a road */
const path = (list, { R = 5.4, up = 0 } = {}) => k => {
  const n = list.length, P = list.map((_, i) => { const u = n === 1 ? .5 : i / (n - 1); return [(u - .5) * 2 * R, i * up, -Math.cos((u - .5) * 2.6) * 2.4 + 1.6]; });
  list.forEach(([id, t, c, go], i) => k.part(id, group(at(cyl(.78, .88, .3 + i * up, c, { e: .3 }), 0, .15 - i * up / 2), at(i % 2 ? ico(.4, '#eef6f6', { e: .1 }) : oct(.42, '#eef6f6', { e: .1 }), 0, .95), at(tor(.78, .03, '#fff', { e: .4 }), 0, .31)), { p: P[i], go, tag: t, dy: 1.6, c, group: 'st' }));
  k.flow('walk', P.map(p => [p[0], p[1] + .55, p[2]]), C.wish, { n: 16, speed: .09, size: .6 }); if (n > 3) k.flow('back', [[P[n - 1][0], P[n - 1][1] + .6, P[n - 1][2]], [0, up * n / 2 + .5, 4.6], [P[0][0], .6, P[0][2]]], C.proof, { n: 14, speed: .12, size: .5 });
  k.cloudFn = (u, i, r) => i % 3 ? [(u - .5) * 2.3 * R, u * up * n + (r - .5) * .5, -Math.cos((u - .5) * 2.8) * 2.4 + 1.6 + (r - .5) * 1.6, list[Math.min(n - 1, Math.floor(u * n))][2]] : disc(10, -1.4)(u, i, r); k.tick = (t, dt) => list.forEach(([id]) => { k.parts[id].obj.children[0].children[1].rotation.y += dt * .5; });
};

/* 7. An intent, taken apart */
function crystal(k) {
  const shell = new T.OctahedronGeometry(2.9, 0); k.part('shell', group(mesh(shell, C.wish, { o: .1, e: .4 }), edge(shell, C.wish, .8)), { p: [0, 2.6, 0], go: 'intent', tag: 'Intent', dy: 3, c: C.wish });
  k.part('delivery', box(1.3, .8, 1.3, C.biz, { e: .35 }), { p: [-.85, 3, 0], go: 'delivery-exp', tag: 'Delivery expectation', dy: .8, c: C.biz, group: 'ex' }); k.part('property', box(1.3, .8, 1.3, C.svc, { e: .35 }), { p: [.85, 3, 0], go: 'property-exp', tag: 'Property expectation', dy: .8, c: C.svc, group: 'ex' }); k.part('reportx', box(1.3, .8, 1.3, C.proof, { e: .3 }), { p: [0, 1.7, 0], go: 'reporting-exp', tag: 'Reporting expectation', dy: .8, c: C.proof, group: 'ex' });
  k.part('target', group(tor(.7, .07, C.res, { flat: false, e: .6 }), tor(.36, .06, '#fff', { flat: false, e: .3 }), sph(.12, C.res, { e: 1 })), { p: [-3.6, 2.8, 0], go: 'target-params', tag: 'Target: on what', dy: 1, c: C.res }); k.part('params', group(at(tor(.7, .07, C.human, { flat: false, arc: Math.PI, e: .6 }), 0, 0), at(box(.06, .7, .06, '#fff', { e: .4 }), .16, .28)), { p: [3.6, 2.8, 0], go: 'target-params', tag: 'Condition: how much', dy: 1, c: C.human }); k.part('context', group(cyl(.8, .8, .1, C.know, { e: .3 }), at(box(.05, .06, .5, '#fff', { e: .4 }), 0, .08, .15), at(box(.4, .06, .05, '#fff', { e: .4 }), .16, .08, 0)), { p: [0, -.6, 1.4], go: 'context', tag: 'Context: when', dy: .5, c: C.know });
  k.flow('t1', [[-3, 2.8, 0], [-1.4, 3, 0]], C.res, { n: 5 }); k.flow('p1', [[3, 2.8, 0], [1.4, 3, 0]], C.human, { n: 5 }); k.flow('c1', [[0, -.4, 1.4], [0, 1.4, .4]], C.know, { n: 5 });
  // three words make one fact; many facts make a web of meaning
  const T3 = [['subj', 'Subject', 'My slice', C.biz, -3.4], ['pred', 'Predicate', 'has latency', C.wish, 0], ['obj', 'Object', 'below 10 ms', C.svc, 3.4]]; for (const [n, t, , c, x] of T3) k.part(n, n === 'pred' ? box(1.5, .5, .5, c, { e: .4 }) : sph(.85, c, { e: .35 }), { p: [x, 2, 0], go: 'triple', tag: t, dy: 1, c, group: 'tri' }); k.flow('tr', [[-3.4, 2, 0], [3.4, 2, 0]], C.wish, { n: 10 });
  const W = Array.from({ length: 26 }, (_, i) => { const y = 1 - 2 * (i + .5) / 26, a = i * 2.39996, r = Math.sqrt(1 - y * y); return [r * Math.cos(a) * 4, y * 3.2 + 2, r * Math.sin(a) * 3.4]; }), seg = []; W.forEach((p, i) => { for (const j of [i + 3, i + 5, i + 8]) if (j < 26) seg.push(V(...p), V(...W[j])); });
  k.part('web', group(...W.map((p, i) => at(sph(.17 + (i % 4) * .05, [C.biz, C.svc, C.know, C.res][i % 4], { e: .6 }), ...p)), new T.LineSegments(new T.BufferGeometry().setFromPoints(seg), new T.LineBasicMaterial({ color: '#8fc3cc', transparent: true, opacity: .45 }))), { go: 'ontology' }); k.tag('web', 'Ontology', [0, 5.6, 0], { go: 'ontology', c: C.know }); k.tag('webn', 'Every dot is a word with one meaning', [0, -1.6, 0], { go: 'iri' });
  k.part('d1', doc(C.wish, 1.7), { p: [-2.6, 2.2, 0], go: 'fmt-intent', tag: 'The intent', dy: 1.6, c: C.wish }); k.part('d2', doc(C.proof, 1.7), { p: [2.6, 2.2, 0], go: 'fmt-report', tag: 'The report', dy: 1.6, c: C.proof }); k.flow('mirror', [[-1.6, 2.2, .3], [1.6, 2.2, .3]], C.proof, { n: 8, lift: 1 });
  k.part('core', group(oct(1.2, C.wish, { e: .5 }), glow(C.wish, 6, .4)), { p: [0, 2.3, 0], go: 'common-model', tag: 'Common model', dy: 1.4, c: C.wish }); circ(6, 3.5, 2.3).forEach((p, i) => k.part('ext' + i, box(.9, .9, .9, [C.know, C.res, C.svc][i % 3], { e: .35 }), { p, go: 'extension-model', group: 'ext', ...(i === 1 ? { tag: 'Extension models', dy: .8, c: C.know } : {}) }));
  k.cloudFn = (u, i, r) => { if (i % 4 === 0) return disc(10, -2)(u, i, r); const y = r * 2 - 1, a = i * 2.39996, m = 2.9 * (1 - Math.abs(y)); return [m * Math.cos(a), 2.6 + y * 2.9, m * Math.sin(a), C.wish]; }; k.tick = (t, dt) => { k.parts.shell.obj.rotation.y += dt * .15; k.parts.core.obj.rotation.y += dt * .4; k.parts.web.obj.children[0].rotation.y = 0; };
}

/* 8. Six levels, five tasks */
export const MATRIX = [['Execution', 'PMSSSS'], ['Awareness', 'PMMSSS'], ['Analysis', 'PPMMSS'], ['Decision', 'PPPMSS'], ['Intent', 'PPPPMS']];
function levels(k) {
  const NM = ['Manual', 'Assisted', 'Partial', 'Conditional', 'High', 'Full'], X = i => (i - 2.5) * 1.75;
  for (let i = 0; i < 6; i++) { const h = .4 + i * .72, c = new T.Color(C.human).lerp(new T.Color(C.svc), i / 5).getStyle(); k.part('L' + i, group(at(box(1.6, h, 3.4, c, { e: .18, rad: .05 }), 0, h / 2)), { p: [X(i), 0, 0], go: 'l' + i, tag: `L${i} ${NM[i]}`, dy: h + .4, c, group: 'stairs' }); }
  k.part('walker', person(), { p: [X(0), .4, .6], go: 'levels' }); k.part('robot', agent(C.svc, .38), { p: [X(4), 4, .6], go: 'l4' });
  MATRIX.forEach(([t, row], z) => { const g = group(); [...row].forEach((v, i) => { const c = v === 'P' ? C.human : v === 'S' ? C.svc : C.wish; g.add(at(box(1.4, .8, .85, c, { e: .35 }), X(i), 0, 0)); }); k.part('m' + z, g, { p: [0, 5.4 - z * 1.4, 0], group: 'matrix', go: ['execution', 'awareness', 'analysis', 'decision', 'intent'][z] }); k.tag('m' + z, t, [X(0) - 1.0, 5.4 - z * 1.4, .5], { side: -1, go: ['execution', 'awareness', 'analysis', 'decision', 'intent'][z] }); });
  for (let i = 0; i < 6; i++) k.tag('c' + i, 'L' + i, [X(i), 5.85, 0], { go: 'l' + i });
  k.tag('p', 'People', [X(1), 1.6, 1], { c: C.human }); k.tag('s', 'System', [X(4.4), 3.2, 1], { c: C.svc }); k.tag('ps', 'Shared', [X(2.6), 2.2, 1], { c: C.wish });
  // scenario pillars: a company has many levels at once
  [['Fault repair', 3.6], ['Energy saving', 4], ['Quality', 2.8], ['Complaints', 2.2], ['Planning', 1.4]].forEach(([t, v], i) => k.part('sc' + i, group(at(box(1.2, v * .95, 1.2, new T.Color(C.human).lerp(new T.Color(C.svc), v / 5).getStyle(), { e: .25 }), 0, v * .475)), { p: [(i - 2) * 2, 0, 0], group: 'scen', go: 'eval-object', tag: `${t} ${v}`, dy: v * .95 + .35 }));
  k.cloudFn = (u, i, r) => { if (i % 3 === 0) return disc(10, -1)(u, i, r); const s = Math.min(5, Math.floor(u * 6)); return [X(s) + (r - .5) * 1.5, .4 + s * .72 + .1, ((i * .618) % 1 - .5) * 3.4, s > 3 ? C.svc : C.human]; }; k.tick = t => { k.parts.robot.obj.children[0].position.y = Math.sin(t * 2) * .12; };
}

/* 9. How a score is made: service × network × work */
function cube(k) {
  const G = new T.BoxGeometry(.92, .92, .92), I = (n, f) => { const m = new T.InstancedMesh(G, mat(C.res, { o: .3, e: .3 }), n), x = new T.Matrix4(), c = new T.Color(); for (let i = 0; i < n; i++) { const [p, col] = f(i); m.setMatrixAt(i, x.makeTranslation(...p)); m.setColorAt(i, c.set(col)); } m.material.color.set('#fff'); return m; };
  k.part('grid', I(4 * 3 * 6, i => { const a = i % 6, b = Math.floor(i / 6) % 3, c = Math.floor(i / 18); return [[(a - 2.5), b + .5, c - 1.5], [C.res, C.svc, C.biz][b]]; }), { go: 'eval-object' }); k.part('pick', group(box(1, 1, 1, C.wish, { e: .8 }), glow(C.wish, 3, .5)), { p: [.5, 1.5, 1.5], go: 'eval-object', tag: 'One scored cell', dy: .9, c: C.wish });
  k.tag('ax', 'Work: six flows', [1.5, -.3, 2.4], { go: 'six-flows' }); k.tag('ay', 'Networks', [-3.3, 1.5, 2], { go: 'eval-object' }); k.tag('az', 'Services', [3.3, .2, 0], { go: 'eval-object' });
  [['Aware', 3, C.res], ['Analyse', 2.5, C.svc], ['Decide', 2, C.biz], ['Execute', 4, C.human], ['Intent', 1.5, C.wish]].forEach(([t, v, c], i) => k.part('b' + i, group(at(box(1, v, 1, c, { e: .3 }), 0, v / 2), at(poly([[-.55, 5, .55], [.55, 5, .55]], '#6d929b', .5), 0, 0)), { p: [(i - 2) * 1.6, 0, 0], group: 'bars', go: 'task-context', tag: `${t} ${v.toFixed(1)}`, dy: v + .3, c }));
  k.part('avg', group(box(8.4, .05, 1.6, C.wish, { o: .5, e: .9 })), { p: [0, 2.6, 0], go: 'weighted-average' }); k.tag('avg', 'Score 2.6', [4, 2.7, .6], { c: C.wish, go: 'weighted-average' });
  [['Growth', C.biz], ['Experience', C.svc], ['Efficiency', C.res]].forEach(([t, c], i) => k.part('e' + i, group(at(cyl(.9, 1, .3, c, { e: .3 }), 0, .15), at(mesh(new T.ConeGeometry(.45, .9, 4), c, { e: .5 }), 0, 1.9), at(box(.3, .9, .3, c, { e: .4 }), 0, 1)), { p: [(i - 1) * 3, 0, 0], group: 'kei', go: 'kei', tag: t, dy: 2.7, c }));
  k.cloudFn = (u, i, r) => i % 3 ? [((i * .618) % 1 - .5) * 6, r * 3, ((i * .382) % 1 - .5) * 4, [C.res, C.svc, C.biz][Math.floor(r * 3)]] : disc(9, -1)(u, i, r);
}

/* 10. Agents: a team that talks, inside a fence */
function agents(k) {
  k.part('ground', base(5.6)); k.part('person', person(), { p: [-2.2, 0, .4], go: 'human-on-loop', tag: 'Engineer', dy: 1.2, c: C.human, group: 'pair' }); k.part('copilot', agent(C.know, .5), { p: [0, 1.1, 0], go: 'agents', tag: 'Copilot: suggests', dy: .9, c: C.know, group: 'pair' }); k.part('box1', rack(C.res, 1.5), { p: [2.6, 0, 0], tag: 'Network', dy: 1.8, c: C.res, group: 'pair' });
  k.flow('advice', [[0, 1.1, 0], [-2.2, .9, .4]], C.know, { n: 6, lift: .9 }); k.flow('do', [[-2.2, .7, .4], [2.6, .8, 0]], C.human, { n: 8, lift: -.4 }); k.part('solo', agent(C.svc, .6), { p: [0, 1.2, 0], go: 'agents', tag: 'Agent: acts', dy: 1, c: C.svc }); k.flow('acts', [[0, 1.2, 0], [2.6, .8, 0]], C.svc, { n: 8 }); k.flow('sees', [[2.6, 1.3, 0], [0, 1.5, 0]], C.res, { n: 6, lift: 1.4 });
  const T5 = [['boss', 'Service agent', C.svc, [0, 3.4, 0], 'a2a'], ['ag1', 'Radio agent', C.res, [-3.4, 1, 1.4], 'agents'], ['ag2', 'Transport agent', C.res, [0, 1, 2.6], 'agents'], ['ag3', 'Core agent', C.res, [3.4, 1, 1.4], 'agents'], ['ag4', 'Energy agent', C.proof, [2.2, 1, -2.4], 'agents'], ['ag5', 'Knowledge agent', C.know, [-2.2, 1, -2.4], 'knowledge']]; T5.forEach(([n, t, c, p, go]) => k.part(n, agent(c, n === 'boss' ? .62 : .44), { p, go, tag: t, dy: .9, c, group: 'team' }));
  T5.slice(1).forEach(([n, , c, p], i) => { k.flow('x' + i, [T5[0][3], p], C.wish, { n: 5, group: 'talk', lift: .5, size: .5 }); k.flow('y' + i, [p, T5[1 + (i + 1) % 5][3]], c, { n: 5, group: 'peer', lift: .5, size: .45 }); });
  const cg = new T.IcosahedronGeometry(4.7, 1); k.part('fence', group(at(edge(cg, C.wish, .45), 0, 1.6), at(mesh(cg, C.wish, { o: .04, e: .4 }), 0, 1.6)), { go: 'trust' }); k.tag('fence', 'Guardrails', [0, 6.2, 0], { go: 'trust', c: C.wish });
  k.part('twin', group(...[[-1.4, 0], [0, .8], [1.4, 0]].map(([x, z]) => at(router(C.know), x, 0, z)), at(plate(4.6, 3, C.know, .2), 0, -.1, .2)), { p: [0, 3.2, -.4], go: 'digital-twin', tag: 'Digital twin: try it here first', dy: 1.1, c: C.know }); k.part('real', group(...[[-1.4, 0], [0, .8], [1.4, 0]].map(([x, z]) => at(router(C.res), x, 0, z)), at(plate(4.6, 3, C.res, .2), 0, -.1, .2)), { p: [0, .2, -.4], go: 'resource-layer', tag: 'Real network', dy: .7, c: C.res }); k.flow('copy', [[-1.9, .6, 0], [-1.9, 3.1, 0]], C.res, { n: 7 }); k.flow('safe', [[1.9, 3.1, 0], [1.9, .6, 0]], C.proof, { n: 7 });
  k.cloudFn = (u, i, r) => { if (i % 3 === 0) return disc(9, -1)(u, i, r); const y = r * 2 - 1, a = i * 2.39996, R = Math.sqrt(1 - y * y) * 4.7; return [R * Math.cos(a), 1.6 + y * 4.7, R * Math.sin(a), i % 2 ? C.svc : C.know]; }; k.tick = (t, dt) => { for (const n of ['copilot', 'solo', 'boss', 'ag1', 'ag2', 'ag3', 'ag4', 'ag5']) { const o = k.parts[n].obj.children[0]; o.position.y = Math.sin(t * 1.6 + n.length + n.charCodeAt(2)) * .1; o.rotation.y += dt * .5; } k.parts.fence.obj.rotation.y += dt * .05; };
}

/* 11. One hundred operators */
function crowd(k) {
  const n = 100, g = new T.BoxGeometry(.52, 1, .52), m = new T.InstancedMesh(g, mat('#ffffff', { e: 0, r: .5 }), n), x = new T.Matrix4(), c = new T.Color(), now = Array(n).fill(.4), want = Array(n).fill(.4), col = Array.from({ length: n }, () => new T.Color('#4d6b74')), wc = col.map(q => q.clone()), order = Array.from({ length: n }, (_, i) => i);
  for (let i = 0; i < n; i++) m.setColorAt(i, col[i]); m.frustumCulled = false; k.part('all', m, { go: 'kei-survey' }); k.part('ground', base(5.4), { p: [0, -.02, 0] });
  k.set = md => { if (!md) return; const [hi, a, , lo] = md.split(','); order.forEach((o, j) => { const on = j < +hi; want[o] = on ? 2.1 : .45; wc[o].set(on ? (a === 'low' ? C.human : C.svc) : '#4d6b74'); }); void lo; };
  k.tag('mid', '', [0, 2.9, 0]); for (const [t, s] of [['now', '4 at Level 4 today'], ['y27', '20 expect it by 2027'], ['y30', '81 aim for it by 2030'], ['acc', '79 still at Level 0 or 1']]) k.tag(t, s, [-1.6, 2.5, -2.6], { c: t === 'acc' ? C.human : C.svc, go: 'kei-survey' }); k.tag('one', 'Each block is 1 in 100 operators', [2.4, .7, 3.3], { go: 'kei-survey' });
  k.cloudFn = (u, i, r) => i % 2 ? [((i * .618) % 1 - .5) * 7.4, r * 2, ((i * .382) % 1 - .5) * 7.4, C.svc] : disc(9, -1)(u, i, r);
  k.tick = (t, dt) => { for (let i = 0; i < n; i++) { const kf = 1 - Math.exp(-(dt || 1) * (2 + (i % 10) * .3)); now[i] += (want[i] - now[i]) * kf; col[i].lerp(wc[i], kf); x.makeScale(1, now[i], 1); x.setPosition((i % 10 - 4.5) * .72, now[i] / 2, (Math.floor(i / 10) - 4.5) * .72); m.setMatrixAt(i, x); m.setColorAt(i, col[i]); } m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; };
}

/* 12. The standards bodies on one building */
function bodies(k) {
  LAY.forEach(([n, t, c, y]) => { const yy = y * .8 + 3; k.part(n, plate(12, 4.6, c, .08), { p: [0, yy, 0], group: 'floors' }); k.tag('f' + n, t, [-5.9, yy, 2.2], { c }); });
  Object.entries(BODIES).forEach(([id, b]) => { if (!b.box) return; const [x, y0, y1, z] = b.box, h = (y1 - y0), o = group(box(1.05, h, 1.05, b.c, { o: .8, e: .25 }), at(tor(.3, .04, '#fff', { flat: false, e: .5 }), 0, h / 2 + .4)); k.part(id, o, { p: [x, (y0 + y1) / 2, z], go: 'b:' + id, tag: b.short, dy: h / 2 + .5, c: b.c, group: b.set }); });
  k.cloudFn = (u, i, r) => { const j = i % 4; if (j === 3) return disc(12, -2)(u, i, r); return [((i * .618) % 1 - .5) * 12, LAY[j][3] * .8 + 3, (r - .5) * 4.6, LAY[j][2]]; };
}

/* 13. All specifications as a constellation. Same dots, two layouts: by family, or by year. */
export const YEAR0 = 2015, YEAR1 = 2028.6;
function specs(k) {
  const L = SPECS, by = {}; L.forEach(s => (by[s.g] ||= []).push(s)); const fam = {}, yr = {}, F = { vision: [0, 4.6, 0], biz: [-4.2, 2.4, 1], arch: [0, 1.6, 2.4], intent: [4.4, 2, 1.2], tio: [6.2, -1, -1], level: [-3.6, -1.3, 2.4], ai: [1, -2.2, 3], etsi: [-5.4, -3.6, -2], gpp: [-1.4, -4.8, -1], ietf: [2.8, -4.6, -1.6], itu: [5.6, -4.2, .6], open: [0, -1.6, -4.2] };
  for (const [g, a] of Object.entries(by)) a.forEach((s, i) => { const [x, y, z] = F[g], n = a.length, q = i * 2.39996, r = n === 1 ? 0 : .62 * Math.sqrt(i + .3); fam[s.id] = [x + r * Math.cos(q), y + r * Math.sin(q) * .8, z + Math.sin(i * 1.7) * .7]; });
  const col = {}; [...L].sort((a, b) => a.y - b.y).forEach(s => { const c = Math.round((s.y - YEAR0) * 1.0); col[c] = (col[c] || 0) + 1; const j = col[c] - 1; yr[s.id] = [(s.y - (YEAR0 + YEAR1) / 2) * 1.08, (j % 2 ? 1 : -1) * Math.ceil(j / 2) * .62, (j % 3 - 1) * .5]; });
  L.forEach(s => { const b = BODIES[s.b], o = s.mine ? group(box(.52, .66, .1, b.c, { e: .5, rad: .04 }), at(box(.36, .05, .02, '#fff', { e: .4, rad: .01 }), 0, .14, .06), at(box(.36, .05, .02, '#fff', { e: .4, rad: .01 }), 0, 0, .06), glow(b.c, 1.6, .35)) : s.plan ? edge(new T.BoxGeometry(.36, .46, .08), b.c, .9) : box(.36, .46, .08, b.c, { e: .4, rad: .03 }); if (s.plan) o.add(new T.Mesh(new T.BoxGeometry(.36, .46, .08), mat(b.c, { o: .12, e: .3 }))); k.part(s.id, o, { p: fam[s.id], go: 's:' + s.id, tag: s.id, dy: .42, c: b.c, group: s.mine ? 'mine' : s.b }); });
  const yv = {}; for (const [n, [x, y, z]] of Object.entries(yr)) yv[n] = [y * 1.05, -x, z];
  const lines = new T.LineSegments(new T.BufferGeometry(), new T.LineBasicMaterial({ color: '#8fc3cc', transparent: true, opacity: .4 })), E = []; L.forEach(s => (s.l || []).forEach(([t]) => { if (k.parts[t]) E.push([s.id, t]); })); lines.geometry.setAttribute('position', new T.BufferAttribute(new Float32Array(E.length * 6), 3)); lines.frustumCulled = false; k.root.add(lines);
  k.layouts = { fam, yr, yv }; k.edges = E; for (let y = 2015; y <= 2028; y++) { const q = (y + .5 - (YEAR0 + YEAR1) / 2) * 1.08; k.tag('y' + y, String(y), [q, -4.6, 0]); k.tag('v' + y, String(y), [-3.9, -q, 0]); }
  const FN = { vision: 'Vision', biz: 'Business', arch: 'Architecture', intent: 'Intent', tio: 'Intent ontology', level: 'Levels and scores', ai: 'AI and agents', etsi: 'ETSI', gpp: '3GPP', ietf: 'IETF, IRTF', itu: 'ITU-T', open: 'O-RAN, open source' }; for (const [g, t] of Object.entries(FN)) k.tag('g-' + g, t, [F[g][0], F[g][1] + 1.3, F[g][2]], { go: 'g:' + g });
  k.hot = null; k.tick = () => { const a = lines.geometry.attributes.position; E.forEach(([p, q], i) => { const A = k.parts[p], B = k.parts[q], on = A.tv && B.tv && (!k.hot || k.hot === p || k.hot === q); const o = on ? B.obj.position : A.obj.position; a.setXYZ(i * 2, ...A.obj.position.toArray()); a.setXYZ(i * 2 + 1, o.x, o.y, o.z); }); a.needsUpdate = true; lines.material.opacity = .42 * k.vis; };
  k.cloudFn = (u, i, r) => { const y = 1 - 2 * u, a = i * 2.39996, R = Math.sqrt(1 - y * y) * (9 + r * 3); return [R * Math.cos(a), y * 8, R * Math.sin(a), i % 3 ? C.dust : C.know]; };
}

/* 14. Every word of the atlas, tied to its neighbours */
function words(k) {
  const n = CONCEPTS.length, pos = {}, S = STAGES.map((s, i) => { const y = 1 - 2 * (i + .5) / 16, a = i * 2.39996, r = Math.sqrt(1 - y * y); return [r * Math.cos(a) * 5.2, y * 5, r * Math.sin(a) * 5.2]; }), m = new T.InstancedMesh(new T.SphereGeometry(.13, 12, 8), mat('#fff', { e: 0 }), n), x = new T.Matrix4(), c = new T.Color(); m.material.emissive.set('#223'); 
  const PAL = [C.biz, C.wish, C.svc, C.human, C.res, C.know, C.proof, '#ff9ec0'], hue = i => PAL[i % 8]; CONCEPTS.forEach((q, i) => { const s = S[q.stage], b = 2.39996 * q.n, y = 1 - 2 * (q.n + .5) / STAGES[q.stage].c.length, r = Math.sqrt(1 - y * y) * 1.25; pos[q.id] = [s[0] + r * Math.cos(b), s[1] + y * 1.25, s[2] + r * Math.sin(b)]; m.setMatrixAt(i, x.makeTranslation(...pos[q.id])); m.setColorAt(i, c.set(hue(q.stage))); });
  const seg = []; CONCEPTS.forEach(q => q.links.forEach(l => { if (q.id < l) seg.push(V(...pos[q.id]), V(...pos[l])); })); k.part('dots', group(m), {}); k.parts.dots.go = 'x'; k.pick = h => h.object === m ? CONCEPTS[h.instanceId].id : null; k.part('lines', new T.LineSegments(new T.BufferGeometry().setFromPoints(seg), new T.LineBasicMaterial({ color: '#8fc3cc', transparent: true, opacity: .16 }))); k.wpos = pos;
  STAGES.forEach((s, i) => k.tag('s' + i, SHORT[i], [S[i][0] * 1.06, S[i][1] * 1.06 + .3, S[i][2] * 1.06], { c: hue(i), go: 'st:' + i }));
  k.part('halo', group(glow('#fff', 1.6, .6), tor(.3, .025, '#fff', { e: 1, flat: false })), { p: [0, 60, 0] }); const near = new T.LineSegments(new T.BufferGeometry(), new T.LineBasicMaterial({ color: C.wish, transparent: true, opacity: .9 })); k.root.add(near); for (let i = 0; i < 7; i++) k.tag('n' + i, '', [0, 0, 0], {});
  k.focus = id => { const q = CONCEPTS.find(z => z.id === id); k.parts.halo.go = null; if (q) k.parts.halo.base.splice(0, 3, ...pos[id]); near.geometry.dispose(); near.geometry = new T.BufferGeometry(); if (!q) return []; const a = pos[id], N = [...q.links].slice(0, 6), s = []; N.forEach(l => s.push(V(...a), V(...pos[l]))); near.geometry.setFromPoints(s); [id, ...N].forEach((w, i) => { const z = CONCEPTS.find(e => e.id === w); k.tags['n' + i] = { text: z.t, go: w, c: hue(z.stage), at: v => v.set(...pos[w]) }; }); return a; };
  k.cloudFn = (u, i, r) => { const q = CONCEPTS[i % n], p = pos[q.id]; return [p[0] + (r - .5), p[1] + ((i * .618) % 1 - .5), p[2] + ((i * .382) % 1 - .5), hue(q.stage)]; };
  k.tick = t => { near.material.opacity = k.vis * .9; near.visible = k.vis > .1; void t; };
}
export const SHORT = ['Why', 'The promise', 'Layers and loops', 'Control loops', 'Domains', 'Architecture', 'Intent', 'Owner and handler', 'Messages', 'Shared meaning', 'Writing an intent', 'Reports', 'Levels', 'Scoring', 'AI and trust', 'The road ahead'];

export const SCENES = { net: k => (net(k), k), loop: k => (loop(k), k), domain: k => (domain(k), k), stack: k => (stack(k), k), deal: k => (deal(k), k), crystal: k => (crystal(k), k), levels: k => (levels(k), k), cube: k => (cube(k), k), agents: k => (agents(k), k), crowd: k => (crowd(k), k), bodies: k => (bodies(k), k), specs: k => (specs(k), k), words: k => (words(k), k),
  phases: k => (path([['ph1', '1 Detection', C.res, 'detection'], ['ph2', '2 Investigation', C.svc, 'investigation'], ['ph3', '3 Definition', C.biz, 'definition'], ['ph4', '4 Distribution', C.human, 'distribution'], ['ph5', '5 Operation', C.proof, 'operation']])(k), k),
  road: k => (path([['r19', '2019', C.res, 'whitepapers'], ['r22', '2022', C.svc, 'ref-arch'], ['r25', '2025', C.biz, 'l4-roadmap'], ['r26', '2026, now', C.wish, 'agents'], ['r28', '2028', C.know, 'l4-roadmap'], ['r30', '2030', C.proof, 'l5']], { up: .55 })(k), k) };
