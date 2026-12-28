// Reads and explains. Uses the voice of the device, so nothing is sent anywhere. Without a voice, the captions still run.
import { esc, ic } from './diagram.js'; import { thing } from './words.js';
const KEY = 'atlas-voice', set = { rate: 1, mute: false }; try { Object.assign(set, JSON.parse(localStorage.getItem(KEY)) || {}); } catch { /* storage is blocked */ }
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(set)); } catch { /* storage is blocked */ } };
const syn = globalThis.speechSynthesis; let run = 0, bar = null, state = null, broken = false, live = null;
// Short names are said letter by letter, and signs become words.
const sp = t => t.split('').join(' ');
export const spoken = t => t.replace(/[“”"]/g, '').replace(/\bTMF ?(\d+)/g, (m, d) => 'T M F ' + sp(d)).replace(/\b(IG|TR|GB|TS|RFC|ZSM|ENI)[ -]?(\d[\d.]*)([A-Z]?)\b/g, (m, a, d, z) => `${a === 'ZSM' || a === 'ENI' || a === 'RFC' ? sp(a) : sp(a)} ${sp(d.replace(/\./g, '')).trim()} ${z}`.trim()).replace(/\b3GPP\b/g, '3 G P P').replace(/\bTM Forum\b/g, 'T M Forum').replace(/\bITU-T\b/g, 'I T U T').replace(/\bO-RAN\b/g, 'Oh-ran').replace(/\bETSI\b/g, 'Etsy').replace(/\b(IETF|IRTF|AADE|TIO|SLA|API|APIs|MTTR|KEI|KPI|RDF|OWL|IRI|GSMA|LLM)\b/g, m => m === 'APIs' ? 'A P Is' : sp(m)).replace(/\bL([0-5])\b/g, 'Level $1').replace(/\b([IFK])([123])\b/g, '$1 $2').replace(/(\d) ?ms\b/g, '$1 milliseconds').replace(/\bSelf-X\b/g, 'Self X').replace(/\bZero-X\b/g, 'Zero X').replace(/ [–—] /g, ', ').replace(/\s+/g, ' ').trim();
export const parts = t => { const out = []; for (const s of t.replace(/([.!?:])\s+/g, '$1\n').split('\n')) { const x = s.trim(); if (!x) continue; if (out.length && (out.at(-1).length + x.length < 60 || (out.at(-1).endsWith(':') && out.at(-1).length < 30))) out[out.length - 1] += ' ' + x; else out.push(x); } return out; };
const score = v => (/^en[-_]?(US|GB)/i.test(v.lang) ? 3 : /^en/i.test(v.lang) ? 2 : -99) + (/premium|enhanced|natural|neural/i.test(v.name) ? 6 : 0) + (/samantha|ava|serena|daniel|karen|allison|aria|jenny|zira|google/i.test(v.name) ? 3 : 0) + (v.localService ? 2 : 0) - (/compact|eloquence|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph|grandma|grandpa|rocko|shelley|sandy|flo|eddy|reed/i.test(v.name) ? 9 : 0);
const pick = () => (syn?.getVoices() || []).filter(v => /^en/i.test(v.lang)).sort((a, b) => score(b) - score(a))[0]; syn?.getVoices(); syn?.addEventListener?.('voiceschanged', () => {});
const words = t => t.split(' ').length, quiet = (t, ok) => new Promise(r => { const n = (words(t) * 330 + 500) / set.rate, t0 = Date.now(), i = setInterval(() => { if (Date.now() - t0 > n || !ok()) { clearInterval(i); r(); } }, 60); });
function say(t, ok) {
  if (set.mute || broken || !syn) return quiet(t, ok);
  return new Promise(res => { const u = live = new SpeechSynthesisUtterance(spoken(t)), v = pick(); if (v) u.voice = v; u.lang = v?.lang || 'en-US'; u.rate = set.rate; let begun = false, over = false; const fin = () => { if (over) return; over = true; clearInterval(w); res(); }, t0 = Date.now(), lim = words(t) * 900 / set.rate + 6000;
    const w = setInterval(() => { if (!ok()) return fin(); if (!begun && !syn.speaking && Date.now() - t0 > 2500) { broken = true; syn.cancel(); over = true; clearInterval(w); quiet(t, ok).then(res); } else if (Date.now() - t0 > lim) { syn.cancel(); fin(); } }, 120);
    u.onstart = () => { begun = true; }; u.onend = fin; u.onerror = e => { if (/interrupted|canceled/.test(e.error)) return fin(); broken = true; if (!over) { over = true; clearInterval(w); quiet(t, ok).then(res); } }; syn.speak(u); });
}
const hush = () => { try { syn?.cancel(); } catch { /* no voice */ } };
export function stop() { run++; hush(); if (state) { const s = state; state = null; s.clear?.(); s.done?.(); } bar?.remove(); bar = null; }
export const talking = () => !!state;
// items: [{ text, on() }]. host: where the small player sits. more: { t, go } offers what comes next.
export function tell(items, { host, clear, done, more, before } = {}) {
  stop(); items = items.filter(x => x.text); if (!items.length) return; const s = state = { items, i: 0, j: 0, clear, done, play: true, more }; bar = document.createElement('div'); bar.className = 'say'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Reader');
  bar.innerHTML = `<p aria-live="off"></p><div><button data-v="play"></button><button data-v="back" aria-label="Back">${ic('skip-back')}</button><button data-v="next" aria-label="Skip">${ic('skip-forward')}</button><button data-v="rate" aria-label="Speed"></button><button data-v="mute"></button><button data-v="stop" aria-label="Stop">${ic('x')}</button></div>`; before ? host.insertBefore(bar, before) : host.append(bar);
  const paint = () => { const q = n => bar.querySelector(`[data-v=${n}]`); q('play').innerHTML = ic(s.play ? 'pause' : 'play'); q('play').setAttribute('aria-label', s.play ? 'Pause' : 'Play'); q('rate').textContent = set.rate + '×'; q('mute').innerHTML = ic(set.mute ? 'speaker-slash' : 'speaker-high'); q('mute').setAttribute('aria-label', set.mute ? 'Sound on' : 'Sound off'); };
  const go = () => { const id = ++run; hush(); s.play = true; paint(); loop(id); }; bar.onclick = e => { const b = e.target.closest('[data-v]')?.dataset.v; if (!b) return; e.stopPropagation(); if (b === 'stop') return stop(); if (b === 'play') { if (s.play) { run++; hush(); s.play = false; paint(); } else { if (s.i >= s.items.length) s.i = s.j = 0; go(); } } else if (b === 'next') { s.i = Math.min(s.items.length, s.i + 1); s.j = 0; go(); } else if (b === 'back') { s.i = Math.max(0, Math.min(s.i, s.items.length) - 1); s.j = 0; go(); } else if (b === 'rate') { set.rate = { 1: 1.25, 1.25: 1.5, 1.5: .8, .8: 1 }[set.rate] || 1; keep(); s.play ? go() : paint(); } else if (b === 'mute') { set.mute = !set.mute; broken = false; keep(); s.play ? go() : paint(); } else if (b === 'more') { s.more.go(); } };
  async function loop(id) {
    const ok = () => id === run && state === s; while (ok() && s.i < s.items.length) { const it = s.items[s.i], P = parts(it.text); s.clear?.(); it.on?.(); while (ok() && s.j < P.length) { bar.querySelector('p').textContent = P[s.j]; await say(P[s.j], ok); if (!ok()) return; s.j++; } s.i++; s.j = 0; } if (!ok()) return;
    s.play = false; s.clear?.(); paint(); if (s.more) bar.querySelector('p').innerHTML = `<button class="real" data-v="more">${esc(s.more.t)}${ic('caret-right')}</button>`; else stop();
  }
  paint(); loop(++run);
}
// A page or a card, block by block. The block being read is marked.
export function readable(root) {
  const out = [], seen = new Set(), add = (el, text) => { text = text.replace(/\s+/g, ' ').trim(); if (text.length > 1) out.push({ el, text: /[.!?:]$/.test(text) ? text : text + '.' }); };
  for (const el of root.querySelectorAll('h1,h2,h3,p,li,blockquote,.dia,.rem,.meta,.n p,.sds>button,.prs>div,.clr,.tbh,.mtr>button')) {
    if (el.matches('.sds>button,.prs>div,.clr,.tbh,.mtr>button')) { if (el.getClientRects().length && !el.closest('.say')) add(el, el.matches('.prs>div') ? [...el.children].filter(q => q.textContent.trim()).map(q => q.textContent.trim()).join(' is ') : el.innerText.split(/\n+/).map(q => q.trim().replace(/\.$/, '')).filter(Boolean).join('. ')); continue; }
    if (seen.has(el) || el.closest('.say,nav,.tabs,.crumb,.az,.exv,.movie,details:not([open]),[hidden],.rhy,.web,.town') || (el.tagName !== 'LI' && el.closest('button,a:not(.wd)')) || (el.parentElement.closest('li,.dia') && !el.matches('.dia'))) continue; if (!el.getClientRects().length) continue;
    if (el.matches('.dia')) { const N = [...el.querySelectorAll('.dn,.tri b,.tri i,td,h5,.side p,.tl,.gz div,.ac b,.ms span,strong')].filter(e => !e.parentElement.closest('.dn')); if (el.querySelector('table')) { add(el, 'The table beside shows this in full'); continue; } const T = N.map(e => e.textContent.trim()).filter(Boolean); if (T.length) out.push({ el, text: `The picture shows: ${T.slice(0, 9).join(', ')}.` }); N.slice(0, 6).forEach(e => { const w = e.dataset.w || e.querySelector('[data-w]')?.dataset.w, x = w && thing(w); if (x) out.push({ el: e, text: `${e.textContent.trim()}: ${x.p}` }); }); continue; }
    if (el.matches('.meta')) { [...el.children].forEach(d => add(d, d.innerText.replace(/\n+/g, ': '))); continue; }
    const wrong = el.querySelector(':scope > s'); if (wrong) { const c = el.cloneNode(true); c.querySelectorAll('s,br').forEach(x => x.remove()); add(el, `A common mistake: ${wrong.textContent} In fact: ${c.textContent}`); continue; }
    if (el.tagName === 'LI' && el.querySelector('li')) continue; const c = el.cloneNode(true); c.querySelectorAll('.srn,em,svg,button.src').forEach(x => x.remove()); c.querySelectorAll('b,span').forEach(x => { if (x.nextSibling && !/[.!?:, ]$/.test(x.textContent) && x.parentElement.matches('li,span,li button') && x.tagName === 'B' && !x.classList.contains('wd')) x.append('. '); }); add(el, c.textContent);
  }
  return out;
}
export function readPage(root, host, from = 0) {
  const L = readable(root), sel = String(getSelection?.() || '').trim(); if (sel.length > 3) return tell([{ text: sel }], { host }); const top = from || 0, i = Math.max(0, L.findIndex(x => x.el.getBoundingClientRect().bottom > top + 60)), clear = () => root.querySelectorAll('.reading').forEach(e => e.classList.remove('reading'));
  tell(L.slice(i).map(x => ({ text: x.text, on() { x.el.classList.add('reading'); const r = x.el.getBoundingClientRect(); if (r.top < top + 70 || r.bottom > innerHeight - 190) x.el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } })), { host, clear });
}
