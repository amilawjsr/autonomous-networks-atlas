// Every word can be opened. This file knows all words, finds them in a text and turns them into links.
import { CONCEPTS, BY_ID, STAGES } from './content/index.js'; import { WORDS } from './content/words.js'; import { SPEC, SPECS, BODIES, GROUPS } from './content/specs.js'; import { ALIAS } from './content/names.js'; import { esc } from './diagram.js'; import { TREES } from './content/outlines.js';
export const DICT = new Map(); // lower case text -> { id, cs: exact capitals needed }
const add = (t, id) => { const k = t.toLowerCase(), cs = t.length > 1 && t === t.toUpperCase() && /[A-Z]/.test(t); if (!DICT.has(k)) DICT.set(k, { id, cs: cs && t }); };
for (const [k, v] of Object.entries(ALIAS)) if (v) DICT.set(k, { id: v });
for (const [id, w] of Object.entries(WORDS)) { if (id === 'network' || id.startsWith('fmt-') || id === 'kei-survey') continue; if (!/ and /.test(w.t)) add(w.t, id); (w.a || []).forEach(x => add(x, id)); }
for (const c of CONCEPTS) { const t = c.t.replace(/^The /, ''); if (/[ -]/.test(t) || (t === t.toUpperCase())) add(t, c.id); }
for (const s of SPECS) if (!s.id.includes('–')) add(s.id, 's:' + s.id);
for (const [k, v] of Object.entries(ALIAS)) if (v === null) DICT.delete(k);
export const RX = new RegExp('(^|[^\\w-])(' + [...DICT.keys()].sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')).join('|') + ')(?![\\w-])', 'gi');
// Everyday words that are also terms. Their cards exist, but a text does not underline them.
const PLAIN = new Set('planning risk threat actor bias capacity coverage responsibility accountability reasoning orchestrator orchestration policy policies exposure tenant scaling negotiation anomaly anomalies imperative declarative escalation escalate controllers sink collector distributor embedding embeddings deduction induction abduction transformer clustering cognition vulnerability telemetry inference exploration experimentation evolution recommendations rollback coordination artifact decompose decomposition blackboard ml dsl site'.split(' '));
// Marks each known word once. `self` is the word the text is about.
export function link(text, self) { const used = new Set([self]); return esc(text).replace(RX, (m, pre, w) => { const e = DICT.get(w.toLowerCase()); if (!e || used.has(e.id) || PLAIN.has(w.toLowerCase()) || (e.cs && w !== e.cs)) return m; used.add(e.id); return `${pre}<button class="wd" data-w="${esc(e.id)}">${w}</button>`; }).replace(/(<button class="wd"[^>]*>[^<]*<\/button>)([.,:;!?)]+)/g, '<span class="wnb">$1$2</span>'); }
export const lookup = t => { const e = DICT.get(t.trim().toLowerCase()); if (e) return e.id; RX.lastIndex = 0; const m = RX.exec(t); RX.lastIndex = 0; const d = m && DICT.get(m[2].toLowerCase()); return d && (!d.cs || m[2] === d.cs) ? d.id : null; };
// One name and one icon for every kind of thing.
export function thing(k) {
  if (BY_ID[k]) { const c = BY_ID[k]; return { t: c.t, i: c.i, p: c.X.p, kind: 'Idea' }; } if (WORDS[k]) return { t: WORDS[k].t, i: WORDS[k].i, p: WORDS[k].p, kind: k.startsWith('fmt-') ? 'Real format' : 'Word' };
  if (k.startsWith('t:')) { const m = /^t:(.+)#(\d+)(?:\.(\d+))?$/.exec(k), d = m && TREES[m[1]], q = d?.b[+m[2]], l = m?.[3] !== undefined ? q?.l[+m[3]] : null; return !q || (m[3] !== undefined && !l) ? null : { t: l ? l.t : q.t, i: q.i, p: l ? `Part of ${q.t}. ${q.x}` : q.x, kind: d.id.includes('–') ? `ZSM ${q.n}${l ? `, clause ${l.n}` : ''}` : `${d.id}, ${d.kind === 'full' ? 'clause' : 'part'} ${l?.n || q.n}` }; }
  const [a, b] = [k.slice(0, k.indexOf(':')), k.slice(k.indexOf(':') + 1)];
  if (a === 's' && SPEC[b]) return { t: SPEC[b].id, i: 'file-text', p: SPEC[b].t, kind: 'Document' }; if (a === 'b' && BODIES[b]) return { t: BODIES[b].short, i: 'buildings', p: BODIES[b].role, kind: 'Standards body' };
  if (a === 'g' && GROUPS[b]) return { t: GROUPS[b][0], i: 'books', p: GROUPS[b][1], kind: 'Family' }; if (a === 'st' && STAGES[+b]) return { t: STAGES[+b].name, i: STAGES[+b].icon, p: STAGES[+b].gist, kind: 'Topic' }; return null;
}
