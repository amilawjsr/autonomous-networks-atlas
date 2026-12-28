import { STAGES, CONCEPTS, BY_ID, DAYS } from './content/index.js'; import { PAGES } from './content/pages.js';
import { diagram, esc, ic } from './diagram.js'; import { place, scene } from './scenes.js'; import { ICONS } from './icons.gen.js';
import { VIEWS, SIDES } from './content/views.js'; import { docPages } from './docs.js'; import { startPage } from './start.js'; import { accounts } from './account.js'; import { movie, wire, watch, face } from './movie.js'; import { guide } from './guide.js'; import { sheets, card, liven } from './sheet.js'; import { readPage, stop as hush, talking } from './voice.js'; import * as S from './store.js'; import { mask } from './bank.js'; import { bank, shuffle, choose, forConcepts, review, lookBack, gateSet, cardsOf, cardsIn, freshCount } from './picker.js';

const $ = (q, e = document) => e.querySelector(q), app = $('#app'), pct = x => Math.round(x * 100) + '%', T = CONCEPTS.length;
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(ICONS).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 256 256">${v}</symbol>`).join('')}</svg>`);
const standalone = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const vars = s => `--h:${s.hue};--sky:${s.sky};--dk:${s.ink}`, STATE = ['Not seen', 'Explored', 'Learning', 'Mastered'];
// Every page has a number in the browser history, so Back returns to the same page at the same height.
history.scrollRestoration = 'manual'; const SESSION = new Set(['play', 'walking', 'recalling', 'flashing']), trail = [], spots = []; let here = history.state?.n ?? 0, begun = false;
const go = h => { if (location.hash === '#' + h) { spots[here] = 0; route(); } else location.hash = h; };
const mark = (h, back) => { history.replaceState({ n: here, back }, '', '#' + h); trail[here] = h; };
const rep = h => { if (here > 0 && trail[here - 1] === h) history.back(); else { mark(h); spots[here] = 0; route(); } };
const canBack = () => here > 0 && trail[here - 1] !== undefined && !SESSION.has(trail[here - 1]);
const leave = (h, f = rep) => canBack() ? history.back() : f(h);
const TAB = { tree: 'specs', docs: 'learn', map: 'words', quiz: 'me' };
const nav = on => { on = TAB[on] ?? on; return `<nav class="tabs">${[['', 'globe-hemisphere-west', 'World'], ['learn', 'footprints', 'Learn'], ['specs', 'books', 'Specs'], ['words', 'text-aa', 'Words'], ['me', 'user-circle', 'You']].map(([h, i, t]) => `<a href="#${h}" class="${on === h ? 'on' : ''}"${on === h ? ' aria-current="page"' : ''}>${ic(i)}<span>${t}</span></a>`).join('')}</nav>`; };
const page = (html, tab, cls = '') => { if (cls !== 'nt-app') G?.off(); app.className = cls; if (tab !== undefined) app.classList.add('tabbed'); app.innerHTML = html + (tab === undefined ? '' : nav(tab)) + (tab !== undefined && cls === '' ? `<button class="readb" data-readpage aria-label="Read this page aloud">${ic('speaker-high')}<span>Listen</span></button>` : ''); wire(app, ANY); if (cls !== 'nt-app') liven(app); tone(); }; let G = null;
const tone = () => { if (app.classList.contains('nt-app')) { document.body.style.background = document.documentElement.style.background = '#0a171c'; document.querySelectorAll('meta[name=theme-color]').forEach(m => m.content = '#0a171c'); return; } const e = app.firstElementChild, c = e && getComputedStyle(e).backgroundColor, on = e && !e.matches('.hero,.dhero') && c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent', bg = getComputedStyle(document.documentElement).getPropertyValue('--bg'); document.body.style.background = document.documentElement.style.background = on ? c : ''; document.querySelectorAll('meta[name=theme-color]').forEach(m => m.content = on || e?.matches('.hero,.dhero') ? c : bg.trim()); };
const toast = (t, ms = 2600) => { const e = document.createElement('div'); e.className = 'toast'; e.setAttribute('role', 'status'); e.textContent = t; document.body.append(e); setTimeout(() => e.remove(), ms); };
const ringBar = (a, b, c, n) => `<div class="bar3" aria-hidden="true"><i style="width:${a / n * 100}%"></i><i style="width:${b / n * 100}%"></i><i style="width:${c / n * 100}%"></i></div>`;
const totals = () => { const st = CONCEPTS.map(c => S.state(c.id)); return { seen: st.filter(x => x).length, quizzed: st.filter(x => x > 1).length, mastered: st.filter(x => x > 2).length }; };
// The next place: on the chosen route first, then in the order of the town.
const nextStage = () => { const open = k => !(S.db.gates[k] >= .8), i = [...(S.db.route || []), ...STAGES.keys()].find(open); return i ?? 15; };
const views = i => `<div class="views">${VIEWS[i].ex.map(([t, a, x, b, y], k) => `<section class="vw v${k}"><h3>${t}</h3><div><i>${ic(a)}</i><small>${SIDES[i][0]}</small><p>${x}</p></div><div class="af"><i>${ic(b)}</i><small>${SIDES[i][1]}</small><p>${y}</p></div></section>`).join('')}</div>`;


/* ---------- Journey ---------- */
function journey() {
  const t = totals(), cur = nextStage(), day = S.dayNumber(), passed = STAGES.filter((_, i) => S.db.gates[i] >= .8).length, dueN = S.due().length, plan = DAYS[Math.min(2, day - 1)], H = 196;
  const x = i => [26, 74][i % 2], pts = STAGES.map((_, i) => [x(i) * 3.9, i * H + 118]);
  const road = pts.map((p, i) => i ? `C${pts[i - 1][0]} ${pts[i - 1][1] + H * .62} ${p[0]} ${p[1] - H * .62} ${p[0]} ${p[1]}` : `M195 0C195 40 ${p[0]} 40 ${p[0]} ${p[1]}`).join('');
  const s = STAGES[cur], w = S.db.walk[cur] || 0;
  page(`<header class="hero" style="${vars(s)}">${scene(s)}<div class="htop"><b>Autonomous Networks Atlas</b><button class="rb" data-go="find" aria-label="Search">${ic('magnifying-glass')}</button></div></header>
  <section class="lead" style="${vars(s)}"><h1>${passed === 16 ? 'You walked the whole town' : t.seen ? `Next: ${s.place}` : 'One town. Sixteen places. The whole story.'}</h1><p>${t.seen ? s.ask : 'Start where you like. Every idea comes with a short story, everyday examples and a spot in town, so you can find it again.'}</p>
  <button class="big" data-go="walk/${cur}">${ic('footprints')}${w ? 'Continue the walk' : t.seen ? 'Start this place' : 'Start with the first idea'}</button>
  <div class="row"><button data-go="start">${ic('signpost')}Start anywhere</button><button data-go="docs">${ic('books')}The 10 documents</button></div>
  <div class="today"><div><b>Day ${Math.min(day, 3)} of 3</b><span>${day > 3 ? 'Keep it alive with reviews' : `Places ${plan[0] + 1} to ${plan[1] + 1}`}</span></div><div><b>${passed}/16</b><span>places passed</span></div><button data-go="${dueN ? 'review' : 'quiz'}"><b>${dueN}</b><span>to review now</span></button></div></section>
  ${!standalone() ? `<button class="install" data-go="install">${ic('device-mobile')}<span><b>Put it on your iPhone</b>Full screen, works offline</span>${ic('caret-right')}</button>` : ''}
  ${A.signedIn() || !t.seen ? '' : A.card()}
  <div class="town" style="height:${16 * H + 40}px"><svg class="bg" viewBox="0 0 390 ${16 * H + 40}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="tg" x1="0" x2="0" y1="0" y2="1">${STAGES.map((q, i) => `<stop offset="${(i + .5) / 16}" stop-color="${q.sky}"/>`).join('')}</linearGradient></defs><rect width="390" height="100%" fill="url(#tg)"/><path d="${road}" class="r1"/><path d="${road}" class="r2"/></svg>
  ${STAGES.map((q, i) => { const st = S.stageStats(i), g = S.db.gates[i] >= .8, d = DAYS.findIndex(v => v[0] === i); return `${d >= 0 ? `<div class="dayflag" style="top:${i * H + 2}px">Day ${d + 1}</div>` : ''}<a class="stop ${i % 2 ? 'rt' : ''} ${i === cur ? 'cur' : ''}" href="#stage/${i}" style="${vars(q)};top:${i * H + 14}px">${place(q)}<span class="lab"><small>${i + 1}${g ? ic('seal-check') : ''} ${q.place}</small><b>${q.name}</b>${ringBar(st.seen, st.quizzed, st.mastered, st.n)}<em>${st.mastered} of ${st.n} mastered</em></span></a>`; }).join('')}</div>
  <footer class="fine">An unofficial study guide in original words, based on ten TM Forum documents. Not affiliated with TM Forum.</footer>`, 'me');
}

/* ---------- Stage ---------- */
function stage(i) {
  const s = STAGES[i], st = S.stageStats(i), cards = cardsIn(i), w = S.db.walk[i] || 0; if (!s) return rep('');
  page(`<header class="hero" style="${vars(s)}">${scene(s)}<div class="htop"><button class="rb" data-back="" aria-label="Back">${ic('caret-left')}</button><b>Place ${s.n} of 16</b><button class="rb" data-go="find" aria-label="Search">${ic('magnifying-glass')}</button></div></header>
  <section class="lead" style="${vars(s)}"><small>${s.place}</small><h1>${s.name}</h1><p class="ask">${s.ask}</p><p>${s.gist}</p><div class="keyline">${ic('key')}<b>${s.key}</b></div>
  <button class="big" data-go="walk/${i}">${ic('footprints')}${w >= s.c.length ? 'Walk it again' : w ? `Continue at stop ${w + 1}` : 'Walk step by step'}</button>
  <div class="row"><button data-go="gate/${i}">${ic('door-open')}${st.gate ? `Gate: best ${pct(st.gate)}` : 'Take the gate test'}</button><button data-go="fresh/s${i}">${ic('sparkle')}Fresh questions</button></div>
  <p class="mini">${freshCount(cards).toLocaleString('en')} of ${cards.length.toLocaleString('en')} questions here are still new to you.</p></section>
  <section class="sec" style="${vars(s)}"><h2>First, three everyday examples</h2><p class="ask">${VIEWS[i].lead}</p>${views(i)}<h2>The ${s.c.length} stops</h2><p class="mini">Tap any stop to dive in, or start the walk there. Nothing is locked.</p>
  <ol class="stops">${s.c.map((c, k) => `<li><a href="#c/${c.id}" class="st${S.state(c.id)}"><i>${ic(c.i)}</i><span><b>${k + 1}. ${esc(c.t)}</b>${esc(c.X.p)}</span><em>${STATE[S.state(c.id)]}</em></a></li>`).join('')}</ol>
  <h2>The memory story</h2><p class="mini">One little walk that holds the ideas of this place together. Read it again after the stops.</p><p class="story">${s.story}</p>
  <div class="row"><button data-go="recall/${i}">${ic('eye-closed')}Recall this place</button>${i < 15 ? `<button data-go="stage/${i + 1}">Next place${ic('caret-right')}</button>` : ''}</div></section>`, 'learn');
}

/* ---------- Concept ---------- */
const picBox = (c, s) => `<div class="pic"><i>${ic(c.i)}</i><small>Stop ${c.n + 1} at ${s.place}</small>${place(s, 'mini')}<p>${esc(c.m)}</p></div><div class="hook">${ic('key')}<div><small>Say this line out loud</small><b>${esc(c.X.r)}</b></div></div>`;
const block = (i, h, t) => `<div class="blk">${ic(i)}<div><h3>${h}</h3><p>${esc(t)}</p></div></div>`;
const WHERE = ['At home', 'Out in the world', 'In a network'];
const examples = c => `<ol class="exs">${c.X.ex.map((x, i) => `<li class="e${i}"><div class="exv" aria-hidden="true"><i>${ic(x[0])}</i>${ic('arrow-right', 'to')}<i>${ic(x[1])}</i></div><div><small>${WHERE[i]}</small><p>${esc(x[2])}</p></div></li>`).join('')}</ol>`;
const myth = c => `<div class="myth"><small>${ic('ghost')}Many people believe this</small><p class="cl">“${esc(c.f)}”</p><button data-bust>${ic('hammer')}Bust this myth</button><div class="tr" hidden><b>${ic('seal-check')}The truth</b><p>${esc(c.X.t)}</p></div></div>`;
const exact = c => `<div class="exact"><small>${ic('text-aa')}The exact meaning, as you would say it at work</small><p>${esc(c.d)}</p></div>`;
const GAP = ['now', '10 min', '1 hour', '8 hours', '1 day', '2 days', '4 days'];
const ago = t => { const m = Math.round((t - Date.now()) / 6e4); return m <= 0 ? 'now' : m < 60 ? `in ${m} min` : m < 1440 ? `in ${Math.round(m / 60)} h` : `in ${Math.round(m / 1440)} d`; };
const rhythm = id => { const r = S.db.c[id] || { box: 0, r: 0, w: 0, due: 0 }, any = r.r + r.w > 0; return `<div class="rhy"><b>${ic('clock-countdown')}${any ? (r.due <= Date.now() ? 'Time to look again' : `Look again ${ago(r.due)}`) : 'Not tested yet'}</b><div>${GAP.map((g, i) => `<i class="${any && i <= r.box ? 'on' : ''} ${any && i === r.box ? 'here' : ''}" style="--k:${i}"><u></u><span>${g}</span></i>`).join('')}</div><p>Each right answer moves you one step to the right, so you see the idea again just before you would forget it.</p></div>`; };
const deeper = c => `<details class="more"><summary>${ic('question')}<b>Why does it exist?</b></summary><p>${esc(c.y)}</p></details><details class="more"><summary>${ic('stack-plus')}<b>Go deeper</b><span>${c.x.length} facts</span></summary><ul>${c.x.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>${c.h ? `<details class="more"><summary>${ic('clock-counter-clockwise')}<b>Where it comes from</b></summary><p>${esc(c.h)}</p></details>` : ''}`;
function concept(id) {
  const c = BY_ID[id]; if (!c) return rep('words'); const s = STAGES[c.stage]; S.see(id); const P = CONCEPTS[CONCEPTS.indexOf(c) - 1], Nx = CONCEPTS[CONCEPTS.indexOf(c) + 1];
  page(`<article class="concept din" style="${vars(s)}"><header class="ctop"><button class="rb" data-back="stage/${c.stage}" aria-label="Back">${ic('caret-left')}</button><a href="#stage/${c.stage}">${s.n}. ${s.name}</a><button class="rb" data-go="web/${id}" aria-label="Show in the web of words">${ic('graph')}</button></header><div class="cols">${card(id, { S, examples, rhythm })}</div>
  <div class="row">${P ? `<button data-go="c/${P.id}">${ic('caret-left')}${esc(P.t)}</button>` : ''}${Nx ? `<button data-go="c/${Nx.id}">${esc(Nx.t)}${ic('caret-right')}</button>` : ''}</div></article>`, 'learn');
}

/* ---------- Question player ---------- */
let P = null; // the running session
function play(o) { P = { i: 0, ok: 0, log: [], ...o }; if (!P.cards.length) { toast('No questions match yet. Walk a few stops first.'); return rep(o.back || 'quiz'); } mark('play', o.back || 'quiz'); question(); }
function top(done, total, label) { return `<header class="ptop"><button class="rb" data-quit aria-label="Stop">${ic('x')}</button><div class="pbar"><i style="width:${done / total * 100}%"></i></div><span>${label}</span></header>`; }
const cardBody = c => {
  if (c.k === 'order') { const o = shuffle(c.seq.map((_, i) => i)); return `<div class="slots">${c.seq.map((_, i) => `<div data-slot="${i}"><b>${i + 1}</b></div>`).join('')}</div><div class="pool">${o.map(i => `<button data-ord="${i}">${esc(c.seq[i])}</button>`).join('')}</div>`; }
  if (c.k === 'match') return `<div class="mt"><div>${shuffle([0, 1, 2, 3]).map(i => `<button data-l="${i}">${esc(c.pairs[i][0])}</button>`).join('')}</div><div>${shuffle([0, 1, 2, 3]).map(i => `<button data-r="${i}">${esc(c.pairs[i][1])}</button>`).join('')}</div></div>`;
  return `<div class="opts ${c.o.length === 2 && c.o.every(x => x.length < 14) ? 'two' : ''}">${c.o.map((x, i) => `<button data-o="${i}">${esc(x)}</button>`).join('')}</div>`; };
function question() {
  const c = P.cards[P.i], s = STAGES[c.s];
  page(`<div class="play" style="${vars(s)}">${top(P.i, P.cards.length, `${P.i + 1}/${P.cards.length}`)}<div class="q"><small>${P.name}</small><h2>${esc(c.q)}</h2>${c.ctx ? `<blockquote>${esc(c.ctx).replace(/____/g, '<u></u>')}</blockquote>` : ''}${c.k === 'order' ? `<p class="mini">Tap the parts in the right order${c.loop ? '. It is a circle, so you may start anywhere' : ''}.</p>` : c.k === 'match' ? '<p class="mini">Tap an idea, then tap its partner.</p>' : ''}${cardBody(c)}</div><div id="fb" aria-live="polite"></div></div>`);
  bind(c, ok => finish(c, ok));
}
function bind(c, done) {
  if (c.k === 'order') { const got = [], n = c.seq.length; app.querySelectorAll('[data-ord]').forEach(b => b.onclick = () => { if (b.disabled) return; const v = +b.dataset.ord, el = $(`[data-slot="${got.length}"]`); got.push(v); b.disabled = true; el.append(c.seq[v]); el.classList.add('in');
      if (got.length === n) { const ok = got.every((x, k) => c.loop ? x === (got[0] + k) % n : x === k); app.querySelectorAll('[data-slot]').forEach((e, k) => e.classList.add((c.loop ? got[k] === (got[0] + k) % n : got[k] === k) ? 'yes' : 'no')); done(ok); } }); }
  else if (c.k === 'match') { let pick = null, left = 4, miss = 0; app.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { if (b.disabled) return; pick?.classList.remove('sel'); pick = b; b.classList.add('sel'); });
    app.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { if (!pick || b.disabled) return; if (pick.dataset.l === b.dataset.r) { for (const e of [pick, b]) { e.disabled = true; e.classList.remove('sel'); e.classList.add('yes', 'k' + left); } pick = null; if (!--left) done(miss < 1); } else { miss++; b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 450); } }); }
  else app.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { if (b.disabled) return; const ok = +b.dataset.o === c.a; app.querySelectorAll('[data-o]').forEach((e, i) => { e.disabled = true; if (i === c.a) e.classList.add('yes'); else if (e === b) e.classList.add('no'); }); done(ok); });
}
function feedback(c, ok, label, next) {
  const id = c.c || '', L = c.k === 'match' ? c.pairs.map(p => p[2]) : id ? [id] : [];
  $('#fb').innerHTML = `<div class="fb ${ok ? 'good' : 'bad'}"><b>${ic(ok ? 'check-circle' : 'x-circle')}${ok ? ['Right', 'Yes', 'Exactly', 'You have it'][Math.floor(Math.random() * 4)] : 'Not this time'}</b><p>${esc(c.why)}</p>${id ? `<p class="pw"><b>In plain words:</b> ${esc(BY_ID[id].X.p)}</p>` : ''}${!ok && id ? `<div class="hintpic">${ic(BY_ID[id].i)}<span>${esc(BY_ID[id].X.r)}</span></div>` : ''}${c.dia && !ok ? diagram(BY_ID[c.dia].g) : ''}<div class="row">${L[0] && !P?.gate ? `<button data-peek="${L[0]}">Explain more</button>` : ''}<button class="big" id="nx">${label}${ic('caret-right')}</button></div></div>`;
  $('#nx').onclick = next; watch($('#fb')); $('#nx').focus({ preventScroll: true }); const r = $('.fb').getBoundingClientRect(), y = Math.min(r.bottom - innerHeight + 20, r.top - 66); if (y > 0) scrollBy({ top: y, behavior: 'smooth' });
}
function finish(c, ok) {
  S.answer(c, ok); P.log.push([c, ok]); if (ok) P.ok++; if (!ok && P.endless) P.cards.push(...forConcepts(c.c ? [c.c] : [], 1));
  feedback(c, ok, P.i + 1 < P.cards.length ? 'Next' : 'See result', () => { P.i++; if (P.endless && P.i >= P.cards.length - 2) P.cards.push(...P.more()); P.i < P.cards.length ? question() : result(); });
}
function result() {
  const n = P.log.length, ok = P.ok, wrong = P.log.filter(x => !x[1]).map(x => x[0]), q = P; if (!n) return rep(q.back || 'quiz');
  S.db.quizzes.push({ t: Date.now(), name: q.name, scope: q.scope ?? null, n, ok }); if (S.db.quizzes.length > 500) S.db.quizzes.shift(); if (q.gate !== undefined) S.db.gates[q.gate] = Math.max(S.db.gates[q.gate] || 0, ok / n); S.save();
  const pass = ok / n >= .8, ids = [...new Set(wrong.map(c => c.c).filter(Boolean))], s = STAGES[q.gate ?? q.scope ?? nextStage()];
  page(`<div class="done" style="${vars(s)}"><div class="score"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/><circle cx="60" cy="60" r="52" pathLength="100" stroke-dasharray="${ok / n * 100} 100"/></svg><b>${ok}<small>of ${n}</small></b></div>
  <h1>${q.gate !== undefined ? pass ? 'The gate opens' : 'Almost. The gate needs 80%' : pass ? 'Strong work' : 'Good practice'}</h1><p>${q.gate !== undefined && pass ? STAGES[q.gate].gist : ids.length ? 'These ideas want another look. Open one, then try a fresh set.' : 'Nothing to repair. The next review will come when it is about to fade.'}</p>
  ${ids.length ? `<div class="chips">${ids.map(i => `<a href="#c/${i}" style="--h:${STAGES[BY_ID[i].stage].hue}">${ic(BY_ID[i].i)}${esc(BY_ID[i].t)}</a>`).join('')}</div>` : ''}
  <div class="col">${q.gate !== undefined && pass && nextStage() !== q.gate ? `<button class="big" data-go="walk/${nextStage()}">${ic('footprints')}On to ${STAGES[nextStage()].place}</button>` : q.gate !== undefined && !pass ? `<button class="big" data-go="gate/${q.gate}">${ic('arrow-counter-clockwise')}Try with new questions</button>` : ''}${ids.length ? `<button data-fix>${ic('bandaids')}Repair these ${ids.length}</button>` : ''}<button data-go="${q.back || 'quiz'}">Done</button></div></div>`);
  const f = $('[data-fix]'); if (f) f.onclick = () => play({ name: 'Repair', cards: forConcepts(ids, Math.min(12, ids.length * 3)), back: q.back }); P = null;
}

/* ---------- Walk: step by step ---------- */
let W = null;
function walk(i, from) {
  const s = STAGES[i]; if (!s) return rep(''); let k = from >= 0 && from < s.c.length ? from : S.db.walk[i] || 0; if (k >= s.c.length) k = 0; W = { i, k, part: k || from === 0 ? 'see' : 'intro', q: [], asked: new Set() }; mark('walking', 'walk/' + i); walkView();
}
function walkView() {
  const s = STAGES[W.i], n = s.c.length, c = s.c[W.k], head = top(W.k, n, `<button class="cnt" data-jump aria-label="Choose another stop">${Math.min(W.k + 1, n)}/${n}${ic('list')}</button>`), wrap = h => page(`<div class="play walk" style="${vars(s)}">${head}${h}</div>`), btn = (t, f) => { const b = $('#go'); b.innerHTML = t + ic('caret-right'); b.onclick = f; };
  window.scrollTo(0, 0);
  if (W.part === 'intro') { wrap(`<div class="intro">${place(s)}<small>Place ${s.n}</small><h1>${s.place}</h1><h2>${s.ask}</h2>${W.i === 0 ? `<div class="cast">${[['maya', 'Maya', 'has a bakery and needs a good network'], ['sam', 'Sam', 'is the network engineer'], ['robo', 'Robo', 'is the network that learns to run itself']].map(x => `<div>${face(x[0])}<b>${x[1]}</b><span>${x[2]}</span></div>`).join('')}</div>` : ''}<p>Take ten seconds and guess. Even a wrong guess makes the answer stick.</p><p class="ask">${VIEWS[W.i].lead}</p>${views(W.i)}<details class="more"><summary>${ic('book-open-text')}<b>The memory story of this place</b></summary><p class="story">${s.story}</p></details></div><div class="foot"><button class="big" id="go"></button></div>`); return btn('Go inside', () => { W.part = 'see'; walkView(); }); }
  const steps = k => `<div class="wst" aria-label="Part ${k + 1} of 4">${['Story', 'Examples', 'Memory', 'Check'].map((x, i) => `<span class="${i === k ? 'on' : i < k ? 'ok' : ''}">${x}</span>`).join('')}</div>`, foot = `<div class="foot"><button class="big" id="go"></button></div>`;
  if (W.part === 'see') { S.see(c.id); wrap(`<div class="wk">${steps(0)}<div class="ttl"><div class="medal">${ic(c.i)}</div><h1>${esc(c.t)}</h1></div><p class="def">${esc(c.X.p)}</p>${movie(c)}</div>${foot}`); return btn('Show me examples', () => { W.part = 'ex'; walkView(); }); }
  if (W.part === 'ex') { wrap(`<div class="wk">${steps(1)}<h1 class="sm">${esc(c.t)}: three examples</h1>${examples(c)}${diagram(c.g)}${exact(c)}</div>${foot}`); return btn('Make it stick', () => { W.part = 'stick'; walkView(); }); }
  if (W.part === 'stick') { wrap(`<div class="wk">${steps(2)}<h1 class="sm">${esc(c.t)}</h1>${myth(c)}<p class="mini">Now close your eyes and see this scene for five seconds.</p>${picBox(c, s).replace('class="pic"', 'class="pic huge"')}${deeper(c)}</div>${foot}`);
    return btn('Check me', () => { W.lab = {}; const put = (list, l) => list.forEach(q => { W.lab[q.id] = l; W.q.push(q); }), echo = d => W.k >= d && put(forConcepts([s.c[W.k - d].id], 1, { avoid: W.asked }), `Echo from ${d === 1 ? 'one stop' : d + ' stops'} ago`); W.q = []; put(forConcepts([c.id], 1, { easy: 1 }), 'Quick check'); echo(1); echo(3); if ((W.k + 1) % 3 === 0) put(lookBack(W.i, 1, W.asked), 'Echo from an earlier place'); W.part = 'ask'; walkView(); }); }
  if (W.part === 'ask') { const q = W.q[0]; if (!q) return walkNext(); W.asked.add(q.id);
    page(`<div class="play" style="${vars(STAGES[q.s])}">${head}<div class="q"><small>${W.lab[q.id] || 'Once more'}</small><h2>${esc(q.q)}</h2>${q.ctx ? `<blockquote>${esc(q.ctx).replace(/____/g, '<u></u>')}</blockquote>` : ''}${q.k === 'order' ? `<p class="mini">Tap the parts in the right order${q.loop ? '. It is a circle, so you may start anywhere' : ''}.</p>` : ''}${cardBody(q)}</div><div id="fb" aria-live="polite"></div></div>`);
    bind(q, ok => { S.answer(q, ok); W.q.shift(); if (!ok && q.c && !W.again?.has(q.id)) { const more = forConcepts([q.c], 1, { easy: 1, avoid: W.asked }); more.forEach(m => (W.again ||= new Set()).add(m.id)); W.q.push(...more); } feedback(q, ok, 'Next', walkView); }); return; }
  if (W.part === 'end') { S.db.walk[W.i] = n; S.save(); page(`<div class="done" style="${vars(s)}">${place(s)}<h1>You walked ${s.place}</h1><p>${s.gist}</p><div class="keyline">${ic('key')}<b>${s.key}</b></div><p>Now the gate: 12 questions, some from earlier places. 80% opens it.</p><div class="col"><button class="big" data-go="gate/${W.i}">${ic('door-open')}Take the gate test</button><button data-go="recall/${W.i}">${ic('eye-closed')}Recall it from memory first</button><button data-go="stage/${W.i}">Later</button></div></div>`); }
}
function jump() {
  const s = STAGES[W.i], o = document.createElement('dialog'); o.className = 'peek'; o.style = vars(s); o.innerHTML = `<button class="rb" aria-label="Close">${ic('x')}</button><h2>Go to any stop</h2><ol class="stops">${s.c.map((c, k) => `<li><button data-k="${k}" class="st${S.state(c.id)} ${k === W.k ? 'now' : ''}"><i>${ic(c.i)}</i><span><b>${k + 1}. ${esc(c.t)}</b>${esc(c.X.p)}</span></button></li>`).join('')}</ol>`;
  document.body.append(o); o.showModal(); o.onclose = () => o.remove(); o.onclick = v => { const b = v.target.closest('[data-k]'); if (b) { W.k = +b.dataset.k; W.part = 'see'; o.close(); walkView(); } else if (v.target === o || v.target.closest('.rb')) o.close(); };
}
function walkNext() {
  const s = STAGES[W.i];
  W.k++; S.db.walk[W.i] = W.k; S.save(); W.part = W.k >= s.c.length ? 'end' : 'see'; walkView();
}

/* ---------- Map ---------- */
const CW = 620, CH = 560, pos = {}; // each place is a circle of its ideas; places follow the walk in an S
STAGES.forEach((s, i) => { const row = Math.floor(i / 3), k = i % 3, cx = 330 + (row % 2 ? 2 - k : k) * CW, cy = 320 + row * CH, n = s.c.length; s.xy = [cx, cy]; s.c.forEach((c, j) => { const a = j / n * 2 * Math.PI - Math.PI / 2, R = 200; pos[c.id] = [cx + R * Math.cos(a) * 1.12, cy + R * Math.sin(a)]; }); });
const VW = 330 * 2 + 2 * CW, VH = 640 + 5 * CH;
let view = null;
function map(focus) {
  const t = totals(), edges = []; for (const c of CONCEPTS) for (const l of c.links) if (c.id < l) edges.push([c, BY_ID[l]]);
  page(`<div class="mapwrap"><header class="mhead"><h1>Exploration map</h1><div class="seg"><button class="on" data-seg="map">Map</button><button data-seg="table">Scores</button></div></header>
  <div class="tot"><div><b>${t.seen}</b>explored</div><div><b>${t.quizzed}</b>quizzed</div><div><b>${t.mastered}</b>mastered</div><div><b>${T}</b>ideas</div></div>
  <div id="mv"><svg id="big" viewBox="0 0 390 520" role="application" aria-label="Map of all ideas. Drag to move, pinch to zoom."><g id="vp">
  <path class="walkline" d="M${STAGES.map(s => s.xy.join(' ')).join('L')}"/>${edges.map(([a, b]) => { const A = pos[a.id], B = pos[b.id], far = a.stage !== b.stage; return `<path class="ed ${far ? 'far' : ''}" data-e="${a.id} ${b.id}" d="M${A.map(Math.round)}Q${far ? `${Math.round((A[0] + B[0]) / 2 + (B[1] - A[1]) * .12)} ${Math.round((A[1] + B[1]) / 2 - (B[0] - A[0]) * .12)}` : STAGES[a.stage].xy} ${B.map(Math.round)}"/>`; }).join('')}
  ${STAGES.map((s, i) => { const st = S.stageStats(i); return `<g class="hubn" data-st="${i}" style="${vars(s)}"><circle cx="${s.xy[0]}" cy="${s.xy[1]}" r="78"/><circle class="pg" cx="${s.xy[0]}" cy="${s.xy[1]}" r="78" pathLength="100" stroke-dasharray="${st.mastered / st.n * 100} 100" transform="rotate(-90 ${s.xy})"/><svg x="${s.xy[0] - 50}" y="${s.xy[1] - 58}" width="100" height="80" viewBox="0 0 200 160">${place(s).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg><text x="${s.xy[0]}" y="${s.xy[1] + 44}">${s.n}</text></g>`; }).join('')}
  ${CONCEPTS.map(c => { const [x, y] = pos[c.id].map(Math.round), s = STAGES[c.stage], w = c.t.split(' '), L = ['']; for (const q of w) { if ((L.at(-1) + ' ' + q).length > 17 && L.at(-1)) L.push(q); else L[L.length - 1] = (L.at(-1) + ' ' + q).trim(); } return `<g class="nd st${S.state(c.id)}" data-id="${c.id}" style="${vars(s)}"><circle cx="${x}" cy="${y}" r="24"/><use href="#i-${c.i}" x="${x - 14}" y="${y - 14}" width="28" height="28"/><text x="${x}" y="${y + 38}">${L.slice(0, 3).map((q, k) => `<tspan x="${x}" dy="${k ? 12 : 0}">${esc(q)}</tspan>`).join('')}</text></g>`; }).join('')}</g></svg>
  <div class="zoom"><button data-z="1.5" aria-label="Zoom in">${ic('plus')}</button><button data-z=".66" aria-label="Zoom out">${ic('minus')}</button><button data-z="0" aria-label="Show everything">${ic('arrows-out')}</button></div><div id="sheet"></div></div>
  <div class="legend">${STATE.map((x, i) => `<span class="st${i}"><i></i>${x}</span>`).join('')}</div></div>`, 'map', 'fix');
  const svg = $('#big'), vp = $('#vp'), box = () => svg.getBoundingClientRect(); const R = box(); svg.setAttribute('viewBox', `0 0 ${R.width} ${R.height}`);
  const fit = () => { const k = Math.min(R.width / VW, R.height / VH); return { k, x: (R.width - VW * k) / 2, y: (R.height - VH * k) / 2 }; }, at = (x, y, k) => ({ k, x: R.width / 2 - x * k, y: R.height / 2 - y * k });
  const draw = () => { const m = fit().k; view.k = Math.min(3, Math.max(m * .9, view.k)); view.x = Math.min(R.width * .7, Math.max(R.width * .3 - VW * view.k, view.x)); view.y = Math.min(R.height * .7, Math.max(R.height * .3 - VH * view.k, view.y)); vp.setAttribute('transform', `translate(${view.x} ${view.y}) scale(${view.k})`); svg.classList.toggle('lo', view.k < .42); };
  const zoom = (f, cx = R.width / 2, cy = R.height / 2) => { const k = Math.min(3, Math.max(fit().k * .9, view.k * f)); view.x = cx - (cx - view.x) * k / view.k; view.y = cy - (cy - view.y) * k / view.k; view.k = k; draw(); };
  const pickNode = id => { const c = BY_ID[id], s = STAGES[c.stage]; vp.querySelectorAll('.hot').forEach(e => e.classList.remove('hot')); $(`[data-id="${id}"]`).classList.add('hot'); vp.querySelectorAll('.ed').forEach(e => { const [a, b] = e.dataset.e.split(' '); if (a === id || b === id) { e.classList.add('hot'); $(`[data-id="${a === id ? b : a}"]`).classList.add('hot'); } }); svg.classList.add('sel');
    const x = S.db.c[id]; $('#sheet').innerHTML = `<div class="sheet" style="${vars(s)}"><button class="rb" data-close aria-label="Close">${ic('x')}</button><small>${s.n}. ${s.place}</small><h3>${ic(c.i)}${esc(c.t)}</h3><p>${esc(c.d)}</p><p class="mini">${STATE[S.state(id)]}${x && x.r + x.w ? `, ${x.r} right and ${x.w} wrong` : ''}. Linked to ${c.links.size} ideas.</p><div class="row"><button class="big" data-go="c/${id}">Dive in</button><button data-go="fresh/${id}">Quiz me</button></div></div>`; $('[data-close]').onclick = () => { $('#sheet').innerHTML = ''; svg.classList.remove('sel'); vp.querySelectorAll('.hot').forEach(e => e.classList.remove('hot')); }; };
  view = focus && pos[focus] ? at(...pos[focus], 1) : view || (t.seen ? at(...STAGES[nextStage()].xy, Math.min(.72, R.width / 560)) : fit()); draw(); if (focus && pos[focus]) { view = at(pos[focus][0], pos[focus][1] + 90, 1); draw(); pickNode(focus); }
  const pt = new Map(); let moved = 0, last = null; const local = e => [e.clientX - box().left, e.clientY - box().top];
  svg.onpointerdown = e => { pt.set(e.pointerId, local(e)); moved = pt.size > 1 ? 99 : 0; last = null; svg.dataset.t = e.target.closest('[data-id],[data-st]')?.outerHTML.match(/data-(id|st)="([^"]+)"/)?.slice(1).join(' ') || ''; };
  svg.onpointermove = e => { if (!pt.has(e.pointerId)) return; const p = local(e), o = pt.get(e.pointerId); pt.set(e.pointerId, p); if (pt.size === 1) { view.x += p[0] - o[0]; view.y += p[1] - o[1]; moved += Math.abs(p[0] - o[0]) + Math.abs(p[1] - o[1]); if (moved > 6 && !svg.hasPointerCapture(e.pointerId)) svg.setPointerCapture(e.pointerId); draw(); } else { const [a, b] = [...pt.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (last) { view.x += m[0] - last.m[0]; view.y += m[1] - last.m[1]; zoom(d / last.d, ...m); } last = { d, m }; } };
  svg.onpointerup = svg.onpointercancel = e => { pt.delete(e.pointerId); last = null; if (e.type === 'pointerup' && moved < 8 && !pt.size && svg.dataset.t) { const [k, v] = svg.dataset.t.split(' '); if (k === 'id') pickNode(v); else if (view.k < .42) { view = at(...STAGES[+v].xy, Math.min(.72, R.width / 560)); draw(); } else go('stage/' + v); } };
  svg.onwheel = e => { e.preventDefault(); zoom(e.deltaY < 0 ? 1.12 : .89, ...local(e)); };
  app.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { if (+b.dataset.z) zoom(+b.dataset.z); else { view = fit(); draw(); } });
  app.querySelectorAll('[data-seg]').forEach(b => b.onclick = () => b.dataset.seg === 'map' ? map() : scores());
}
function scores() {
  const t = totals(), qs = S.db.quizzes, n = qs.reduce((a, q) => a + q.n, 0), ok = qs.reduce((a, q) => a + q.ok, 0);
  page(`<div class="pg"><header class="mhead"><h1>Scores by place</h1><div class="seg"><button data-seg="map">Map</button><button class="on" data-seg="table">Scores</button></div></header><div class="tot"><div><b>${pct(t.seen / T)}</b>explored</div><div><b>${pct(t.mastered / T)}</b>mastered</div><div><b>${qs.length}</b>quizzes</div><div><b>${n ? pct(ok / n) : '–'}</b>average</div></div>
  <div class="scores">${STAGES.map((s, i) => { const x = S.stageStats(i); return `<a href="#stage/${i}" style="${vars(s)}">${place(s, 'mini')}<div><b>${s.n}. ${s.name}</b>${ringBar(x.seen, x.quizzed, x.mastered, x.n)}<span>${x.seen}/${x.n} explored, ${x.mastered} mastered</span><span>${x.answered ? `${pct(x.acc)} right over ${x.answered} answers` : 'No answers yet'}${x.quizzes ? `, ${x.quizzes} quiz${x.quizzes > 1 ? 'zes' : ''}, best ${pct(x.best)}` : ''}</span></div><em>${x.gate >= .8 ? ic('seal-check') : x.gate ? pct(x.gate) : ''}</em></a>`; }).join('')}</div></div>`, 'map');
  app.querySelectorAll('[data-seg]').forEach(b => b.onclick = () => b.dataset.seg === 'map' ? map() : scores());
}

/* ---------- Quiz centre ---------- */
const KINDS = { all: ['Everything', () => true], pic: ['Pictures', c => /:(pic|tpic|p\d|loc)/.test(c.id)], dia: ['Diagrams', c => !!c.dia], sc: ['Scenarios', c => /^(sc|gr|pr)/.test(c.id) || /:(ex|tex|ana|tana)$/.test(c.id)], tf: ['True or false', c => c.k === 'tf'], act: ['Order and match', c => c.k === 'order' || c.k === 'match'] };
let Q = { st: new Set(), kind: 'all', n: 20 };
function quiz() {
  const d = S.due().length, w = S.weak().length, seen = totals().seen, B = bank().length, used = Object.keys(S.db.q).length, m = CONCEPTS.filter(c => S.state(c.id) === 3).length;
  page(`<div class="pg"><h1>Practice</h1><p class="mini">${used.toLocaleString('en')} of ${B.toLocaleString('en')} questions answered at least once. New ones always come first.</p>
  <div class="cards"><button data-go="review" class="q1">${ic('clock-countdown')}<b>Review now</b><span>${d} due, ${w} weak</span></button><button data-go="flash" class="q5">${ic('cards')}<b>Flash cards</b><span>Ten cards, three minutes</span></button><button data-go="recall" class="q6">${ic('brain')}<b>From memory</b><span>Walk the town with closed eyes</span></button><button data-go="exam" class="q2">${ic('exam')}<b>Mixed exam</b><span>30 questions, all you explored</span></button><button data-go="fresh/m" class="q3">${ic('sparkle')}<b>Fresh set</b><span>${m} mastered ideas, new questions</span></button><button data-go="endless" class="q4">${ic('infinity')}<b>Endless</b><span>Stop when you like</span></button></div>
  <h2>Build your own</h2><div class="lab2">Places <button data-all>${Q.st.size === 16 ? 'Clear' : 'Select all'}</button></div><div class="pick">${STAGES.map((s, i) => `<button data-st="${i}" class="${Q.st.has(i) ? 'on' : ''}" aria-pressed="${Q.st.has(i)}" style="${vars(s)}" aria-label="${s.name}">${place(s, 'mini')}<span>${s.n}</span></button>`).join('')}</div><p class="mini" id="pk">${Q.st.size ? [...Q.st].sort((a, b) => a - b).map(i => STAGES[i].name).join(', ') : 'Choose one or more places.'}</p>
  <div class="lab2">Type</div><div class="chips sel">${Object.entries(KINDS).map(([k, v]) => `<button data-k="${k}" class="${Q.kind === k ? 'on' : ''}" aria-pressed="${Q.kind === k}">${v[0]}</button>`).join('')}</div><div class="lab2">How many</div><div class="chips sel">${[10, 20, 40, 60].map(n => `<button data-n="${n}" class="${Q.n === n ? 'on' : ''}" aria-pressed="${Q.n === n}">${n}</button>`).join('')}</div><button class="big" id="startq" ${Q.st.size ? '' : 'disabled'}>${ic('play')}Start</button>
  ${S.db.quizzes.length ? `<h2>Your last quizzes</h2><div class="hist">${S.db.quizzes.slice(-12).reverse().map(q => `<div><span>${esc(q.name)}<small>${new Date(q.t).toLocaleString('en', { weekday: 'short', hour: '2-digit', minute: '2-digit' })}</small></span><i><u style="width:${q.ok / q.n * 100}%"></u></i><b>${q.ok}/${q.n}</b></div>`).join('')}</div>` : ''}</div>`, 'quiz');
  const re = () => { const y = scrollY; quiz(); scrollTo(0, y); };
  app.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { const i = +b.dataset.st; Q.st.has(i) ? Q.st.delete(i) : Q.st.add(i); re(); }); $('[data-all]').onclick = () => { Q.st = new Set(Q.st.size === 16 ? [] : STAGES.keys()); re(); };
  app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { Q.kind = b.dataset.k; re(); }); app.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { Q.n = +b.dataset.n; re(); });
  $('#startq').onclick = () => { const st = [...Q.st]; play({ name: st.length === 1 ? STAGES[st[0]].name : `${KINDS[Q.kind][0]}, ${st.length} places`, scope: st.length === 1 ? st[0] : undefined, cards: choose(st.flatMap(cardsIn).filter(KINDS[Q.kind][1]), Q.n), back: 'quiz' }); };
}
const known = () => { const ids = CONCEPTS.filter(c => S.state(c.id) > 0).map(c => c.id); return ids.length >= 5 ? ids : STAGES[0].c.map(c => c.id); };
function freshSet(what) {
  if (what === 'm') { const ids = CONCEPTS.filter(c => S.state(c.id) === 3).map(c => c.id); if (!ids.length) { toast('Master an idea first. Mastered means right again after an hour or more.', 4200); return rep('quiz'); } return play({ name: 'Fresh set', cards: forConcepts(ids, 15), back: 'quiz' }); }
  if (/^s\d+$/.test(what)) { const i = +what.slice(1); return play({ name: STAGES[i].name, scope: i, cards: choose(cardsIn(i), 15), back: 'stage/' + i }); }
  const dc = what[0] === 'd' && D.byId[what.slice(1)]; if (dc) return play({ name: dc.id + ', ' + dc.role, cards: forConcepts(CONCEPTS.filter(c => c.s === dc.id).map(c => c.id), 15), back: 'doc/' + dc.id });
  const c = BY_ID[what]; if (!c) return rep('quiz'); play({ name: c.t, cards: forConcepts([what], 8), back: 'c/' + what });
}

/* ---------- Recall: walk the town from memory ---------- */
function recall(arg) {
  if (arg === undefined) return page(`<div class="pg"><button class="rb" data-back="quiz" aria-label="Back">${ic('caret-left')}</button><h1 style="margin-top:12px">From memory</h1><p>Close the book. Walk the town in your head and name what stands at each stop. This is the strongest exercise in the whole app.</p><button class="big" data-go="flash">${ic('cards')}Flash cards: 3 minutes</button><p class="mini">Ten ideas you are about to forget. A missed card comes back two cards later.</p><button class="wide" data-go="recall/all">${ic('footprints')}Whole town, top to bottom</button><button class="wide" data-go="recall/gist">${ic('list-numbers')}Only the 16 big ideas</button><h2>One place</h2><div class="scores">${STAGES.map((s, i) => { const x = S.stageStats(i); return `<a href="#recall/${i}" style="${vars(s)}">${place(s, 'mini')}<div><b>${s.place}</b><span>${s.name}</span></div><em>${x.mastered}/${x.n}</em></a>`; }).join('')}</div></div>`, 'quiz');
  const items = arg === 'gist' ? STAGES.map(s => ({ s })) : (arg === 'all' ? CONCEPTS : STAGES[+arg]?.c || []).map(c => ({ c, s: STAGES[c.stage] })); if (!items.length) return rep('recall'); let i = 0, ok = 0; const miss = [], back = /^\d+$/.test(arg) ? 'stage/' + arg : 'recall';
  const show = open => { if (i >= items.length) { S.db.quizzes.push({ t: Date.now(), name: `Recall: ${arg === 'all' ? 'whole town' : arg === 'gist' ? '16 big ideas' : STAGES[+arg].place}`, scope: /^\d+$/.test(arg) ? +arg : null, n: items.length, ok }); S.save(); return page(`<div class="done" style="${vars(items.at(-1).s)}">${place(items.at(-1).s)}<h1>${ok} of ${items.length} from memory</h1><p>${miss.length ? 'These were missing. Look at each picture once more, then walk again.' : 'Every stop was there. Try it again tomorrow.'}</p><div class="chips">${miss.map(c => `<a href="#c/${c.id}" style="--h:${STAGES[c.stage].hue}">${ic(c.i)}${esc(c.t)}</a>`).join('')}</div><div class="col"><button class="big" data-go="recall/${arg}">Walk again</button><button data-go="${back}">Done</button></div></div>`); }
    const { c, s } = items[i], clue = c ? `<div class="blank">${open ? ic(c.i) : `<b>${c.n + 1}</b>`}</div><small>Stop ${c.n + 1} of ${s.c.length}</small><h1>${s.place}</h1>` : `<small>Place ${s.n} of 16</small><h1>${s.place}</h1>`;
    page(`<div class="play rec" style="${vars(s)}">${top(i, items.length, `${i + 1}/${items.length}`)}<div class="rc">${place(s)}${clue}${open ? (c ? `<h2>${esc(c.t)}</h2><p class="def">${esc(c.X.p)}</p><p>${esc(c.m)}</p><p><b>${esc(c.X.r)}</b></p>` : `<h2>${s.name}</h2><p class="def">${s.gist}</p><div class="keyline">${ic('key')}<b>${s.key}</b></div>`) : `<p>${c ? 'What stands here, and what does it mean? Say it out loud, as if to a friend.' : 'What is this place about? Explain it in one breath.'}</p>`}${!open && c ? `<details class="more"><summary>${ic('lightbulb')}<b>Give me the picture</b></summary><p>${esc(c.m)}</p></details>` : ''}</div>
    <div class="foot">${open ? `<button data-k="0">${ic('x')}Not yet</button><button class="big" data-k="1">${ic('check')}I knew it</button>` : `<button class="big" data-open>Show me</button>`}</div></div>`); scrollTo(0, 0);
    if (!open) $('[data-open]').onclick = () => show(true); else app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const good = b.dataset.k === '1'; if (good) ok++; else if (c) miss.push(c); if (c) { S.see(c.id); S.grade(c.id, good); S.save(); } i++; show(false); }); };
  mark('recalling', back); show(false);
}

/* ---------- Flash cards: due ideas first; a missed card returns two cards later ---------- */
function flash() {
  const seen = CONCEPTS.filter(c => S.state(c.id) > 0), ids = [...new Set([...S.due(), ...S.weak(), ...shuffle(seen).sort((a, b) => (S.db.c[a.id].box || 0) - (S.db.c[b.id].box || 0))])].slice(0, 10); if (!ids.length) { toast('Walk a few stops first. Then your cards are ready.'); return rep('recall'); }
  const q = ids.map((c, i) => ({ c, side: i % 2, again: 0 })), total = q.length; let done = 0, ok = 0; const miss = new Set();
  const show = open => { if (!q.length) { S.db.quizzes.push({ t: Date.now(), name: 'Flash cards', scope: null, n: total, ok }); S.save(); const s = STAGES[ids[0].stage]; return page(`<div class="done" style="${vars(s)}">${place(s)}<h1>${ok} of ${total} at the first try</h1><p>${miss.size ? 'You brought the others back too. They return in a few minutes.' : 'All of them. They will come back later, just before you forget them.'}</p><div class="chips">${[...miss].map(c => `<a href="#c/${c.id}" style="--h:${STAGES[c.stage].hue}">${ic(c.i)}${esc(c.t)}</a>`).join('')}</div><div class="col"><button class="big" data-go="flash">Ten more</button><button data-go="recall">Done</button></div></div>`); }
    const x = q[0], c = x.c, s = STAGES[c.stage];
    page(`<div class="play rec" style="${vars(s)}">${top(done, total, `${done + 1}/${total}`)}<div class="flc ${open ? 'op' : ''}"><small>${x.again ? 'Back again' : x.side ? 'What is this called?' : 'What does this mean?'}</small>${x.side && !open ? `<h2>${esc(mask(c.X.p, c)).replace(/____/g, '…')}</h2>` : `<div class="medal">${ic(c.i)}</div><h1>${esc(c.t)}</h1>`}${open ? `<p class="def">${esc(c.X.p)}</p><p>${esc(c.X.ex[0][2])}</p><div class="hook">${ic('key')}<div><small>Your line</small><b>${esc(c.X.r)}</b></div></div>` : '<p class="mini">Say the answer out loud first. Then turn the card.</p>'}</div>
    <div class="foot">${open ? `<button data-k="0">${ic('x')}Not yet</button><button class="big" data-k="1">${ic('check')}I knew it</button>` : '<button class="big" data-open>Turn the card</button>'}</div></div>`); scrollTo(0, 0);
    if (!open) $('[data-open]').onclick = () => show(true); else app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const good = b.dataset.k === '1'; q.shift(); if (!x.again) { S.grade(c.id, good); S.save(); } if (good) { done++; if (!x.again) ok++; } else { miss.add(c); q.splice(2, 0, { c, side: 1 - x.side, again: 1 }); } show(false); }); };
  mark('flashing', 'recall'); show(false);
}

/* ---------- Progress, search, install ---------- */
function me() {
  const t = totals(), qs = S.db.quizzes, n = qs.reduce((a, q) => a + q.n, 0), ok = qs.reduce((a, q) => a + q.ok, 0), ans = Object.values(S.db.days).reduce((a, b) => a + b, 0), days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; return [d.toLocaleDateString('en', { weekday: 'narrow' }), S.db.days[k] || 0]; }), mx = Math.max(10, ...days.map(d => d[1]));
  page(`<div class="pg"><h1>You</h1>${A.card()}<div class="cards"><button data-go="quiz" class="q1">${ic('target')}<b>Practice</b><span>${S.due().length} to review now</span></button><button data-go="flash" class="q5">${ic('cards')}<b>Flash cards</b><span>Ten cards, three minutes</span></button><button data-go="map" class="q3">${ic('graph')}<b>Progress map</b><span>All ideas and scores</span></button><button data-go="town" class="q6">${ic('map-pin')}<b>Memory town</b><span>For people who like stories</span></button></div><div class="tot"><div><b>${pct(t.seen / T)}</b>explored</div><div><b>${pct(t.mastered / T)}</b>mastered</div><div><b>${ans.toLocaleString('en')}</b>answers</div><div><b>${n ? pct(ok / n) : '–'}</b>quiz average</div></div>
  <h2>Answers this week</h2><div class="week">${days.map(d => `<div><small>${d[1] || ''}</small><i style="height:${d[1] / mx * 90}px"></i><span>${d[0]}</span></div>`).join('')}</div>
  <h2>The three-day plan</h2><div class="plan">${DAYS.map((d, i) => { const k = STAGES.slice(d[0], d[1] + 1), c = k.reduce((a, s) => a + s.c.length, 0), done = k.filter((_, j) => S.db.gates[d[0] + j] >= .8).length; return `<div><b>Day ${i + 1}</b><span>Places ${d[0] + 1} to ${d[1] + 1}, ${c} ideas</span><em>${done}/${k.length} passed</em></div>`; }).join('')}</div>
  <p class="mini">On a walk, each idea is asked at once, again one stop later and again three stops later. Then come the gate and the reviews, after 10 minutes, 1 hour, 8 hours, 1 day, 2 days and 4 days. Before you sleep, recall the whole town so far.</p>
  <h2>How to remember it all</h2><div class="tips">${[['map-pin', 'Places', 'Every idea stands at a spot. Walk there in your head to find it.'], ['film-strip', 'Short stories', 'Maya has a bakery, Sam is the engineer and Robo is the network. Watch them, then retell the story.'], ['image', 'Strange pictures', 'Odd scenes stay. Make them louder and sillier.'], ['question', 'Guess first', 'Trying before you know prepares your mind.'], ['clock-countdown', 'Come back later', 'Review just before you forget. The app picks the moment.'], ['shuffle', 'Mix', 'Old and new questions together teach you to tell ideas apart.'], ['cards', 'Flash cards', 'Three minutes while you wait for the bus.'], ['chats', 'Teach it', 'Explain each place out loud to a friend, or to a wall.']].map(x => `<div>${ic(x[0])}<b>${x[1]}</b><span>${x[2]}</span></div>`).join('')}</div>
  <h2>Look</h2><div class="chips sel">${['auto', 'light', 'dark'].map(k => `<button data-th="${k}" class="${S.db.theme === k ? 'on' : ''}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}</div>
  <h2>Offline</h2><p class="offl" id="offl" role="status">Checking…</p><h2>Your data</h2><p class="mini">${A.signedIn() ? 'Progress is stored on this device and in your account.' : 'Progress is stored only on this device. Save a backup before you change phones or clear Safari data.'}</p><div class="row"><button id="exp">${ic('download-simple')}Save backup</button><label class="btn">${ic('upload-simple')}Load backup<input type="file" id="imp" accept=".json,application/json" hidden></label></div><button class="wide" data-go="install">${ic('device-mobile')}Install on iPhone</button><button class="wide danger" id="rst">${ic('trash')}Start over</button>
  <p class="fine">Unofficial study guide in original words, based on IG1218, IG1230, IG1251, IG1252, IG1253, IG1253A, IG1253D, IG1260, TR290B and TR292. Not affiliated with TM Forum. Stories, characters, memory pictures and everyday examples are inventions to help you remember. Page numbers are the closest match.</p></div>`, 'me');
  offline().then(ok => { const e = $('#offl'); if (e) e.innerHTML = ok ? `${ic('check-circle')}Ready. The whole atlas is saved on this device.` : `${ic('cloud-arrow-down')}Not saved yet. Stay online and open the app once more.`; });
  app.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { S.db.theme = b.dataset.th; S.save(); theme(); me(); });
  $('#exp').onclick = async () => { const f = new File([JSON.stringify(S.db)], 'atlas-backup.json', { type: 'application/json' }); if (isIOS && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); } catch { /* closed by the user */ } return; } const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
  $('#imp').onchange = async e => { try { const o = JSON.parse(await e.target.files[0].text()); if (!S.isBackup(o)) throw 0; if (confirm(A.signedIn() ? 'Replace the progress on this device and in your account with the backup?' : 'Replace the progress on this device with the backup?')) { S.replace(o); theme(); me(); toast('Backup loaded'); } } catch { toast('This file is not an Atlas backup.'); } };
  $('#rst').onclick = () => { if (confirm(A.signedIn() ? 'Delete all progress, on this device and in your account? This cannot be undone.' : 'Delete all progress on this device? This cannot be undone.')) { S.reset(); view = null; go(''); toast('Fresh start'); } };
}
const offline = async () => { try { const reg = await navigator.serviceWorker?.getRegistration(), k = (await caches.keys()).filter(x => x.startsWith('an-atlas-')); if (!reg?.active || !k.length) return false; const c = await caches.open(k.at(-1)); return (await Promise.all(['./', 'dist/app.js', 'dist/world.js', 'style.css', 'fonts/figtree.woff2'].map(f => c.match(f, { ignoreSearch: true })))).every(Boolean); } catch { return false; } };
function find() {
  page(`<div class="pg find"><header class="fh"><button class="rb" data-back="" aria-label="Back">${ic('caret-left')}</button><input id="fq" type="search" placeholder="Search ideas and documents" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Search"></header><div id="fr"></div></div>`, 'words');
  const list = q => { q = q.toLowerCase().trim(); const sc = c => !q ? 1 : c.t.toLowerCase().startsWith(q) ? 5 : c.t.toLowerCase().includes(q) ? 4 : (c.d + c.X.p).toLowerCase().includes(q) ? 2 : (c.x.join(' ') + c.s).toLowerCase().includes(q) ? 1 : 0; const r = CONCEPTS.map(c => [sc(c), c]).filter(x => x[0]).sort((a, b) => b[0] - a[0] || (q ? 0 : a[1].t.localeCompare(b[1].t))); $('#fr').innerHTML = r.length ? `<ol class="stops">${r.map(([, c]) => `<li><a href="#c/${c.id}" style="${vars(STAGES[c.stage])}"><i>${ic(c.i)}</i><span><b>${esc(c.t)}</b>${esc(c.X.p)}</span></a></li>`).join('')}</ol>` : '<p>No idea found. Try a shorter word.</p>'; if (q) $('#fr').insertAdjacentHTML('beforeend', D.search(q)); };
  $('#fq').oninput = e => list(e.target.value); list(''); $('#fq').focus();
}
function install() {
  const step = (i, a, b) => `<li>${ic(i)}<div><b>${a}</b><span>${b}</span></div></li>`;
  page(`<div class="pg inst"><button class="rb" data-back="" aria-label="Back">${ic('caret-left')}</button><img src="icons/icon-192.png" width="96" height="96" alt="Atlas app icon"><h1>${standalone() ? 'Already installed' : isIOS ? 'Put Atlas on your iPhone' : 'Put Atlas on your phone or computer'}</h1><p>${standalone() ? 'You are using the installed app. It works offline.' : 'It then opens full screen from its own icon and works without internet.'}</p>${standalone() ? '' : `<ol>${step('compass', isIOS ? 'Open this page in Safari' : 'On an iPhone: open this page in Safari', isIOS ? 'You are on an iPhone or iPad now.' : esc(location.origin + location.pathname))}${step('export', 'Tap the Share button', 'The square with an arrow. If you do not see it, tap the three dots first.')}${step('plus-square', 'Choose “Add to Home Screen”', 'Scroll down in the list if needed.')}${step('check', 'Tap Add', 'Leave “Open as Web App” switched on if it is shown.')}</ol>${isIOS ? '' : '<h2>On a computer</h2><p>Chrome or Edge: click the install symbol in the address bar. Safari on a Mac: open the File menu and choose “Add to Dock”.</p><h2>On an Android phone</h2><p>Open the Chrome menu and choose “Add to Home screen” or “Install app”.</p>'}<p class="mini"><b>Install first, then learn.</b> The installed app keeps its own progress, separate from Safari. ${A.on ? 'Sign in on both and they stay the same.' : 'If you already started here, save a backup under Progress and load it in the app.'}</p>`}</div>`, '');
}

/* ---------- Documents and starting points (own files) ---------- */
const kit = { page, S, STAGES, CONCEPTS, BY_ID, VIEWS, vars, STATE, rep, go, $, app, place, nextStage, myth, forConcepts, freshCount, cardsOf, shuffle };
const D = docPages(kit), { docs, doc, chapter, srcLink } = D, start = startPage(kit), ANY = { ...BY_ID, ...D.movies };

// New progress came from the account: redraw the overview pages, never disturb a lesson or a question.
const refresh = () => { theme(); if (['me', 'quiz', 'docs', 'learn'].includes(location.hash.slice(1)) && !document.querySelector('dialog')) { const y = scrollY; route(); scrollTo(0, y); } };
const A = accounts({ page, S, app, $, toast, refresh });

/* ---------- Router ---------- */
const sh = sheets({ S, examples, rhythm }, () => ANY, id => S.see(id), () => G?.inset());
G = guide({ page, S, $, app, rep, go, mark, sheet: () => sh, play, forConcepts, totals, toast });
const darkMode = matchMedia('(prefers-color-scheme: dark)'), theme = () => { const t = S.db.theme || 'auto'; document.documentElement.dataset.theme = t === 'auto' ? darkMode.matches ? 'dark' : 'light' : t; }; darkMode.addEventListener?.('change', () => { theme(); tone(); });
function route() {
  const h = decodeURIComponent(location.hash.slice(1)), [a, b, c] = h.split('/'); P = W = null; sh.drop(); document.querySelectorAll('dialog').forEach(d => d.close());
  if (history.state?.n === undefined) { if (begun) here++; history.replaceState({ n: here }, ''); trail.length = spots.length = here; } else here = history.state.n; begun = true; trail[here] = h; const y = spots[here] || 0;
  if (SESSION.has(a)) { const to = history.state.back; return a === 'walking' && to ? go2(to) : leave(to ?? ''); }
  const R = { '': G.home, learn: () => G.learn(b), tree: () => G.tree(b, c), x: () => G.chapter(b, c), fly: G.fly, specs: () => G.specs(b), rosetta: G.rosetta, words: () => G.words(b), web: () => G.web(b), now: G.now, town: journey, stage: () => stage(+b), c: () => concept(b), walk: () => walk(+b, c === undefined ? undefined : +c), start, docs, doc: () => c === undefined ? doc(b) : chapter(b, +c), map: () => map(b), quiz, recall: () => recall(b), me, account: A.account, find, install, flash, fresh: () => freshSet(b),
    gate: () => STAGES[+b] ? play({ name: `Gate: ${STAGES[+b].place}`, gate: +b, scope: +b, cards: gateSet(+b), back: 'stage/' + b }) : rep(''), review: () => play({ name: 'Review', cards: review(20), back: 'quiz' }), exam: () => play({ name: 'Mixed exam', cards: forConcepts(known(), 30), back: 'quiz' }), endless: () => { const more = () => forConcepts(shuffle(known()).slice(0, 30), 10); play({ name: 'Endless', endless: 1, more, cards: more(), back: 'quiz' }); } };
  (R[a] || G.home)(); scrollTo(0, y); bar(); sh.sync();
}
const go2 = h => { mark(h); route(); };
const bar = () => $('.htop')?.classList.toggle('solid', scrollY > 170);
addEventListener('scroll', () => { spots[here] = scrollY; bar(); }, { passive: true });
addEventListener('hashchange', () => { route(); if (S.saveFailed) toast('Storage is full or blocked. Progress is not being saved.', 5000); });
document.addEventListener('click', e => {
  if (e.target.closest('[data-readpage]')) { if (talking()) hush(); else readPage(app, document.body); return; }
  const bu = e.target.closest('[data-bust]'); if (bu) { const m = bu.parentElement; m.classList.add('busted'); bu.hidden = true; m.querySelector('.tr').hidden = false; return; }
  if (e.target.closest('[data-w]')) return; const same = e.target.closest('a[href^="#"]'); if (same && same.getAttribute('href') === (location.hash || '#')) { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); return; }
  if (e.target.closest('[data-jump]')) return jump();
  const t = e.target.closest('[data-go],[data-back],[data-quit],[data-peek]'); if (!t || t.disabled) return; const d = t.dataset;
  if (d.go !== undefined && '#' + d.go === location.hash && sh.on) sh.close(); else if (d.go !== undefined) (SESSION.has(trail[here]) ? rep : go)(d.go); else if (d.back !== undefined) leave(d.back, go);
  else if (d.quit !== undefined) { if (P?.log.length) result(); else leave(W ? 'stage/' + W.i : history.state?.back || 'quiz'); }
  else { const c = BY_ID[d.peek], s = STAGES[c.stage], o = document.createElement('dialog'); o.className = 'peek'; o.style = vars(s); o.innerHTML = `<button class="rb" aria-label="Close">${ic('x')}</button><h2>${esc(c.t)}</h2><p class="def">${esc(c.X.p)}</p>${movie(c)}${examples(c)}${diagram(c.g)}${exact(c)}${picBox(c, s)}${deeper(c)}`; document.body.append(o); o.showModal(); wire(o, ANY); o.onclose = () => o.remove(); o.onclick = v => { if (v.target === o || v.target.closest('.rb')) o.close(); }; }
});
theme(); route();
if ('serviceWorker' in navigator && location.protocol !== 'file:') { const had = !!navigator.serviceWorker.controller; navigator.serviceWorker.register('sw.js').catch(() => {}); let once = false; navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !once && window === top) { once = true; if (!P && !W) location.reload(); else toast('A new version is ready. It loads next time you open the app.'); } }); }
navigator.storage?.persist?.();
