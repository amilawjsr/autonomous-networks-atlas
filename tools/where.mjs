// Finds every word of the atlas in the full text of the standards, and writes only the result: which word, which document, which page, how often.
// The texts stay on this computer. Usage: node tools/where.mjs <folder with the ten TM Forum texts> <folder with the public texts>
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'; import { TREES } from '../src/content/outlines.js'; import { DICT, RX, thing } from '../src/words.js';
const [own, pub] = process.argv.slice(2), F = {}; for (const f of readdirSync(own)) if (f.endsWith('.txt')) F[f.split('_')[0]] = [own + '/' + f];
Object.assign(F, { 'ZSM 002': ['ZSM_002'], 'ZSM 007': ['ZSM_007'], 'ZSM 009': ['ZSM_009-1'], 'ZSM 011': ['ZSM_011'], 'ZSM 012': ['ZSM_012'], 'ZSM 018': ['ZSM_018'], 'ZSM 027–031': ['ZSM_027', 'ZSM_028', 'ZSM_029', 'ZSM_030', 'ZSM_031'], 'ENI 005': ['ENI_005'], 'TS 28.100': ['TS_128_100'], 'TS 28.312': ['TS_128_312'], 'TS 28.567': ['TS_128_567'], 'TS 28.104': ['TS_128_104'], 'TS 28.105': ['TS_128_105'], 'RFC 7575': ['rfc7575'], 'RFC 8993': ['rfc8993'], 'RFC 9315': ['rfc9315'], 'RFC 9316': ['rfc9316'], 'Y.3172': ['Y_3172'], 'Y.3173': ['Y_3173'], 'Y.3061': ['Y_3061'], 'Y.3063': ['Y_3063'] }); for (const k in F) F[k] = F[k].map(x => x.includes('/') ? x : `${pub}/${x}.txt`);
const rx = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), WHERE = {}, CL = {}, RAW = {};
const scan = t => { const hit = []; RX.lastIndex = 0; let m; while ((m = RX.exec(t))) { const e = DICT.get(m[2].toLowerCase().replace(/\s+/g, ' ')); if (e && (!e.cs || m[2] === e.cs) && !e.id.includes(':') && thing(e.id)) hit.push([m.index, e.id]); RX.lastIndex = m.index + m[0].length; } return hit; };
for (const d of Object.values(TREES)) { if (d.kind !== 'full') continue; const files = F[d.id]; if (!files) { console.warn('no text', d.id); continue; }
  const series = files.length > 1, tot = {}; CL[d.id] = {};
  files.forEach((f, fi) => {
    const raw = readFileSync(f, 'utf8').replace(/\f/g, '\n'), marks = [...raw.matchAll(/^=== p(\d+)$/gm)].map(m => [m.index, +m[1]]), t = raw.replace(/\n/g, ' '), pg = i => { let p = 0; for (const [o, n] of marks) if (o <= i) p = n; else break; return p; };
    const start = marks.length ? marks.find(m => m[1] >= (series ? 5 : Math.max(1, d.b[0].p)))?.[0] || 0 : raw.search(/^1\. +Introduction/m), hits = scan(t).filter(h => h[0] >= start);
    for (const [i, id] of hits) { const q = tot[id] ||= [0, pg(i), series ? files[fi].match(/_0(\d\d)/)[1] : 0]; q[0]++; }
    const at = (n, p) => { const from = p ? marks.find(m => m[1] >= p)?.[0] ?? 0 : start, re = new RegExp(`^ *${rx(n)}\\.?(?=[ \\t:]|$)`, 'gm'); re.lastIndex = from; const m = n && re.exec(raw), lim = p ? marks.find(q => q[1] > p)?.[0] ?? raw.length : raw.length; return m && m.index < lim ? m.index : p ? from : -1; };
    const list = []; d.b.forEach((b, i) => { if (series && i !== fi) return; list.push([`${i}`, series ? start : at(b.n, b.p), 0]); b.l.forEach((l, j) => list.push([`${i}.${j}`, at(l.n, l.p), 1])); });
    list.forEach(([k, o, lv], i) => { if (o < 0) return; const nx = list.slice(i + 1).find(q => q[2] <= lv && q[1] > o)?.[1] ?? raw.length; (RAW[d.id] ||= {})[k] = hits.filter(h => h[0] >= o && h[0] < nx).map(h => h[1]); });
  });
  for (const [id, [n, p, s]] of Object.entries(tot)) (WHERE[id] ||= []).push([d.id, p, n, s]); }
const N = Object.keys(RAW).length, idf = id => Math.log(1 + N / (WHERE[id]?.length || N));
for (const [d, o] of Object.entries(RAW)) for (const [k, L] of Object.entries(o)) { const c = {}; L.forEach(i => { c[i] = (c[i] || 0) + 1; }); CL[d][k] = Object.entries(c).map(([i, n]) => [i, Math.sqrt(n) * idf(i)]).sort((a, b) => b[1] - a[1]).slice(0, k.includes('.') ? 8 : 14).map(x => x[0]); }
for (const L of Object.values(WHERE)) L.sort((a, b) => b[2] - a[2]);
writeFileSync(new URL('../src/content/where.gen.js', import.meta.url), `// Made by tools/where.mjs from the full texts. Only counts and page numbers, no text of the documents.\n// word: [document, first page, how often, part of a series]\nexport const FOUND = ${JSON.stringify(WHERE)};\n// document: branch or branch.leaf: the words that stand out there\nexport const INSIDE = ${JSON.stringify(CL)};\n`);
console.log(Object.keys(WHERE).length, 'words found in', N, 'documents;', JSON.stringify(CL).length / 1024 | 0, 'KB clauses');
