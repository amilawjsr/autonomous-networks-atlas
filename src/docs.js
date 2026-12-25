// The ten documents: the shelf (the whole picture), one page for each document, one page for each chapter.
import { DOCS } from './content/docs.gen.js'; import { PAGES } from './content/pages.js'; import { diagram, esc, ic } from './diagram.js'; import { movie, watch } from './movie.js';
const byId = Object.fromEntries(DOCS.map(d => [d.id, d]));
const tone = d => `--h:${d.hue};--sky:${d.sky};--dk:${d.ink}`;
const cover = d => `<svg class="bk" viewBox="0 0 100 136" aria-hidden="true"><path d="M10 6H92V126H10Z" fill="${d.ink}"/><path d="M12 118H94V130H12Z" fill="#fff"/><path d="M4 4H90a4 4 0 0 1 4 4V120H12a8 8 0 0 0-8 8Z" fill="${d.hue}"/><path d="M12 4V120" stroke="${d.ink}" stroke-width="2.5" opacity=".5"/><circle cx="54" cy="55" r="29" fill="${d.sky}"/><use href="#i-${d.icon}" x="34" y="35" width="40" height="40" fill="${d.ink}"/><text x="54" y="20">${d.id}</text><text x="54" y="104" class="ro">${d.role}</text><g class="tick"><circle cx="84" cy="14" r="12" fill="#1c7a45"/><path d="M78 14l4 4 8-8" fill="none" stroke="#fff" stroke-width="3"/></g></svg>`;
const SHELVES = [['Start here: the map', ['IG1260']], ['Why, and how it works', ['IG1218', 'IG1230', 'IG1251']], ['The language of wishes', ['IG1253', 'IG1253A', 'IG1253D']], ['The shared words, the answer, the score', ['TR292', 'TR290B', 'IG1252']]];
// One wish of Maya, told through all ten documents.
const TEN = { id: 'ten-docs', t: 'One wish, ten documents', X: { s: [
  ['say', 'Maya opens a second bakery. She needs a line that never stops.', [['user', 'Maya']], 'I need a line that just works.'],
  ['send', 'IG1260 is the map. It shows Sam which guide answers which question.', [['map-trifold', 'IG1260'], ['hard-hat', 'Sam'], ['compass', 'the way']]],
  ['pop', 'IG1218 is the why. It promises Maya no waiting, no touching and no trouble.', [['clock', 'no wait'], ['hand-palm', 'no touch'], ['heart', 'no trouble']]],
  ['loop', 'IG1230 is the how. The network notices, thinks, chooses and acts.', [['eye', 'notice'], ['magnifying-glass', 'think'], ['scales', 'choose'], ['wrench', 'act']]],
  ['stack', 'IG1251 is the drawing. It shows the floors, and where the parts connect.', [['handshake', 'Business'], ['gear', 'Service'], ['hard-drives', 'Resource']]],
  ['send', 'IG1253 is the wish. Maya’s need is handed over as a goal, not as commands.', [['user', 'Owner'], ['robot', 'Handler'], ['target', 'the wish']]],
  ['in', 'IG1253A is the pen. The wish becomes small, clear parts.', [['package', 'The wish'], ['gift', 'deliver a line'], ['ruler', 'delay at most 10 ms'], ['megaphone', 'report each hour']]],
  ['send', 'IG1253D is the address book. It helps to find who can do it.', [['hard-hat', 'Sam'], ['address-book', 'IG1253D'], ['magnifying-glass', 'who can?']]],
  ['ok', 'TR292 is the dictionary. Both sides use the same words.', [['books', 'Same words, same meaning']]],
  ['equals', 'TR290B is the answer. The report shows the wish next to the real value.', [], 'wanted at most 10 + measured 8 = met'],
  ['climb', 'IG1252 is the scale. It says how much of this ran without people.', [['robot', 'This job: Level 3']], ['L0', 'L1', 'L2', 'L3', 'L4', 'L5'], 4],
] } };
const ROUTES = [
  ['lightning', 'The short way', 'Seven chapters. Enough to join the conversation.', ['IG1260/0', 'IG1218/1', 'IG1218/3', 'IG1230/0', 'IG1253/1', 'IG1252/1', 'IG1260/2']],
  ['footprints', 'The solid way', 'The heart of the four big guides.', ['IG1260/0', 'IG1260/4', 'IG1218/1', 'IG1218/3', 'IG1218/4', 'IG1230/0', 'IG1230/1', 'IG1230/4', 'IG1230/6', 'IG1251/3', 'IG1251/5', 'IG1253/1', 'IG1253/5', 'IG1253/7', 'IG1252/1', 'IG1252/5']],
  ['mountains', 'The whole way', 'Every chapter of all ten, in the best order.', DOCS.flatMap(d => d.ch.map((_, k) => `${d.id}/${k}`))]];
const FIND = [['Why do we need this at all?', 'IG1230', 0], ['What does the customer get?', 'IG1218', 1], ['The three floors and four loops', 'IG1218', 3], ['What is a domain?', 'IG1230', 4], ['How do control loops work?', 'IG1230', 6], ['The nine connections', 'IG1251', 5], ['What exactly is an intent?', 'IG1253', 1], ['Set, remove and report', 'IG1253', 7], ['How to write an intent', 'IG1253A', 1], ['What is in a report?', 'TR290B', 2], ['Levels 0 to 5', 'IG1252', 1], ['How to work out a score', 'IG1252', 5], ['AI and learning', 'IG1230', 7], ['Trust, safety, security', 'IG1230', 1], ['The road to Level 4', 'IG1260', 2]];
const pp = c => c.p[0] === c.p[1] ? `page ${c.p[0]}` : `pages ${c.p[0]} to ${c.p[1]}`;

export function docPages(k) {
  const { page, S, STAGES, CONCEPTS, BY_ID, rep, $, app, myth, freshCount, cardsOf } = k, read = () => S.db.read ||= {}, isRead = (d, i) => !!read()[`${d.id}/${i}`], nRead = d => d.ch.filter((_, i) => isRead(d, i)).length, all = d => nRead(d) === d.ch.length;
  const chips = ids => ids.length ? `<div class="chips">${ids.map(l => `<a href="#c/${l}" style="--h:${STAGES[BY_ID[l].stage].hue}" class="st${S.state(l)}">${ic(BY_ID[l].i)}${esc(BY_ID[l].t)}</a>`).join('')}</div>` : '';
  const total = DOCS.reduce((a, d) => a + d.ch.length, 0);

  function docs() {
    const done = DOCS.reduce((a, d) => a + nRead(d), 0), next = list => list.find(x => !read()[x]) || list[0];
    page(`<div class="pg"><h1>Ten documents, one story</h1><p class="def">First see how they fit together. Then open one and go as deep as you like.</p>
    ${SHELVES.map(([t, ids]) => `<div class="shelf"><small>${t}</small><div>${ids.map(i => `<a href="#doc/${i}" class="${all(byId[i]) ? 'rd' : ''}" aria-label="${i}, ${byId[i].role}">${cover(byId[i])}</a>`).join('')}${ids.length < 2 ? '<p>Lost? Open this one first. It tells you which of the others you need.</p>' : ''}</div></div>`).join('')}
    <h2>One wish travels through all ten</h2><p>Watch how each document does one small part of the same job.</p><div style="--h:#0E7C7B;--sky:#BFE5DC;--dk:#0B3331">${movie(TEN)}</div>
    <h2>What each one answers</h2><ol class="rows">${DOCS.map(d => `<li><a href="#doc/${d.id}" style="${tone(d)}">${cover(d)}<div><b>${d.q}</b><span>${d.id}, ${d.role.toLowerCase()}. ${nRead(d) ? `${nRead(d)} of ${d.ch.length} chapters seen` : `${d.ch.length} chapters, ${d.pages} pages`}</span></div></a></li>`).join('')}</ol>
    <h2>Choose your way</h2><p class="mini">You have seen ${done} of ${total} chapters. Each one is a single page here.</p><div class="rts">${ROUTES.map((r, i) => { const n = r[3].filter(x => read()[x]).length; return `<section class="rt"><h3>${ic(r[0])}${r[1]}</h3><p>${r[2]}</p><div class="bar3"><i style="width:${n / r[3].length * 100}%;opacity:1"></i></div><span class="mini">${n} of ${r[3].length} chapters</span><button class="big" data-r="${i}">${n && n < r[3].length ? 'Continue' : n ? 'Read again' : 'Start'}</button></section>`; }).join('')}</div>
    <h2>Where do I find …?</h2><div class="where">${FIND.map(f => `<a href="#doc/${f[1]}/${f[2]}"><span>${f[0]}</span><em>${f[1]}, p. ${byId[f[1]].ch[f[2]].p[0]}</em></a>`).join('')}</div>
    <p class="fine" style="padding-inline:0">These are short explanations in our own words. They do not replace the documents, which TM Forum members can download from TM Forum. Page numbers are the closest match.</p></div>`, 'docs');
    app.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { S.db.way = +b.dataset.r; S.save(); location.hash = 'doc/' + next(ROUTES[S.db.way][3]); });
  }

  function doc(id) {
    const d = byId[id]; if (!d) return rep('docs'); if (S.db.way != null) { delete S.db.way; S.save(); } const n = DOCS.indexOf(d), own = CONCEPTS.filter(c => c.s === id), first = d.ch.findIndex((_, i) => !isRead(d, i)), cards = own.flatMap(c => cardsOf(c.id));
    page(`<header class="dhero" style="${tone(d)}"><div class="htop"><button class="rb" data-back="docs" aria-label="Back">${ic('caret-left')}</button><b>Document ${n + 1} of 10</b><button class="rb" data-go="find" aria-label="Search">${ic('magnifying-glass')}</button></div>${cover(d)}<div><small>${d.id}</small><h1>${d.role}</h1><p>${esc(d.name)}, version ${d.ver}, ${d.pages} pages</p></div></header>
    <article class="lead" style="${tone(d)}"><p class="ask">${d.q}</p><p class="def">${d.p}</p><div class="like">${ic('lightbulb')}<div><small>Think of it like this</small>${d.a}</div></div>
    <button class="big" data-go="doc/${id}/${first < 0 ? 0 : first}">${ic('book-open')}${first < 0 ? 'Read it again' : first ? `Continue with chapter ${first + 1}` : 'Start the deep dive'}</button>
    <h2 class="stp1"><i>1</i>Watch the story</h2>${movie({ id, t: d.role, X: d })}<h2 class="stp1"><i>2</i>The whole document in one picture</h2>${diagram(d.g)}
    <h2 class="stp1"><i>3</i>Its ${d.ch.length} chapters</h2><p class="mini">The wider the block, the more pages it has. Tap one to dive in.</p><div class="pages">${d.ch.map((c, i) => `<a href="#doc/${id}/${i}" class="${isRead(d, i) ? 'ok' : ''}" style="flex-grow:${c.p[1] - c.p[0] + 1}" aria-label="Chapter ${i + 1}: ${c.t}, ${pp(c)}">${i + 1}</a>`).join('')}</div>
    <ol class="chs">${d.ch.map((c, i) => `<li><a href="#doc/${id}/${i}"><i>${ic(c.i)}</i><div><b>${i + 1}. ${c.t}</b><span>${pp(c)[0].toUpperCase() + pp(c).slice(1)}${c.c.length ? `, ${c.c.length} idea${c.c.length > 1 ? 's' : ''}` : ''}</span></div><em>${isRead(d, i) ? ic('check-circle') : ''}</em></a></li>`).join('')}</ol>
    <h2 class="stp1"><i>4</i>Keep these three things</h2><ol class="keep">${d.k.map(x => `<li>${x}</li>`).join('')}</ol><h2 class="stp1"><i>5</i>Bust the myth</h2>${myth({ f: d.f, X: { t: d.t } })}
    ${own.length ? `<h2 class="stp1"><i>6</i>Test yourself</h2><p class="mini">${own.length} ideas come from this document. ${freshCount(cards).toLocaleString('en')} of ${cards.length.toLocaleString('en')} questions are new to you.</p><button class="big" data-go="fresh/d${id}">${ic('target')}Ask me 15 questions</button>` : ''}
    <h2>Read next to it</h2><ol class="rows">${d.rel.map(r => byId[r]).map(r => `<li><a href="#doc/${r.id}">${cover(r)}<div><b>${r.role}, ${r.id}</b><span>${r.q}</span></div></a></li>`).join('')}</ol>
    <div class="row">${n ? `<button data-go="doc/${DOCS[n - 1].id}">${ic('caret-left')}${DOCS[n - 1].role}</button>` : ''}${n < 9 ? `<button data-go="doc/${DOCS[n + 1].id}">${DOCS[n + 1].role}${ic('caret-right')}</button>` : ''}</div></article>`, 'docs');
  }

  function chapter(id, i) {
    const d = byId[id], c = d?.ch[i]; if (!c) return rep(d ? 'doc/' + id : 'docs'); read()[`${id}/${i}`] = 1; S.save();
    const way = ROUTES[S.db.way]?.[3] || [], at = way.indexOf(`${id}/${i}`), nx = at >= 0 ? way[at + 1] : i + 1 < d.ch.length ? `${id}/${i + 1}` : '', [ni, nk] = nx ? nx.split('/') : [], N = nx && byId[ni].ch[nk];
    page(`<div class="play chap" style="${tone(d)}"><header class="ptop"><button class="rb" data-back="doc/${id}" aria-label="Back">${ic('caret-left')}</button><div class="pbar"><i style="width:${(i + 1) / d.ch.length * 100}%"></i></div><a href="#doc/${id}">${id}, ${i + 1} of ${d.ch.length}</a></header>
    <div class="ttl"><div class="medal">${ic(c.i)}</div><h1>${c.t}</h1></div><p class="pgs">${pp(c)[0].toUpperCase() + pp(c).slice(1)} in ${id}</p><p class="def">${c.x}</p>${diagram(c.g)}<div class="like">${ic('lightbulb')}<div><small>Think of it like this</small>${c.e}</div></div>
    ${c.c.length ? `<h2>Dive deeper into ${c.c.length > 1 ? `these ${c.c.length} ideas` : 'this idea'}</h2><p class="mini">Each one has its own story, examples and questions.</p>${chips(c.c)}` : ''}</div>
    <div class="foot" style="${tone(d)}">${nx ? `<button class="big" data-go="doc/${nx}">${ni !== id ? `${ni}: ` : ''}${N.t}${ic('caret-right')}</button>` : `<button class="big" data-go="${at >= 0 ? 'docs' : 'doc/' + id}">${ic('check')}Finish</button>`}</div>`);
  }
  const home = {}; for (const d of DOCS) d.ch.forEach((c, i) => c.c.forEach(x => { if (BY_ID[x].s === d.id) home[x] = [d.id, i]; }));
  const srcLink = c => `<a class="src" href="#doc/${home[c.id].join('/')}">${ic('book-open')}<span>From <b>${c.s}, ${byId[c.s].ch[home[c.id][1]].t}</b>, around page ${PAGES[c.id]}</span></a>`;
  const search = q => { const r = DOCS.flatMap(d => d.ch.map((c, i) => [d, c, i])).filter(([d, c]) => (c.t + c.x + d.id).toLowerCase().includes(q)).slice(0, 20); return r.length ? `<h2>In the documents</h2><ol class="rows">${r.map(([d, c, i]) => `<li><a href="#doc/${d.id}/${i}">${cover(d)}<div><b>${c.t}</b><span>${d.id}, ${pp(c)}</span></div></a></li>`).join('')}</ol>` : ''; };
  return { docs, doc, chapter, srcLink, search, byId, movies: { [TEN.id]: TEN, ...Object.fromEntries(DOCS.map(d => [d.id, { X: d }])) } };
}
