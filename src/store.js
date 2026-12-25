// Progress lives on this device, and also in the account of anybody who signs in (sync.js). Spacing is squeezed so three days are enough: 10 min, 1 h, 8 h, 1 d, 2 d, 4 d.
import { CONCEPTS, STAGES } from './content/index.js';
const KEY = 'atlas-progress-1', M = 60e3, H = 60 * M, D = 24 * H;
export const GAPS = [0, 10 * M, H, 8 * H, D, 2 * D, 4 * D];
const fresh = () => ({ v: 1, c: {}, q: {}, quizzes: [], gates: {}, walk: {}, read: {}, epoch: 0, day0: 0, days: {}, theme: 'auto' });
export const isBackup = o => !!o && o.v === 1 && ['c', 'q', 'gates', 'walk', 'days'].every(k => o[k] && typeof o[k] === 'object' && !Array.isArray(o[k])) && Array.isArray(o.quizzes)
  && Object.values(o.c).every(x => x && ['seen', 'box', 'due', 'r', 'w'].every(k => Number.isFinite(x[k]))) && o.quizzes.every(x => x && typeof x.name === 'string' && ['t', 'n', 'ok'].every(k => Number.isFinite(x[k])));
export let db = fresh(); export let saveFailed = false;
try { const o = JSON.parse(localStorage.getItem(KEY)); if (isBackup(o)) db = { ...fresh(), ...o }; } catch { /* first visit, or storage is blocked */ }
let hook = () => {}; export const onSave = f => { hook = f; };
const write = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); saveFailed = false; } catch { saveFailed = true; } };
export const save = () => { write(); hook(); };
export const empty = () => ({ ...fresh(), theme: db.theme });
export const adopt = o => { db = { ...fresh(), ...o }; write(); }; // from the account: not a change made here
export const replace = o => { db = { ...fresh(), ...o, epoch: Date.now() }; save(); };
export const reset = () => { db = { ...empty(), epoch: Date.now() }; save(); };
const rec = id => db.c[id] ||= { seen: 0, box: 0, due: 0, r: 0, w: 0 };
const today = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const see = id => { const c = rec(id); if (!c.seen) c.seen = Date.now(); if (!db.day0) db.day0 = Date.now(); save(); };
export function grade(id, ok, now = Date.now()) {
  const c = rec(id); if (ok) { c.r++; if (c.box < 2 || now >= c.due) { c.box = Math.min(6, c.box + 1); c.due = now + GAPS[c.box]; } } else { c.w++; c.box = Math.max(0, c.box - 2); c.due = now; }
}
export function answer(card, ok) {
  const q = db.q[card.id] ||= [0, 0]; q[ok ? 0 : 1]++; const ids = card.k === 'match' ? card.pairs.map(p => p[2]) : card.c ? [card.c] : []; ids.forEach(i => grade(i, ok)); const d = today(); db.days[d] = (db.days[d] || 0) + 1; if (!db.day0) db.day0 = Date.now(); save();
}
// 0 not seen, 1 explored, 2 learning (answered at least once), 3 mastered (right again after at least an hour's gap)
export const state = id => { const c = db.c[id]; return !c ? 0 : c.box >= 3 ? 3 : c.r + c.w ? 2 : c.seen ? 1 : 0; };
export const due = (now = Date.now()) => CONCEPTS.filter(c => { const x = db.c[c.id]; return x && x.r + x.w > 0 && x.due <= now; });
export const weak = () => CONCEPTS.filter(c => { const x = db.c[c.id]; return x && x.w > 0 && (x.box < 2 || x.w >= x.r); }).sort((a, b) => db.c[a.id].box - db.c[b.id].box || db.c[b.id].w - db.c[a.id].w);
export function stageStats(i) {
  const cs = STAGES[i].c, st = cs.map(c => state(c.id)), z = db.quizzes.filter(q => q.scope === i); let r = 0, w = 0; cs.forEach(c => { const x = db.c[c.id]; if (x) { r += x.r; w += x.w; } });
  return { n: cs.length, seen: st.filter(x => x > 0).length, quizzed: st.filter(x => x > 1).length, mastered: st.filter(x => x > 2).length, acc: r + w ? r / (r + w) : null, answered: r + w, quizzes: z.length, best: z.length ? Math.max(...z.map(q => q.ok / q.n)) : null, gate: db.gates[i] || 0 };
}
export const dayNumber = () => db.day0 ? Math.floor((new Date(today() + 'T12:00') - new Date(today(db.day0) + 'T12:00')) / D) + 1 : 1;
