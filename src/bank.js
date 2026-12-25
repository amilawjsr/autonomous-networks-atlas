// Turns the authored knowledge base into question cards. Deterministic: the same card always has the same id and text.
import { STAGES, CONCEPTS, BY_ID } from './content/index.js';
import { SCENARIOS, STATEMENTS, PAIRS, ORDERS, GROUPS } from './content/scenarios.js';
import { parse } from './dsl.js';

const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const shuffle = (a, r = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uniq = a => [...new Set(a)];
const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

// Blank out the answer when it appears inside the clue.
const COMMON = new Set('three four five seven eight nine good level levels operation operations autonomous autonomy network domain domains layer loop loops intent phase points point versus where which whole story stage choosing management function service business resource model expectation method order state state technique interface between parts report number version numbers family evaluation reference uses networks system kinds groups action task tasks'.split(' '));
export function mask(text, c) {
  const parts = c.t.replace(/^The /, '').split(/ versus | and |, /).filter(p => p.length > 1);
  const words = c.t.split(/[^A-Za-z0-9-]+/).filter(w => w.length > 4 && !COMMON.has(w.toLowerCase()));
  let out = text;
  for (const p of uniq([...parts, ...words]).sort((a, b) => b.length - a.length)) out = out.replace(new RegExp(`(?<![A-Za-z0-9])${p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:s|es)?(?![A-Za-z0-9])`, 'gi'), '____');
  return out;
}
// Ideas that may not be offered as wrong answers for each other: linked ones.
const clash = (a, b) => a.id === b.id || a.links.has(b.id);
function others(c, n, r, far = 0) {
  const same = shuffle(STAGES[c.stage].c.filter(o => !clash(c, o)), r), rest = shuffle(CONCEPTS.filter(o => o.stage !== c.stage && !clash(c, o)), r);
  const near = far ? 1 : 2; return [...same.slice(0, near), ...rest, ...same.slice(near)].slice(0, n);
}

let CARDS;
export function bank() {
  if (CARDS) return CARDS;
  const out = [], seen = new Set();
  const add = (id, card) => {
    const key = norm(card.q + '|' + (card.ctx || '')) + '=>' + norm(card.k === 'mc' || card.k === 'tf' ? card.o[card.a] : (card.seq || card.pairs).join());
    if (seen.has(key)) return; seen.add(key); out.push({ id, ...card });
  };
  const mc = (id, c, q, ctx, right, wrongs, why, d = 2, extra = {}) => {
    const w = uniq(wrongs).filter(x => x && norm(x) !== norm(right)).slice(0, 3); if (w.length < (extra.min || 3)) return;
    const o = shuffle([right, ...w], rng(hash(id))); add(id, { c: c.id, s: c.stage, k: 'mc', d, q, ctx, o, a: o.indexOf(right), why, ...extra });
  };
  const tf = (id, c, ctx, truth, why, d = 1) => add(id, { c: c.id, s: c.stage, k: 'tf', d, q: `${c.t}: true or false?`, ctx, o: ['True', 'False'], a: truth ? 0 : 1, why });

  for (const c of CONCEPTS) {
    const r = rng(hash(c.id)), say = `${c.t}: ${c.d}`;
    const T = n => others(c, 3, rng(hash(c.id + n))).map(o => o.t), F = (n, f) => others(c, 3, rng(hash(c.id + n))).map(f);
    // clue → term
    mc(c.id + ':def', c, 'Which idea is this?', c.d, c.t, T('a'), say, 1);
    mc(c.id + ':pic', c, 'What does this memory picture stand for?', mask(c.m, c), c.t, T('b'), say, 1);
    mc(c.id + ':ana', c, 'Which idea does this comparison explain?', mask(c.a, c), c.t, T('c'), say, 2);
    mc(c.id + ':ex', c, 'Which idea does this example show?', mask(c.e, c), c.t, T('d'), say, 2);
    mc(c.id + ':pl', c, 'Which idea is this, in plain words?', mask(c.X.p, c), c.t, T('pl'), say, 1);
    mc(c.id + ':ex2', c, 'Which idea does this everyday scene show?', mask(c.X.ex[1][2], c), c.t, T('x2'), say, 2);
    mc(c.id + ':myth', c, `“${c.f}” Why is this wrong?`, '', c.X.t, F('my', o => o.X.t), c.X.t, 2);
    mc(c.id + ':why', c, 'Which idea exists for this reason?', mask(c.y, c), c.t, T('e'), say, 3);
    if (c.h) mc(c.id + ':his', c, 'Whose history is this?', mask(c.h, c), c.t, T('f'), say, 3);
    c.x.forEach((x, i) => { if (x.length > 38) mc(`${c.id}:x${i}`, c, 'Which idea is this fact about?', mask(x, c), c.t, T('x' + i), x, 3); });
    // term → clue
    mc(c.id + ':tdef', c, `What is the best description of “${c.t}”?`, '', c.d, F('g', o => o.d), say, 1);
    mc(c.id + ':twhy', c, `Why does “${c.t}” exist?`, '', c.y, F('h', o => o.y), c.y, 2);
    mc(c.id + ':tana', c, `Which comparison fits “${c.t}”?`, '', c.a, F('i', o => o.a), c.a, 2);
    mc(c.id + ':tex', c, `Which example fits “${c.t}”?`, '', c.e, F('j', o => o.e), c.e, 2);
    mc(c.id + ':tpic', c, `Which picture did we place for “${c.t}”?`, '', c.m, F('k', o => o.m), c.m, 1);
    c.x.forEach((x, i) => { if (x.length > 38) mc(`${c.id}:tx${i}`, c, `Which statement is true for “${c.t}”?`, '', x, i % 2 ? [c.f, ...F('l' + i, o => o.f)] : [...F('l' + i, o => o.f).slice(0, 2), c.f], x, 2); });
    // true or false
    tf(c.id + ':t0', c, c.d, true, say);
    c.x.forEach((x, i) => tf(`${c.id}:t${i + 1}`, c, x, true, x));
    tf(c.id + ':f0', c, c.f, false, `Not so. ${c.d}`);
    others(c, 5, rng(hash(c.id + 'm'))).forEach((o, i) => tf(`${c.id}:f${i + 1}`, c, o.d, false, `That describes “${o.t}”. ${say}`));
    // is this really its picture / its reason?
    const swap = others(c, 5, rng(hash(c.id + 'p')));
    const claim = (id, q, ctx, ok, why) => add(id, { c: c.id, s: c.stage, k: 'tf', d: 1, q, ctx, o: ['Yes', 'No'], a: ok ? 0 : 1, why });
    const qp = `Is this the memory picture for “${c.t}”?`, qw = `Is this why “${c.t}” exists?`;
    claim(c.id + ':p0', qp, c.m, true, say); swap.slice(0, 2).forEach((o, i) => claim(`${c.id}:p${i + 1}`, qp, o.m, false, `That one stands for “${o.t}”. For ${c.t}: ${c.m}`));
    claim(c.id + ':w0', qw, c.y, true, say); swap.slice(2, 4).forEach((o, i) => claim(`${c.id}:w${i + 1}`, qw, o.y, false, `That is the reason for “${o.t}”. For ${c.t}: ${c.y}`));
    // spot the lie, place, book, neighbours
    if (c.x.length > 1) mc(c.id + ':lie', c, `One of these is wrong about “${c.t}”. Which?`, '', c.f, [c.d, ...c.x], `Not so. ${c.d}`, 2, { min: 3 });
    mc(c.id + ':loc', c, `Where on the walk did you meet “${c.t}”?`, '', STAGES[c.stage].place, shuffle(STAGES.filter(s => s.n - 1 !== c.stage && ![...c.links].some(l => BY_ID[l].stage === s.n - 1)), r).map(s => s.place), `${STAGES[c.stage].place}: ${STAGES[c.stage].name}.`, 1);
    c.l.forEach((l, i) => mc(`${c.id}:ln${i}`, c, `On the map, which idea is linked to “${c.t}”?`, '', BY_ID[l].t, others(c, 6, rng(hash(c.id + 'n' + i)), 1).filter(o => o.stage !== c.stage && !BY_ID[l].links.has(o.id)).map(o => o.t), `${c.t} ↔ ${BY_ID[l].t}: ${BY_ID[l].d}`, 3));
    fromDiagram(c, mc, add);
  }
  SCENARIOS.forEach(([id, q, right, ...w], i) => mc(`sc${i}`, BY_ID[id], q, '', right, w, `${BY_ID[id].t}: ${BY_ID[id].d}`, 2));
  STATEMENTS.forEach(([id, t, ok], i) => add(`st${i}`, { c: id, s: BY_ID[id].stage, k: 'tf', d: 1, q: 'True or false?', ctx: t, o: ['True', 'False'], a: ok ? 0 : 1, why: `${BY_ID[id].t}: ${BY_ID[id].d}` }));
  const S = id => STAGES.findIndex(s => s.id === id);
  PAIRS.forEach(([st, l, rt, cards], i) => cards.forEach(([t, a], j) => add(`pr${i}.${j}`, { c: '', s: S(st), k: 'mc', d: 1, q: `${l} or ${rt}?`, ctx: t, o: [l, rt], a, why: `“${t}” belongs to ${a ? rt : l}.` })));
  ORDERS.forEach(([st, q, seq, why], i) => add(`or${i}`, { c: '', s: S(st), k: 'order', d: 2, q: `Put in order: ${q}`, seq, why }));
  GROUPS.forEach(([st, q, g, items], i) => items.forEach(([t, a], j) => add(`gr${i}.${j}`, { c: '', s: S(st), k: 'mc', d: 2, q, ctx: t, o: g.slice(0, 6), a, why: `“${t}” belongs to ${g[a]}.` })));
  // matching sets
  STAGES.forEach((st, si) => { for (let v = 0; v < 8; v++) { const r = rng(hash(st.id + v)), pick = []; for (const c of shuffle(st.c, r)) if (pick.length < 4 && !pick.some(p => clash(p, c))) pick.push(c);
    if (pick.length === 4) add(`ma${si}.${v}`, { c: '', s: si, k: 'match', d: 2, q: v % 2 ? 'Match each idea with its comparison' : 'Match each idea with its meaning', pairs: pick.map(c => [c.t, v % 2 ? c.a : c.d, c.id]), why: STAGES[si].gist }); } });
  return (CARDS = out);
}

function fromDiagram(c, mc, add) {
  const g = parse(c.g), other = (t, own) => { const r = rng(hash(c.id + t)), bad = new Set(own.map(norm));
    return shuffle(CONCEPTS.filter(o => o !== c && !c.links.has(o.id) && o.stage !== c.stage && o.g.startsWith(t)), r).flatMap(o => parse(o.g).nodes.slice(t === 'hub' ? 1 : 0).map(n => n.t)).filter(x => !bad.has(norm(x))); };
  if (c.g.includes('*')) return; // same picture as a sibling, with one part lit up
  if (['flow', 'loop', 'steps', 'time', 'pyr', 'stack', 'nest'].includes(g.type)) {
    const n = g.nodes.map(x => x.y ? `${x.y} ${x.t}` : x.t); if (new Set(n).size !== n.length || n.length < 3) return;
    const down = ['pyr', 'stack'].includes(g.type), inw = g.type === 'nest', next = down ? 'directly below' : inw ? 'directly inside' : 'right after', prev = down ? 'directly above' : inw ? 'directly around' : 'right before';
    const what = `In the picture of “${c.t}”`, show = n.join(down ? ' ↓ ' : ' → ') + (g.type === 'loop' ? ' → …' : ''), fill = other(g.type, n);
    n.forEach((x, i) => { const nx = n[i + 1] ?? (g.type === 'loop' ? n[0] : null), pv = n[i - 1] ?? (g.type === 'loop' ? n[n.length - 1] : null);
      if (nx) mc(`${c.id}:nx${i}`, c, `${what}, what comes ${next} this?`, x, nx, [...n.filter(y => y !== x && y !== nx), ...fill], show, 2, { dia: c.id });
      if (pv) mc(`${c.id}:pv${i}`, c, `${what}, what comes ${prev} this?`, x, pv, [...n.filter(y => y !== x && y !== pv), ...fill], show, 3, { dia: c.id }); });
    if (n.length <= 6) add(`${c.id}:ord`, { c: c.id, s: c.stage, k: 'order', d: 2, q: `Rebuild the picture of “${c.t}”${down ? ', top to bottom' : inw ? ', from outside to inside' : ''}`, seq: n, loop: g.type === 'loop', why: show, dia: c.id });
  }
  if (g.type === 'hub') { const n = g.nodes.slice(1).map(x => x.t), out = other('hub', n);
    n.forEach((x, i) => mc(`${c.id}:hb${i}`, c, `Which of these belongs to “${c.t}”?`, '', x, out.slice(i * 3), n.join(' · '), 2, { dia: c.id }));
    if (n.length > 2) for (let i = 0; i < 2; i++) mc(`${c.id}:od${i}`, c, `Which one does NOT belong to “${c.t}”?`, '', out[i + 20] || out[i], shuffle(n, rng(hash(c.id + i))), n.join(' · '), 2, { dia: c.id }); }
  if (g.type === 'vs' && g.sides.length === 2) { const [a, b] = g.sides; g.sides.forEach((s, si) => s.items.forEach((x, i) => { if (g.sides[1 - si].items.some(y => norm(y) === norm(x))) return;
    mc(`${c.id}:vs${si}${i}`, c, `${c.t}: which side is this on?`, x, s.t, [si ? a.t : b.t], `${s.t}: ${s.items.join('; ')}.`, 1, { min: 1, dia: c.id }); })); }
  if (g.type === 'table') { const cell = v => ({ P: 'People', PS: 'Shared', S: 'System' })[v] || v;
    g.rows.forEach((row, ri) => row.slice(1).forEach((v, ci) => { if (!/[a-z0-9]/i.test(v)) return; const col = uniq([...g.rows.map(x => x[ci + 1]), ...g.rows.flatMap(x => x.slice(1))]).filter(x => /[a-z0-9]/i.test(x) && x !== v).map(cell);
      mc(`${c.id}:tb${ri}.${ci}`, c, `${c.t}: ${g.head[0].toLowerCase()} “${row[0]}”`, `${g.head[ci + 1]} = ?`, cell(v), col, `${row[0]}, ${g.head[ci + 1]}: ${cell(v)}`, 2, { min: 2, dia: c.id });
      if (g.head.length === 2 && g.rows.filter(x => x[1] === v).length === 1) mc(`${c.id}:tr${ri}`, c, `${c.t}: which ${g.head[0].toLowerCase()} fits?`, v, row[0], g.rows.filter(x => x !== row).map(x => x[0]), `${row[0]}: ${v}`, 2, { min: 1, dia: c.id }); })); }
  if (g.type === 'triple') g.rows.forEach((t, i) => mc(`${c.id}:tp${i}`, c, 'Which word joins the two in this triple?', `${t[0]} — ? — ${t[2]}`, t[1], ['is the opposite of', 'is older than', 'is cheaper than'], t.join(' – '), 1, { dia: c.id }));
  if (g.type === 'seq') g.msgs.forEach((m, i) => { if (g.msgs.filter(x => x.t === m.t).length > 1) return; const all = g.actors.flatMap(a => g.actors.filter(b => b !== a).map(b => `${a} → ${b}`)); mc(`${c.id}:sq${i}`, c, `${c.t}: who sends this to whom?`, m.t, `${m.from} → ${m.to}`, shuffle(all, rng(hash(c.id + i))), `${m.from} → ${m.to}: ${m.t}`, 2, { min: 1, dia: c.id }); });
}
