// Chooses which cards to ask next.
import { bank, shuffle } from './bank.js'; import { db, due, weak, state } from './store.js'; import { CONCEPTS } from './content/index.js';
let byC, byS; const index = () => { if (byC) return; byC = {}; byS = {}; for (const c of bank()) { (byS[c.s] ||= []).push(c); if (c.c) (byC[c.c] ||= []).push(c); } };
export const cardsOf = id => (index(), byC[id] || []); export const cardsIn = s => (index(), byS[s] || []);
const used = c => { const q = db.q[c.id]; return q ? q[0] + q[1] : 0; };
export const freshCount = cs => cs.filter(c => !used(c)).length;
// Unseen cards first, then cards that went wrong, then the rest. Spread over ideas and question styles.
export function choose(cards, n, { easy = 0, avoid = new Set() } = {}) {
  const rank = c => (used(c) ? 2 + (db.q[c.id][0] >= db.q[c.id][1] ? 1 : 0) : 0) + (easy ? (c.d - 1) * 1.2 : 0) + Math.random();
  const sorted = cards.filter(c => !avoid.has(c.id)).map(c => [rank(c), c]).sort((a, b) => a[0] - b[0]).map(x => x[1]), out = [], perC = {}, perK = {}; let cap = 1;
  const kind = c => c.k === 'tf' ? 'tf' : c.k === 'mc' ? c.id.split(':')[1]?.replace(/\d.*$/, '') || 'sc' : c.k;
  while (out.length < n && cap < 60) { for (const c of sorted) { if (out.length >= n) break; if (out.includes(c)) continue; const k = kind(c), a = c.c || c.id; if ((perC[a] || 0) >= cap || (perK[k] || 0) >= Math.max(1, Math.ceil(n * (k === 'tf' ? .25 : .16))) * cap) continue; out.push(c); perC[a] = (perC[a] || 0) + 1; perK[k] = (perK[k] || 0) + 1; } cap++; }
  return shuffle(out);
}
export const forConcepts = (ids, n, o) => choose(ids.flatMap(cardsOf), n, o);
export const review = n => { const d = due().map(c => c.id), w = weak().map(c => c.id), ids = [...new Set([...d, ...w])].slice(0, 40); return ids.length ? forConcepts(ids, Math.min(n, ids.length * 2)) : []; };
// Questions from places already walked, weakest and most overdue first.
export function lookBack(before, n, avoid) { const now = Date.now(), seen = CONCEPTS.filter(c => c.stage < before && state(c.id) > 0).map(c => { const x = db.c[c.id]; return [x.box - (x.due < now ? 2 : 0) + Math.random(), c.id]; }).sort((a, b) => a[0] - b[0]).slice(0, n * 2).map(x => x[1]); return seen.length ? forConcepts(shuffle(seen).slice(0, Math.max(n, 1)), n, { avoid }) : []; }
export function gateSet(i, n = 12) { const old = lookBack(i, 4), now = choose(cardsIn(i).filter(c => c.d > 1 || c.k !== 'tf'), n - old.length, { avoid: new Set(old.map(c => c.id)) }); return shuffle([...old, ...now]); }
export { bank, shuffle };
