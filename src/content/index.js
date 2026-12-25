import { EXPLAIN } from './explain.gen.js';
import a from './s01-04.js'; import b from './s05-08.js'; import c from './s09-12.js'; import d from './s13-16.js';
export const STAGES = [...a, ...b, ...c, ...d];
export const CONCEPTS = STAGES.flatMap((s, si) => s.c.map((c, i) => Object.assign(c, { stage: si, n: i, X: EXPLAIN[c.id], a: EXPLAIN[c.id].ex[0][2], e: EXPLAIN[c.id].ex[2][2] })));
export const BY_ID = Object.fromEntries(CONCEPTS.map(c => [c.id, c]));
// Links are two-way everywhere: on the map, in "related", and when wrong answers are picked.
for (const c of CONCEPTS) c.links = new Set(c.l);
for (const c of CONCEPTS) for (const l of c.l) { if (!BY_ID[l]) throw new Error(`${c.id} links to missing ${l}`); BY_ID[l].links.add(c.id); }
export const DAYS = [[0, 5], [6, 10], [11, 15]];
