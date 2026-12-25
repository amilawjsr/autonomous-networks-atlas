// "Start anywhere": by question, by what you do, by document, by idea, or by chance.
import { esc, ic } from './diagram.js';
const ROUTES = [
  ['footprints', 'All of this is new to me', 'Place by place, from the first idea to the last.', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]],
  ['clock', 'I have only one evening', 'The four places that carry the whole idea.', [0, 3, 6, 12]],
  ['handshake', 'I talk to managers and customers', 'The reasons, the promise, the levels and the road.', [0, 1, 12, 13, 15]],
  ['hard-hat', 'I build or run networks', 'Floors, loops, domains and how the parts connect.', [2, 3, 4, 5, 12]],
  ['target', 'I work with intent, APIs or data', 'From a simple wish to its report, word by word.', [6, 7, 8, 9, 10, 11]],
  ['brain', 'I care about AI', 'How the loop thinks, how AI learns, and how it stays safe.', [3, 14, 12]]];
export const startPage = ({ page, S, STAGES, CONCEPTS, vars, app, place, $ }) => function start() {
  const on = JSON.stringify(S.db.route || []);
  page(`<div class="pg"><button class="rb" data-back="" aria-label="Back">${ic('caret-left')}</button><h1 style="margin-top:12px">Where do you want to start?</h1><p>Nothing is locked, and there is no wrong door. You can change your mind at any time.</p>
  <div class="tg"><button data-to="ask" class="q1">${ic('question')}<b>With a question</b><span>16 questions people ask</span></button><button data-to="way" class="q2">${ic('signpost')}<b>With my job</b><span>A short route made for you</span></button><button data-go="docs" class="q3">${ic('books')}<b>With a document</b><span>Ten guides, page by page</span></button><button data-go="find" class="q4">${ic('magnifying-glass')}<b>With a word</b><span>Search all ${CONCEPTS.length} ideas</span></button><button data-go="map" class="q5">${ic('graph')}<b>With the map</b><span>See how all ideas connect</span></button><button data-luck class="q6">${ic('dice-five')}<b>Surprise me</b><span>One idea you have not seen</span></button></div>
  <h2 id="ask">Pick a question</h2><ol class="rows">${STAGES.map((s, i) => `<li><a href="#stage/${i}" style="${vars(s)}"><u class="pl2">${place(s)}</u><div><b>${s.ask}</b><span>${s.name}</span></div></a></li>`).join('')}</ol>
  <h2 id="way">Pick a route</h2><p class="mini">“Next” on the first page will then follow your route.</p><div class="rts">${ROUTES.map((r, i) => `<section class="rt"><h3>${ic(r[0])}${r[1]}</h3><p>${r[2]}</p><div class="mini2">${r[3].map(k => `<a href="#stage/${k}" style="${vars(STAGES[k])}" aria-label="${esc(STAGES[k].name)}">${place(STAGES[k])}</a>`).join('')}</div><button class="big" data-r="${i}">${on === JSON.stringify(r[3]) ? 'Continue this route' : 'Start here'}</button></section>`).join('')}</div></div>`, '');
  app.querySelectorAll('[data-to]').forEach(b => b.onclick = () => scrollTo({ top: $('#' + b.dataset.to).getBoundingClientRect().top + scrollY - 20, behavior: 'smooth' }));
  $('[data-luck]').onclick = () => { const n = CONCEPTS.filter(c => !S.state(c.id)), l = n.length ? n : CONCEPTS; location.hash = 'c/' + l[Math.floor(Math.random() * l.length)].id; };
  app.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const r = ROUTES[b.dataset.r][3]; S.db.route = r; S.save(); location.hash = 'walk/' + (r.find(k => !(S.db.gates[k] >= .8) && (S.db.walk[k] || 0) < STAGES[k].c.length) ?? r[0]); });
};
