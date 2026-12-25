import test from 'node:test'; import assert from 'node:assert/strict'; import { existsSync } from 'node:fs';
import { STAGES, CONCEPTS } from '../src/content/index.js'; import { bank, mask } from '../src/bank.js'; import { parse } from '../src/dsl.js';
const icon = i => existsSync(new URL(`../node_modules/@phosphor-icons/core/assets/duotone/${i}-duotone.svg`, import.meta.url));
test('concepts are complete, unique and use real icons', () => {
  assert.equal(new Set(CONCEPTS.map(c => c.id)).size, CONCEPTS.length); assert.equal(new Set(CONCEPTS.map(c => c.t)).size, CONCEPTS.length); const bad = [];
  for (const c of CONCEPTS) { for (const k of 't i d y m a e f s g'.split(' ')) if (!c[k]) bad.push(c.id + ' lacks ' + k); if (c.x.length < 1) bad.push(c.id + ' facts'); if (!icon(c.i)) bad.push(`${c.id} icon ${c.i}`);
    for (const m of c.g.matchAll(/\[([a-z0-9-]+)\]/g)) if (!icon(m[1])) bad.push(`${c.id} diagram icon ${m[1]}`);
    const g = parse(c.g); for (const n of g.nodes || []) if (!n.t) bad.push(c.id + ' empty node'); if (g.type === 'table') for (const r of g.rows) if (r.length !== g.head.length) bad.push(c.id + ' table row ' + r[0]);
    if (g.type === 'triple') for (const r of g.rows) if (r.length !== 3) bad.push(c.id + ' triple');
    const w = c.t.replace(/^The /, '').toLowerCase(); if (c.d.toLowerCase().includes(w)) bad.push(`${c.id} definition contains its own term`); }
  for (const s of STAGES) if (!icon(s.icon)) bad.push(s.id + ' icon'); assert.deepEqual(bad, []); });
test('the bank has 10,000+ unique, valid cards', () => { const b = bank(), kinds = {}; const bad = [];
  assert.equal(new Set(b.map(c => c.id)).size, b.length); for (const c of b) { kinds[c.k] = (kinds[c.k] || 0) + 1; if (!(c.s >= 0 && c.s < 16)) bad.push(c.id + ' stage');
    if (c.k === 'mc' || c.k === 'tf') { if (new Set(c.o.map(x => x.toLowerCase())).size !== c.o.length || !(c.a >= 0 && c.a < c.o.length)) bad.push(c.id + ' options ' + c.o); } }
  assert.deepEqual(bad, []); assert.equal(new Set(b.map(c => [c.q, c.ctx, c.k, ...(c.o || c.seq || c.pairs)].join('|'))).size, b.length); console.log(b.length, kinds); assert.ok(b.length >= 10000, String(b.length)); });
test('clues do not give the answer away', () => { const leak = bank().filter(c => c.c && c.k === 'mc' && /:(def|pic|ana|ex2?|pl|why|his|x\d)$/.test(c.id) && c.ctx.toLowerCase().includes(c.o[c.a].toLowerCase())); assert.deepEqual(leak.map(c => c.id), []); });
test('one prompt never has two different right answers', () => { const m = new Map(), bad = []; for (const c of bank()) if (c.k === 'mc' && c.ctx && !/:(nx|pv|vs|ln|hb|od|tx|tb|tr|sq|tp)/.test(c.id)) { const k = c.q + c.ctx, v = c.o[c.a]; if (m.has(k) && m.get(k) !== v) bad.push([c.id, k]); m.set(k, v); } assert.deepEqual(bad, []); });
test('every idea has a plain sentence, a story, three examples, a truth and a memory line', () => { const bad = []; for (const c of CONCEPTS) { const X = c.X; if (!X) { bad.push(c.id); continue; } if (!X.p || !X.t || !X.r) bad.push(c.id + ' text'); if (X.ex.length !== 3 || X.ex.some(e => !icon(e[0]) || !icon(e[1]) || !e[2])) bad.push(c.id + ' examples'); if (X.s.length < 3 || X.s.some(s => !s[1])) bad.push(c.id + ' story'); if (X.p.split(' ').length > 28) bad.push(c.id + ' plain sentence too long'); } assert.deepEqual(bad, []); });

import { DOCS } from '../src/content/docs.gen.js'; import { VIEWS } from '../src/content/views.js';
test('every document explains itself and each of its ideas stands in exactly one chapter', () => { const bad = [], ids = new Set(DOCS.map(d => d.id)); assert.equal(DOCS.length, 10);
  for (const d of DOCS) { const own = CONCEPTS.filter(c => c.s === d.id).map(c => c.id), put = d.ch.flatMap(c => c.c); for (const i of own) if (put.filter(x => x === i).length !== 1) bad.push(`${d.id}: ${i} in ${put.filter(x => x === i).length} chapters`); for (const i of put) if (!CONCEPTS.some(c => c.id === i)) bad.push(`${d.id}: unknown idea ${i}`);
    for (const r of d.rel) if (!ids.has(r) || r === d.id) bad.push(`${d.id}: related ${r}`); d.ch.forEach((c, k) => { if (c.p[1] < c.p[0] || c.p[1] > d.pages || (k && c.p[0] < d.ch[k - 1].p[0])) bad.push(`${d.id}: pages ${c.p}`); });
    for (const g of [d.g, ...d.ch.map(c => c.g)]) { const p = parse(g); if (p.type === 'table') for (const r of p.rows) if (r.length !== p.head.length) bad.push(`${d.id}: table row ${r}`); if (p.type === 'seq') for (const m of p.msgs) if (!p.actors.includes(m.from) || !m.to) bad.push(`${d.id}: message ${m.t}`); if (p.type === 'triple') for (const r of p.rows) if (r.length !== 3) bad.push(`${d.id}: triple ${r}`); } }
  assert.deepEqual(bad, []); });
test('every place starts with three everyday examples, and the telephone exchange is gone', () => { assert.equal(VIEWS.length, 16); const bad = []; VIEWS.forEach((v, i) => { if (!v.lead || v.ex.length !== 3) bad.push(i); for (const e of v.ex) if (e.length !== 5 || !icon(e[1]) || !icon(e[3])) bad.push(`${i} ${e[0]} ${e[1]} ${e[3]}`); if (v.ex[2][0] !== 'The network') bad.push(i + ' network'); }); assert.deepEqual(bad, []); assert.ok(!/telephone|switchboard|exchange/i.test(JSON.stringify(STAGES.map(s => [s.place, s.story, s.c.map(c => c.m)])))); });
