// Diagram notation → data. "loop:[eye]Awareness>[hammer]*Execution@Intent": [icon], * = highlighted, @ = centre / marked index.
export const node = s => { const m = /^\s*(\*?)(?:\[([a-z0-9-]+)\])?(\*?)(.*?)\s*$/s.exec(s); return { i: m[2] || '', on: !!(m[1] || m[3]), t: m[4].trim() }; };
export function parse(src) {
  const at = src.indexOf(':'), type = src.slice(0, at); let body = src.slice(at + 1), extra = '';
  if (type === 'loop' || type === 'gauge') { const k = body.lastIndexOf('@'); if (k > 0) { extra = body.slice(k + 1); body = body.slice(0, k); } }
  if (type === 'flow' || type === 'loop' || type === 'nest') return { type, extra, nodes: body.split('>').map(node) };
  if (type === 'time') return { type, nodes: body.split('|').map(x => { const [y, ...r] = x.trim().split(' '); return { y, t: r.join(' ') }; }) };
  if (type === 'vs') return { type, sides: body.split('|').map(x => { const n = node(x), k = n.t.indexOf(':'); return k < 0 ? { ...n, items: [] } : { ...n, t: n.t.slice(0, k).trim(), items: n.t.slice(k + 1).split(';').map(y => y.trim()).filter(Boolean) }; }) };
  if (type === 'table') { const r = body.split('|').map(x => x.split(',').map(y => y.trim())); return { type, head: r[0], rows: r.slice(1) }; }
  if (type === 'triple') return { type, rows: body.split(';').map(x => x.split('|').map(y => y.trim())) };
  if (type === 'seq') { const p = body.split('|'); const actors = p[0].split(',').map(x => x.trim());
    return { type, actors, msgs: p.slice(1).map(m => { const k = m.indexOf('>'); const from = m.slice(0, k).trim(), rest = m.slice(k + 1); const to = actors.filter(a => rest.startsWith(a)).sort((x, y) => y.length - x.length)[0]; return { from, to, t: rest.slice(to.length).trim() }; }) }; }
  if (type === 'gauge') { const p = body.split('|').map(x => x.trim()); return { type, title: p[0], zones: p.slice(1), at: +extra }; }
  return { type, nodes: body.split('|').map(node) }; // hub, stack, steps, pyr, tree, venn
}
