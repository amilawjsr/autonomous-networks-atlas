import { parse } from './dsl.js';
export const esc = s => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
export const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 256 256" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const N = (n, i, cls = '') => `<div class="dn ${cls} ${n.on ? 'on' : ''}" style="--i:${i}">${n.i ? ic(n.i) : ''}<span>${esc(n.t)}</span></div>`;
const col = (a, b, k) => Math.round(a + (b - a) * k);
export function diagram(src) {
  const g = parse(src), n = g.nodes || []; let b = '';
  if (g.type === 'flow') b = n.map((x, i) => (i ? `<i class="arr" style="--i:${i}"></i>` : '') + N(x, i)).join('');
  if (g.type === 'steps') b = n.map((x, i) => `<div class="step" style="--i:${i};--k:${(i + 1) / n.length}">${N(x, i)}</div>`).reverse().join('');
  if (g.type === 'stack') b = n.map((x, i) => N(x, i)).join('');
  if (g.type === 'pyr') b = n.map((x, i) => `<div class="pl" style="--i:${n.length - i};--w:${Math.round(46 + 54 * i / (n.length - 1))}%">${N(x, 0)}</div>`).join('');
  if (g.type === 'nest') b = n.reduceRight((inner, x, i) => `<div class="nest" style="--i:${i}">${N(x, i)}${inner}</div>`, '');
  if (g.type === 'time') b = n.map((x, i) => `<div class="tl" style="--i:${i}"><b>${esc(x.y)}</b><span>${esc(x.t)}</span></div>`).join('');
  if (g.type === 'vs') b = g.sides.map((s, i) => `<div class="side s${i}" style="--i:${i}"><h5>${s.i ? ic(s.i) : ''}${esc(s.t)}</h5>${s.items.map(x => `<p>${esc(x)}</p>`).join('')}</div>`).join('<em>vs</em>');
  if (g.type === 'table') { const lv = g.head.length > 4; b = `<table class="${lv ? 'tight' : ''}"><tr>${g.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${g.rows.map(r => `<tr>${r.map((x, i) => `<td${i && ['P', 'PS', 'S'].includes(x) ? ` class="v${x}"` : ''}>${esc(x === 'PS' ? 'P/S' : x)}</td>`).join('')}</tr>`).join('')}</table>${lv ? '<small>P = people, S = system, P/S = both</small>' : ''}`; }
  if (g.type === 'triple') b = g.rows.map((t, i) => `<div class="tri" style="--i:${i}"><b>${esc(t[0])}</b><i>${esc(t[1])}</i><b>${esc(t[2])}</b></div>`).join('');
  if (g.type === 'gauge') b = `<div class="gt">${esc(g.title)}</div><div class="gz">${g.zones.map((z, i) => `<div class="${i === g.at ? 'on' : ''}">${i === g.at ? '<i></i>' : ''}${esc(z)}</div>`).join('')}</div>`;
  if (g.type === 'venn') b = `<div class="vn a">${N(n[0], 0)}</div><div class="vn b">${N(n[1], 1)}</div><div class="vn m">${esc(n[2].t)}</div>`;
  if (g.type === 'seq') { const k = g.actors.length, at = a => (g.actors.indexOf(a) + .5) / k * 100;
    b = `<div class="ac">${g.actors.map(a => `<b>${esc(a)}</b>`).join('')}</div><div class="ln">${g.actors.map(a => `<i style="left:${at(a)}%"></i>`).join('')}${g.msgs.map((m, i) => { const a = at(m.from), z = at(m.to), lo = Math.min(a, z); return `<div class="ms" style="--i:${i}"><span style="text-align:${lo > 45 ? 'right' : lo < 25 && k > 2 ? 'left' : 'center'}">${esc(m.t)}</span><u class="${z > a ? 'r' : 'l'}" style="margin-left:${lo}%;width:${Math.abs(z - a)}%"></u></div>`; }).join('')}</div>`; }
  if (g.type === 'tree') b = `${N(n[0], 0, 'root')}<div class="kids">${n.slice(1).map((x, i) => N(x, i + 1)).join('')}</div>`;
  if (g.type === 'loop') { const k = n.length, R = 35; b = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="${R}" class="ring"/><circle r="2.2" class="run"><animateMotion dur="${k * 1.6}s" repeatCount="indefinite" path="M50 ${50 - R}a${R} ${R} 0 1 1 -.01 0Z"/></circle></svg><strong>${esc(g.extra)}</strong>` + n.map((x, i) => { const a = i / k * 2 * Math.PI; return `<div class="at" style="left:${50 + R * Math.sin(a)}%;top:${50 - R * Math.cos(a)}%">${N(x, i)}</div>`; }).join(''); }
  if (g.type === 'hub') { const k = n.slice(1), L = k.slice(0, Math.ceil(k.length / 2)), Q = k.slice(L.length), rows = L.length, h = 66, y = (a, i) => (i + .5) * h + (rows - a.length) * h / 2, HH = rows * h;
    const ray = (a, x) => a.map((_, i) => `<path d="M160 ${HH / 2}C${x < 160 ? 128 : 192} ${HH / 2} ${x < 160 ? 128 : 192} ${y(a, i)} ${x} ${y(a, i)}"/>`).join('');
    b = `<svg viewBox="0 0 320 ${HH}" preserveAspectRatio="none">${ray(L, 100)}${ray(Q, 220)}</svg><div class="hc" style="height:${HH}px">${L.map((x, i) => N(x, i + 1)).join('')}</div><div class="hm">${N(n[0], 0)}</div><div class="hc" style="height:${HH}px">${Q.map((x, i) => N(x, i + 1 + rows)).join('')}</div>`; }
  return `<div class="dia d-${g.type}" style="--n:${n.length || 3}" role="group" aria-label="${esc(plain(g))}">${b}</div>`;
}
const plain = g => g.nodes ? g.nodes.map(x => (x.y ? x.y + ' ' : '') + x.t).join(', ') : g.sides ? g.sides.map(s => `${s.t}: ${s.items.join(', ')}`).join('. ') : g.rows ? g.rows.map(r => r.join(' ')).join('. ') : g.msgs ? g.msgs.map(m => `${m.from} to ${m.to}: ${m.t}`).join('. ') : g.title;
