// Joins the progress of two devices. `base` is what both sides last agreed on; without it (first sign-in here) nothing is counted twice.
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b), keys = (...o) => new Set(o.flatMap(x => Object.keys(x || {})));
const first = (a, b) => a && b ? Math.min(a, b) : a || b || 0;
const count = (b, l = 0, r = 0) => b === undefined ? Math.max(l, r) : Math.max(0, r + l - b);
const each = (B, L, R, f) => Object.fromEntries([...keys(L, R)].map(k => [k, f(B ? B[k] : undefined, L?.[k], R?.[k])]));
const moved = (B, b, l, r) => B && same(l, b) ? r : B && same(r, b) ? l : undefined; // only one side changed: take that side
export function merge(base, local, remote) {
  if (!remote) return local;
  const eL = local.epoch || 0, eR = remote.epoch || 0; // a newer "start over" or loaded backup replaces everything older
  if (base && eL !== eR) return eL > eR ? local : { ...remote, theme: local.theme };
  const B = base, side = k => { const m = moved(B, B?.[k], local[k], remote[k]); return m === undefined ? local[k] ?? remote[k] : m; };
  const card = (b, l, r) => { if (!l || !r) return l || r; const m = moved(B, b, l, r); if (m) return m; const z = B ? b || { r: 0, w: 0 } : undefined;
    const lo = B || l.r + l.w === r.r + r.w ? (l.box < r.box ? l : r.box < l.box ? r : l.due <= r.due ? l : r) : l.r + l.w > r.r + r.w ? l : r; // in doubt, review sooner
    return { seen: first(l.seen, r.seen), box: lo.box, due: lo.due, r: count(z?.r, l.r, r.r), w: count(z?.w, l.w, r.w) }; };
  const best = (b, l, r) => Math.max(l || 0, r || 0), seenQ = new Set();
  const out = { ...remote, ...local, epoch: eR,
    c: each(B?.c, local.c, remote.c, card),
    q: each(B?.q, local.q, remote.q, (b, l, r) => !l || !r ? l || r : [0, 1].map(i => count(B ? b?.[i] || 0 : undefined, l[i], r[i]))),
    days: each(B?.days, local.days, remote.days, (b, l, r) => count(B ? b || 0 : undefined, l, r)),
    gates: each(0, local.gates, remote.gates, best), walk: each(B?.walk, local.walk, remote.walk, (b, l, r) => moved(B, b, l, r) ?? best(0, l, r)), read: { ...remote.read, ...local.read },
    quizzes: [...remote.quizzes, ...local.quizzes].filter(q => { const k = q.t + '|' + q.name; return !seenQ.has(k) && seenQ.add(k); }).sort((a, b) => a.t - b.t).slice(-500), day0: first(local.day0, remote.day0) };
  for (const k of ['route', 'way']) { const v = side(k); if (v === undefined) delete out[k]; else out[k] = v; }
  return out;
}
