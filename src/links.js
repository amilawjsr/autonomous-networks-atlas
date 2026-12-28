// The connections: word <-> clause <-> document <-> step of a track <-> what each standards group says.
// A clause has the key  t:<document>#<branch>  or  t:<document>#<branch>.<part>
import { TREES } from './content/outlines.js'; import { FOUND, INSIDE } from './content/where.gen.js'; import { SAID } from './content/terms.js'; import { ALLCH } from './content/tracks.js'; import { BODIES, SPEC, ROSETTA } from './content/specs.js'; import { CONCEPTS } from './content/index.js'; import { PAGES } from './content/pages.js'; import { DOCS } from './content/docs.gen.js';
export const slug = id => id.replace(/ /g, '_').replace(/–/g, '-'); const BY = Object.fromEntries(Object.keys(TREES).map(id => [slug(id), id])); export const unslug = s => BY[s] || null;
export const node = k => { const m = /^t:(.+)#(\d+)(?:\.(\d+))?$/.exec(k), d = m && TREES[m[1]], b = d?.b[+m[2]], l = m?.[3] !== undefined ? b?.l[+m[3]] : null; return !b || (m[3] !== undefined && !l) ? null : { d, b, l, i: +m[2], j: m[3] === undefined ? -1 : +m[3] }; };
// "TS 28.312", "4.5.3" -> the nearest clause in the tree
export function clause(doc, n) {
  let d = TREES[doc]; const z = /^ZSM 0(27|28|29|30|31)$/.exec(doc); if (z) { d = TREES['ZSM 027–031']; const i = d.b.findIndex(b => b.n === '0' + z[1]), j = d.b[i].l.findIndex(l => l.n && (l.n === n || n.startsWith(l.n + '.') || l.n.startsWith(n + '.'))); return `t:${d.id}#${i}${j < 0 ? '' : '.' + j}`; } if (!d) return null;
  let best = null, len = -1; d.b.forEach((b, i) => { const ok = q => q && (q === n || n.startsWith(q + '.')); if (ok(b.n) && b.n.length > len) { best = `t:${d.id}#${i}`; len = b.n.length; } b.l.forEach((l, j) => { if (ok(l.n) && l.n.length > len) { best = `t:${d.id}#${i}.${j}`; len = l.n.length; } }); }); return best;
}
const IDS = [...Object.keys(TREES), 'ZSM 027', 'ZSM 028', 'ZSM 029', 'ZSM 030', 'ZSM 031'].sort((a, b) => b.length - a.length);
export const sources = o => o.split(';').map(s => { s = s.trim(); const id = IDS.find(i => s === i || s.startsWith(i + ' ')), n = id ? s.slice(id.length).trim() : ''; return { text: s, id, n, key: id ? (n && clause(id, n)) || 's:' + (TREES[id] ? id : 'ZSM 027–031') : null }; });
// Word -> the clauses where it stands out most.
const INV = {}; for (const [d, o] of Object.entries(INSIDE)) for (const [k, L] of Object.entries(o)) L.forEach((w, r) => (INV[w] ||= []).push([`t:${d}#${k}`, r - (k.includes('.') ? .5 : 0)]));
for (const L of Object.values(INV)) L.sort((a, b) => a[1] - b[1]);
export const clausesOf = (w, n = 6) => { const out = [], docs = {}; for (const [k, r] of INV[w] || []) { if (r > 5) break; const d = k.slice(2, k.indexOf('#')); if ((docs[d] = (docs[d] || 0) + 1) > 2) continue; out.push(k); if (out.length >= n) break; } return out; };
export const found = w => FOUND[w] || [], READ = Object.values(TREES).filter(d => d.kind === 'full').length;
export const wordsIn = (d, i, j = -1) => INSIDE[d]?.[j < 0 ? `${i}` : `${i}.${j}`] || INSIDE[d]?.[`${i}`] || [];
export const docWords = d => Object.entries(FOUND).map(([w, L]) => [w, L.find(x => x[0] === d)?.[2] || 0]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
// How each group says it. Built from our reading of the clause, and from the table of names.
export const said = k => { const S = SAID[k], R = ROSETTA.find(r => r.id === k)?.r || {}; return S ? Object.entries(S).map(([b, [d, n, x]]) => ({ b, d, n, x, name: R[b] && R[b] !== '–' ? R[b] : '', key: clause(d, n) || 's:' + d })) : []; };
// Word -> steps of the three tracks
const STEP = {}; for (const c of ALLCH) c.b.forEach((b, j) => b.k.forEach(k => { const o = STEP[k] ||= {}; (o[c.track.id] ||= []).push([c, j]); })); export const steps = k => STEP[k] || {};
export const inBody = (b, w) => { const own = w.b === b; return own ? 2 : (FOUND[w.k] || []).some(x => SPEC[x[0]]?.b === b) || SAID[w.k]?.[b] ? 1 : 0; };
// Ideas and reading chapters that belong to the pages of a clause
export const ideasOf = q => q.b.p && SPEC[q.d.id]?.mine ? CONCEPTS.filter(c => c.s === q.d.id && +PAGES[c.id] >= (q.l?.p || q.b.p) && +PAGES[c.id] < (q.l ? q.b.l[q.j + 1]?.p || q.b.to : q.b.to) + (q.l ? .5 : 0)).map(c => c.id) : [];
export const readOf = q => { const d = DOCS.find(d => d.id === q.d.id); if (!d || !q.b.p) return null; const p = q.l?.p || q.b.p; let i = -1; d.ch.forEach((c, k) => { if (c.p[0] <= p && c.p[1] >= p) i = k; }); return i < 0 ? null : [`doc/${d.id}/${i}`, d.ch[i].t]; };
export const kindText = d => d.kind === 'full' ? `From the full text, ${/^\d/.test(d.ver) ? 'version ' : ''}${d.ver}` : d.kind === 'open' ? 'From public pages about it. We have not read the document itself.' : 'Not published yet. Only the plan is known.';
export { TREES, BODIES };
