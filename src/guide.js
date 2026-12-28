// The night pages: one 3D world behind a small panel. World, chapters, flight, documents, word web. And the pages Learn, Words, Now and Rosetta.
import { CHAPTERS, FLY } from './content/journey.js'; import { SPECS, SPEC, BODIES, GROUPS, ROSETTA } from './content/specs.js'; import { WORDS } from './content/words.js'; import * as N from './content/now.js';
import { STAGES, CONCEPTS, BY_ID } from './content/index.js'; import { esc, ic } from './diagram.js'; import { link, thing } from './words.js'; import { chips, specRow } from './sheet.js';
const CI = Object.fromEntries(CHAPTERS.map((c, i) => [c.id, i])), SETS = { all: 'All', own: 'TM Forum', mgmt: 'Management', net: 'Internet, ITU-T', open: 'Open source' };

export function guide(kit) {
  const { page, S, $, app, rep, go, mark, sheet, play, forConcepts, totals, toast } = kit; let world = null, loading = null, dead = false, on = false, want = null, timer = 0;
  /* ---------- The world ---------- */
  const box = document.createElement('div'); box.id = 'world'; box.innerHTML = '<canvas aria-hidden="true"></canvas><div id="tags"></div>'; document.body.prepend(box);
  const load = () => loading ||= import(new URL('world.js' + new URL(import.meta.url).search, import.meta.url).href).then(m => { world = m.createWorld(box.querySelector('canvas'), box.querySelector('#tags'), { onPick: k => sheet().open(k), data: { SPECS, BODIES, CONCEPTS, STAGES } }); if (location.hostname === 'localhost') window.W3 = world; }).catch(e => { console.warn('3D is not available', e); dead = true; document.body.classList.add('flat'); });
  const inset = () => { if (!world || !on) return; const t = $('.nt-top')?.getBoundingClientRect(), p = $('.nt-panel')?.getBoundingClientRect(), wide = innerWidth >= 900; world.inset((t?.bottom || 0) + 4, 8, wide ? 70 : Math.max(0, innerHeight - (p?.top ?? innerHeight)) + 4, wide ? (p?.right || 0) + 10 : 8); };
  const show = b => { want = b; if (dead) return; if (!world) { load().then(() => { if (want && on) show(want); }); return; } world.resize(); inset(); world.go(b); world.run(true); };
  new ResizeObserver(inset).observe(app); const ro = new ResizeObserver(inset);
  const night = (html, tab) => { on = true; page(`<div class="nt">${html}</div>`, tab, 'nt-app'); document.body.classList.add('night'); load(); const p = $('.nt-panel'); ro.disconnect(); if (p) ro.observe(p); };
  const off = () => { clearInterval(timer); if (!on) return; on = false; want = null; document.body.classList.remove('night'); world?.run(false); };
  const done = c => !!S.db.read?.['x/' + c.id], nextCh = () => CHAPTERS.find(c => !done(c)) || CHAPTERS[0], any = () => CHAPTERS.some(done) || !!S.db.at;

  /* ---------- World: the first screen ---------- */
  function home() {
    const n = nextCh(), at = S.db.at?.split('/'), cur = at && CHAPTERS[CI[at[0]]] && !done(CHAPTERS[CI[at[0]]]) ? CHAPTERS[CI[at[0]]] : n, step = at && cur.id === at[0] ? +at[1] : 0;
    night(`<header class="nt-top home"><div><h1>Autonomous Networks</h1><p>Networks that run themselves. Tap anything you see.</p></div><button class="rb" data-go="find" aria-label="Search">${ic('magnifying-glass')}</button></header>
    <section class="nt-panel home"><button class="big" data-go="x/${cur.id}/${step}">${ic('play')}${any() ? `Continue: ${cur.t}` : 'Start from the beginning'}</button><button class="big ghost" data-go="fly">${ic('rocket-launch')}Everything in 2 minutes</button>
    <div class="rail" aria-label="Jump to">${CHAPTERS.map(c => `<button data-go="x/${c.id}" style="--c:${c.c}">${ic(c.i)}<span>${c.t}</span></button>`).join('')}</div></section>`, '');
    show({ s: 'net', show: 'ground users radio transport core domes loops wish', tags: 'wish dRan dTrans dCore users', flow: 'up down wishes', r: 5.7, h: 4.6, at: [0, 1.7, 0], az: .5, el: .4 });
  }

  /* ---------- A chapter, step by step ---------- */
  const panel = (c, b, j, n) => `<div class="stepin" style="--c:${c.c}"><small>${c.t}</small><h2>${b.t}</h2><p>${link(b.b)}</p><div class="more3">${b.f ? `<button class="real" data-w="${b.f}">${ic('file-code')}<span>See the real message</span></button>` : ''}${b.to ? `<button class="real" data-go="${b.to[0]}">${ic('arrow-right')}<span>${b.to[1]}</span></button>` : ''}${chips(b.k.filter(k => k !== b.f))}</div></div>`;
  function chapter(id, j = 0) {
    const i = CI[id] ?? -1, c = CHAPTERS[i]; if (!c) return rep('learn'); j = Math.min(c.b.length - 1, Math.max(0, j | 0)); const n = c.b.length;
    night(`<header class="nt-top"><button class="rb" data-back="" aria-label="Back">${ic('x')}</button><div class="segs" role="group" aria-label="Steps">${c.b.map((b, q) => `<button data-step="${q}" aria-label="Step ${q + 1}: ${esc(b.t)}"><i></i></button>`).join('')}</div><button class="rb" data-toc aria-label="All chapters">${ic('list')}</button></header>
    <section class="nt-panel ch" style="--c:${c.c}"><div id="step" aria-live="polite"></div><div class="nav2"><button class="rb" id="pv" aria-label="Step back">${ic('caret-left')}</button><button class="big" id="nx2"></button></div></section>`);
    const set = q => { j = q; const b = c.b[j]; if (location.hash !== `#x/${c.id}/${j}`) mark(`x/${c.id}/${j}`); S.db.at = `${c.id}/${j}`; if (j === n - 1) (S.db.read ||= {})['x/' + c.id] = 1; S.save(); $('#step').innerHTML = panel(c, b, j, n); app.querySelectorAll('[data-step]').forEach((e, k) => { e.className = k < j ? 'ok' : k === j ? 'on' : ''; if (k === j) e.setAttribute('aria-current', 'step'); else e.removeAttribute('aria-current'); });
      $('#nx2').innerHTML = j < n - 1 ? `Next${ic('caret-right')}` : i < CHAPTERS.length - 1 ? `<span>Next: ${CHAPTERS[i + 1].t}</span>${ic('caret-right')}` : `${ic('check')}Finish`; $('#pv').disabled = !i && !j; requestAnimationFrame(() => show(b)); };
    const next = () => j < n - 1 ? set(j + 1) : i < CHAPTERS.length - 1 ? chapter(CHAPTERS[i + 1].id) : go('learn'), prev = () => j ? set(j - 1) : i && chapter(CHAPTERS[i - 1].id, 99);
    $('#nx2').onclick = next; $('#pv').onclick = prev; app.querySelectorAll('[data-step]').forEach(e => e.onclick = () => set(+e.dataset.step)); $('[data-toc]').onclick = toc; steer(next, prev); set(j);
  }
  let keys = null; const steer = (next, prev) => { keys = [next, prev]; const p = $('.nt-panel'); let x0 = null, y0; p.addEventListener('touchstart', e => { x0 = e.target.closest('.ks,.rail') ? null : e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true }); p.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6) dx < 0 ? next() : prev(); }, { passive: true }); };
  document.addEventListener('keydown', e => { if (!on || !keys || !$('#step') || document.querySelector('dialog') || e.target.matches?.('input')) return; if (e.key === 'ArrowRight') keys[0](); else if (e.key === 'ArrowLeft') keys[1](); });
  function toc() { const o = document.createElement('dialog'); o.className = 'peek'; o.innerHTML = `<button class="rb" aria-label="Close">${ic('x')}</button><h2>All chapters</h2>${list()}`; document.body.append(o); o.showModal(); o.onclose = () => o.remove(); o.onclick = e => { if (e.target === o || e.target.closest('.rb') || e.target.closest('[data-go]')) { o.close(); o.remove(); } }; }

  /* ---------- The flight: everything, hands free ---------- */
  function fly() {
    let k = 0, play1 = true, t = 0; const T = 6800;
    night(`<header class="nt-top"><button class="rb" data-back="" aria-label="Back">${ic('x')}</button><div class="segs fly"><i id="fb1"></i></div><button class="rb" id="pp" aria-label="Pause">${ic('pause')}</button></header><section class="nt-panel ch"><div id="step"></div><div class="nav2"><button class="rb" id="pv" aria-label="Back one">${ic('caret-left')}</button><button class="big" id="nx2">Next${ic('caret-right')}</button></div></section>`);
    const set = q => { if (q >= FLY.length) { play1 = false; $('#step').innerHTML = `<div class="stepin"><small>That was the whole subject</small><h2>Now go deeper</h2><p>Take it step by step, or jump to what you need.</p></div>`; $('#nx2').innerHTML = `Start chapter 1${ic('caret-right')}`; $('#nx2').onclick = () => go('x/net/0'); $('#pp').hidden = true; k = FLY.length; $('#fb1').style.width = '100%'; show({ s: 'stack', tags: 'users ki biz svc res domains', flow: 'I R F K four', r: 9, h: 8, at: [0, 1, 0], az: .8, el: .22 }); return; }
      k = Math.max(0, q); t = 0; const c = CHAPTERS[CI[FLY[k][0]]], b = c.b[FLY[k][1]]; $('#step').innerHTML = `<div class="stepin" style="--c:${c.c}"><small>${c.t}</small><h2>${b.t}</h2><p>${link(b.b)}</p><div class="more3"><button class="real" data-go="x/${c.id}/${FLY[k][1]}">${ic('stack-plus')}<span>Go deeper here</span></button></div></div>`; $('.nt-panel').style.setProperty('--c', c.c); $('#fb1').style.width = (k + 1) / FLY.length * 100 + '%'; requestAnimationFrame(() => show(b)); };
    const pp = () => { play1 = !play1; $('#pp').innerHTML = ic(play1 ? 'pause' : 'play'); $('#pp').setAttribute('aria-label', play1 ? 'Pause' : 'Play'); };
    $('#pp').onclick = pp; $('#nx2').onclick = () => set(k + 1); $('#pv').onclick = () => set(Math.min(k, FLY.length) - 1); steer(() => set(k + 1), () => set(k - 1));
    clearInterval(timer); timer = setInterval(() => { if (!play1 || document.hidden || document.querySelector('dialog') || (!world && !dead)) return; t += 200; if (t >= T) set(k + 1); }, 200); set(0);
  }

  /* ---------- Learn ---------- */
  const list = () => `<ol class="chl">${CHAPTERS.map((c, i) => `<li><button data-go="x/${c.id}" style="--c:${c.c}" class="${done(c) ? 'ok' : ''}"><i>${ic(done(c) ? 'check' : c.i)}</i><span><b>${i + 1}. ${c.t}</b>${c.q}</span><em>${c.b.length} steps</em></button></li>`).join('')}</ol>`;
  function learn() {
    const t = totals(), d = CHAPTERS.filter(done).length;
    page(`<div class="pg"><h1>Learn</h1><p class="def">Go from top to bottom, or start anywhere. Nothing is locked.</p><div class="bar3 one"><i style="width:${d / CHAPTERS.length * 100}%"></i></div><p class="mini">${d} of ${CHAPTERS.length} chapters done. ${t.seen} of ${CONCEPTS.length} ideas opened.</p>
    ${list()}<h2>Go deep by topic</h2><p class="mini">All ${CONCEPTS.length} ideas from the ten documents, in 16 topics.</p><div class="topics">${STAGES.map((s, i) => { const x = S.stageStats(i); return `<button data-go="stage/${i}" style="--h:${s.hue}">${ic(s.icon)}<b>${s.name}</b><span>${x.seen}/${x.n}</span></button>`; }).join('')}</div>
    <h2>Read the documents</h2><button class="wide" data-go="docs">${ic('books')}The ten documents, chapter by chapter</button></div>`, 'learn');
  }

  /* ---------- Documents in space ---------- */
  let sp = { v: 'fam', set: 'all', g: null };
  function specs(v) {
    if (v) sp = { ...sp, v, g: null }; if (sp.v === 'list') return specList(); const wide = innerWidth >= 900;
    night(`<header class="nt-top sp"><h1>${sp.v === 'fam' ? 'How they relate' : sp.v === 'time' ? 'When they came' : 'Who covers what'}</h1><button class="rb" data-go="find" aria-label="Search">${ic('magnifying-glass')}</button></header>
    <section class="nt-panel sp">${tabs(sp.v)}${sp.v === 'who' ? `<p class="mini">Height shows how far each group reaches, from equipment up to business. Our reading, simplified.</p><div class="rail">${Object.entries(BODIES).map(([k, b]) => `<button data-w="b:${k}" style="--c:${b.c}"><span>${b.short}</span></button>`).join('')}</div>` : `<p class="mini" id="sph"></p><div class="rail">${sp.v === 'fam' ? Object.entries(GROUPS).map(([g, x]) => `<button data-g="${g}"><span>${x[0]}</span></button>`).join('') : Object.entries(SETS).map(([k, t]) => `<button data-s="${k}"><span>${t}</span></button>`).join('')}</div>`}</section>`, 'specs');
    app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { sp.g = sp.g === b.dataset.g ? null : b.dataset.g; draw(); }); app.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { sp.set = b.dataset.s; draw(); }); requestAnimationFrame(draw);
    function draw() {
      app.querySelectorAll('[data-g]').forEach(b => { b.classList.toggle('on', b.dataset.g === sp.g); b.setAttribute('aria-pressed', b.dataset.g === sp.g); }); app.querySelectorAll('[data-s]').forEach(b => { b.classList.toggle('on', b.dataset.s === sp.set); b.setAttribute('aria-pressed', b.dataset.s === sp.set); }); const h = $('#sph');
      if (sp.v === 'who') return show({ s: 'bodies', tags: 'tmf zsm eni gpp oran ietf itu gsma lfn fbiz fsvc fres', r: 7, h: 4.8, at: [0, 3.2, 0], az: .25, el: .18 });
      if (sp.v === 'time') { const ids = SPECS.filter(s => sp.set === 'all' || BODIES[s.b].set === sp.set).map(s => s.id), Y = [2015, 2017, 2019, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028]; h.textContent = 'Solid: published. Empty frame: still to come. Tap one to open it.'; return show({ s: 'specs', layout: wide ? 'yr' : 'yv', only: ids, tags: Y.map(y => (wide ? 'y' : 'v') + y).join(' '), r: wide ? 8.4 : 4.4, h: wide ? 5 : 8, az: 0, el: 0, still: 1 }); }
      if (sp.g) { const ids = SPECS.filter(s => s.g === sp.g).map(s => s.id); h.textContent = GROUPS[sp.g][1]; return show({ s: 'specs', dimx: ids, tagx: ids, near: 'g-' + sp.g, r: 2.3, h: 2, az: .1, el: .08 }); }
      h.textContent = 'Each block is a document. Lines show who uses whom. Drag to turn, tap to open.'; show({ s: 'specs', tags: Object.keys(GROUPS).map(g => 'g-' + g).join(' '), r: 7.6, h: 6.2, az: .2, el: .1 });
    }
  }
  const tabs = v => `<div class="seg4">${[['fam', 'Relations'], ['time', 'Timeline'], ['who', 'Bodies'], ['list', 'List']].map(([k, t]) => `<button data-go="specs/${k}" class="${v === k ? 'on' : ''}" ${v === k ? 'aria-current="true"' : ''}>${t}</button>`).join('')}</div>`;
  function specList() {
    page(`<div class="pg"><h1>All documents</h1>${tabs('list')}<p>${SPECS.length} documents that matter for this subject. Tap one: what it covers, what it does not, and its neighbours.</p><button class="wide" data-go="rosetta">${ic('translate')}Compare the words of all groups</button>
    ${Object.entries(GROUPS).map(([g, x]) => `<h2>${x[0]}</h2><p class="mini">${x[1]}</p>${SPECS.filter(s => s.g === g).map(specRow).join('')}`).join('')}<p class="mini">Versions were checked on 28 December 2026 on publisher pages. “Planned” means named in a work plan. It may change or never appear.</p></div>`, 'specs');
  }
  function rosetta() {
    page(`<div class="pg"><button class="rb" data-back="specs/list" aria-label="Back">${ic('caret-left')}</button><h1 style="margin-top:12px">Same idea, different words</h1><p class="def">Six groups describe the same machine. Tap a word or a group.</p>${ROSETTA.map(x => `<section class="rz"><h2><button class="wd" data-w="${x.id}">${esc(x.t)}</button></h2><div class="ros">${Object.entries(x.r).map(([b, w]) => `<button data-w="b:${b}" style="--c:${BODIES[b].c}" class="${w === '–' ? 'none' : ''}"><small>${BODIES[b].short}</small><b>${w === '–' ? 'no own word' : esc(w)}</b></button>`).join('')}</div><p class="mini">${esc(x.n)}</p></section>`).join('')}<p class="mini">This comparison is our own reading. The words are close, not identical.</p></div>`, 'specs');
  }

  /* ---------- Words ---------- */
  const ALL = [...CONCEPTS.map(c => c.id), ...Object.keys(WORDS)].map(k => ({ k, ...thing(k) })).sort((a, b) => a.t.localeCompare(b.t, 'en', { sensitivity: 'base' }));
  function words() {
    page(`<div class="pg"><h1>Words</h1><p>${ALL.length} words. Each card says what it is, what it is not, where it comes from and what it touches.</p><button class="wide web3" data-go="web">${ic('graph')}See all words as one web in 3D</button><input id="wq" type="search" placeholder="Find a word" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Find a word"><div id="wl"></div></div>`, 'words');
    const draw = q => { q = q.toLowerCase().trim(); const m = ALL.filter(w => !q || w.t.toLowerCase().includes(q) || (WORDS[w.k]?.a || []).some(a => a.toLowerCase().includes(q)) || (q.length > 3 && w.p.toLowerCase().includes(q))), L = {}; m.forEach(w => { const h = /[a-z]/i.test(w.t[0]) ? w.t[0].toUpperCase() : '#'; (L[h] ||= []).push(w); }); $('#wl').innerHTML = (q ? '' : `<div class="az">${Object.keys(L).map(h => `<button data-az="${h}">${h}</button>`).join('')}</div>`) + (Object.entries(L).map(([h, a]) => `<h2 id="az-${h}">${h}</h2>${a.map(w => `<button class="wr" data-w="${w.k}">${ic(w.i)}<span><b>${esc(w.t)}</b>${esc(w.p)}</span></button>`).join('')}`).join('') || '<p>No word found. Try a shorter one.</p>'); app.querySelectorAll('[data-az]').forEach(b => b.onclick = () => $('#az-' + (b.dataset.az === '#' ? '\\#' : b.dataset.az)).scrollIntoView({ behavior: 'smooth' })); };
    $('#wq').oninput = e => draw(e.target.value); draw('');
  }
  function web(id) {
    const c = BY_ID[id]; night(`<header class="nt-top sp"><button class="rb" data-back="words" aria-label="Back">${ic('caret-left')}</button><h1>${c ? esc(c.t) : 'All words, one web'}</h1></header><section class="nt-panel sp"><p class="mini">${c ? 'The yellow lines go to its neighbours. Tap one to open it.' : `${CONCEPTS.length} ideas in 16 topics. Every line is a relation. Tap a dot or a topic. Pinch to come closer.`}</p>${c ? `<div class="nav2"><button class="big" data-w="${id}">Open the card</button></div><div class="rail">${[...c.links].map(l => `<button data-go="web/${l}"><span>${esc(BY_ID[l].t)}</span></button>`).join('')}</div>` : `<div class="rail">${STAGES.map((s, i) => `<button data-w="st:${i}"><span>${s.name}</span></button>`).join('')}</div>`}</section>`, 'words');
    requestAnimationFrame(() => show(c ? { s: 'words', focus: id, tags: [id, ...c.links].slice(0, 7).map((_, i) => 'n' + i).join(' '), r: 4.4, h: 4, az: .4, el: .15 } : { s: 'words', focus: null, tags: STAGES.map((_, i) => 's' + i).join(' '), r: 6.8, h: 6.6, az: .4, el: .15 }));
  }

  /* ---------- Now ---------- */
  const src = k => `<a class="srn" href="${N.SRC[k][1]}" target="_blank" rel="noopener" aria-label="Source: ${N.SRC[k][0]}">${Object.keys(N.SRC).indexOf(k) + 1}</a>`, bars = (r, k) => `<div class="hb">${r.map(([t, v]) => `<div><span>${t}</span><i><u style="width:${v}%"></u></i><b>${v}%</b></div>`).join('')}</div>${k ? `<p class="mini">Source ${src(k)}</p>` : ''}`;
  function now() {
    page(`<div class="pg now"><button class="rb" data-back="" aria-label="Back">${ic('caret-left')}</button><h1 style="margin-top:12px">Where we are now</h1><p class="def">Checked on 28 December 2026. Small numbers open the source.</p>
    <h2>Operators at Level 4 or higher</h2><div class="goal">${N.GOALS.map(([t, v, k]) => `<div><i style="height:${Math.max(3, v * 1.3)}px"></i><b>${v}%</b><span>${t} ${src(k)}</span></div>`).join('')}</div><p>The first bar is today. The other two are hopes and plans.</p>
    <h2>Where most of them stood in early 2025</h2><div class="lv">${N.LEVELS_NOW.map(([t, v]) => `<button data-w="${t.toLowerCase()}" style="flex:${Math.max(v, 9)}"><b>${v}%</b><span>${t}</span></button>`).join('')}</div><p class="mini">141 people from 91 companies answered. China is not included. Source ${src('guide')}</p>
    <div class="isnt"><div class="y"><small>${ic('check-circle')}What “validated” means</small><p>TM Forum checked that the operator scored itself in the right way, for one scenario.</p></div><div class="n"><small>${ic('x-circle')}What it does not mean</small><p>It is no proof of performance, and not a level for the whole company. ${src('glass')}</p></div></div>
    <div class="tot">${N.VALID.map(([t, v]) => `<div><b>${v}</b>${t.toLowerCase()}</div>`).join('')}</div><p class="mini">Since June 2025. Source ${src('asia')}</p>
    <h2>The road so far, and next</h2><ol class="road">${N.PAST.map(([y, t]) => `<li><b>${y}</b><span>${link(t)}</span></li>`).join('')}${N.NEXT.map(([y, t, k]) => `<li class="nx"><b>${y}</b><span>${link(t)} ${src(k)}</span></li>`).join('')}</ol>
    <h2>Who really pushes it</h2>${N.LEAD.map(([a, b, t, k]) => `<button class="ld" data-w="${k}"><small>${a}</small><b>${b}</b><span>${t}</span></button>`).join('')}
    <h2>Why they pay for it</h2>${bars(N.WHY, 'guide')}<p class="mini">Share of operators who call it very important.</p>
    <h2>What it brought</h2>${N.MONEY.map(([a, b, k]) => `<div class="ld"><b>${a}</b><span>${b} ${src(k)}</span></div>`).join('')}<p class="mini">${N.MONEY_NOTE}</p>
    <h2>The bill, for one large operator</h2><div class="cost"><div style="--w:${N.COST[0] / 3}%"><b>$${N.COST[0]} million</b><span>planned investment</span></div><div class="g" style="--w:${N.COST[1] / 3}%"><b>$${N.COST[1]} million</b><span>savings, low estimate</span></div><div class="g" style="--w:100%"><b>$${N.COST[2]} million</b><span>savings, high estimate</span></div></div><p class="mini">Over five years. An estimate by Capgemini from 2024. Source ${src('cap')}</p>
    <h2>Where they start</h2><h3>Which network first</h3>${bars(N.WHERE)}<h3>Which work first</h3>${bars(N.WORK, 'guide')}
    <h2>What makes it hard</h2><div class="hard">${N.HARD.map(([i, a, b, k]) => `<button data-w="${k}">${ic(i)}<b>${a}</b><span>${b}</span></button>`).join('')}</div>
    <h2>A second opinion</h2><p>Accenture asked 250 leaders in 28 countries. 79% said they are still at Level 0 or 1, and 22% expect Level 4 by 2030. ${src('acc')} Bain warns that AI agents could become 20 to 30% of operating cost. ${src('bain')} So measure the cost of each result, not only the level.</p>
    <h2>Sources</h2><ol class="srcs">${Object.values(N.SRC).map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ol></div>`, 'learn');
  }
  return { home, chapter, fly, learn, specs, rosetta, words, web, now, off, get on() { return on; }, get world() { return world; } };
}
