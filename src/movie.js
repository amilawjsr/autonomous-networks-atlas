// Plays the short animated story of an idea. Every scene ends in a still picture that makes sense without motion.
import { esc, ic } from './diagram.js';
const still = matchMedia('(prefers-reduced-motion:reduce)');
const eyes = (a, b, y, r = 3.4) => `<g class="eye"><circle cx="${a}" cy="${y}" r="${r}" fill="#22201f"/><circle cx="${b}" cy="${y}" r="${r}" fill="#22201f"/></g>`;
const svg = b => `<svg class="face" viewBox="0 0 100 100" aria-hidden="true">${b}</svg>`;
const FACE = {
  maya: svg(`<rect width="100" height="100" fill="#FFD9C2"/><circle cx="50" cy="15" r="13" fill="#3a2320"/><path d="M20 58C14 18 86 18 80 58L82 76H18Z" fill="#3a2320"/><path d="M18 100C20 80 36 78 50 78S80 80 82 100Z" fill="#E4572E"/><path d="M36 80H64V100H36Z" fill="#fff"/><rect x="42" y="66" width="16" height="17" rx="7" fill="#b9744f"/><ellipse cx="50" cy="52" rx="22" ry="25" fill="#cf8a62"/><path d="M27 48C30 27 48 29 56 32C66 34 72 38 73 48C64 45 58 41 54 37C48 43 36 46 27 48Z" fill="#3a2320"/>${eyes(41, 59, 53)}<circle cx="35" cy="62" r="4" fill="#e2715a" opacity=".55"/><circle cx="65" cy="62" r="4" fill="#e2715a" opacity=".55"/><path class="mou" d="M42 65Q50 73 58 65Z" fill="#fff" stroke="#7a2e22" stroke-width="2" stroke-linejoin="round"/>`),
  sam: svg(`<rect width="100" height="100" fill="#CFE6F5"/><path d="M14 100C16 80 34 79 50 79S84 80 86 100Z" fill="#1f5f8b"/><path d="M30 82L38 100M70 82L62 100" stroke="#FFC83D" stroke-width="6"/><rect x="42" y="68" width="16" height="16" rx="7" fill="#dba27c"/><ellipse cx="50" cy="55" rx="22" ry="24" fill="#f0bd97"/><path d="M27 44C25 18 75 18 73 44Z" fill="#FFC83D"/><rect x="21" y="41" width="58" height="7" rx="3.5" fill="#e0a61c"/><rect x="45" y="20" width="10" height="21" rx="4" fill="#e0a61c"/>${eyes(41, 59, 57)}<path d="M36 51H45M55 51H64" stroke="#6b4a2f" stroke-width="2.6" stroke-linecap="round"/><path class="mou" d="M43 68Q50 74 57 68Z" fill="#fff" stroke="#7a3f28" stroke-width="2" stroke-linejoin="round"/>`),
  robo: svg(`<rect width="100" height="100" fill="#D8F3EA"/><path d="M50 24V12" stroke="#14534c" stroke-width="4"/><circle class="ant" cx="50" cy="11" r="6" fill="#E4572E"/><rect x="28" y="80" width="44" height="30" rx="9" fill="#14534c"/><rect x="10" y="44" width="10" height="18" rx="4" fill="#14534c"/><rect x="80" y="44" width="10" height="18" rx="4" fill="#14534c"/><rect x="18" y="24" width="64" height="54" rx="18" fill="#2a9d8f"/><rect x="26" y="34" width="48" height="34" rx="13" fill="#0c2b28"/><g class="eye"><circle cx="40" cy="48" r="6" fill="#9ff5e1"/><circle cx="60" cy="48" r="6" fill="#9ff5e1"/></g><path class="mou" d="M42 58Q50 64 58 58" fill="none" stroke="#9ff5e1" stroke-width="3" stroke-linecap="round"/>`),
};
export const face = n => FACE[n];
// A person of the cast gets a face, everything else an icon.
const pic = (i, t = '') => i === 'user' && /^Maya/.test(t) ? FACE.maya : i === 'hard-hat' && /Sam/.test(t) ? FACE.sam : i === 'robot' ? FACE.robo : ic(i);
const ob = ([i, t, on], x, y, d = 0, cls = '') => `<div class="ob ${cls}" style="left:${x}%;top:${y}%;--d:${d}s"><div><i>${pic(i, t)}</i>${t ? `<span>${esc(t)}</span>` : ''}</div></div>`;
const chip = ([i, t], d, cls = '') => `<div class="chp ${cls}" style="--d:${d}s"><i>${pic(i, t)}</i><span>${esc(t)}</span></div>`;
const mark = (ok, d = .6) => `<b class="mk ${ok ? 'y' : 'n'}" style="--d:${d}s">${ic(ok ? 'check' : 'x')}</b>`;
const line = p => `<svg class="ln2" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${p}</svg>`;
const row = (n, k, i) => { const r = n > 3 ? 2 : 1, per = Math.ceil(n / r), q = Math.floor(i / per), c = q ? n - per : per; return [((i % per) + .5) / c * 92 + 4, r === 1 ? 50 : q ? 76 : 27]; };
const V = {
  send: ([a, b, x]) => line('<path d="M27 43H73"/>') + ob(a, 14, 47) + ob(b, 86, 47, .15, 'hit') + `<div class="glab">${esc(x[1])}</div><div class="go2" style="--d:.5s"><i>${ic(x[0])}</i></div>`,
  block: ([a, b, x]) => line('<path d="M26 43H42"/>') + ob(a, 14, 47) + ob(b, 86, 47, .1, 'dim') + ob(x, 54, 47, .3, 'stopg') + '<div class="ball"></div>',
  swap: ([a, b]) => ob(a, 24, 50, 0, 'old') + `<div class="arw">${ic('arrow-fat-lines-right')}</div>` + ob(b, 76, 50, 1.1, 'new'),
  pick: l => l.map((x, i) => { const [p, y] = row(l.length, 1, i); return ob(x, p, y, i * .15, x[2] ? 'won' : 'lost'); }).join(''),
  pop: l => l.map((x, i) => { const [p, y] = row(l.length, 1, i); return ob(x, p, y, .1 + i * .55, 'wob'); }).join(''),
  tip: ([a, b]) => `<div class="beam"><div class="pan">${chip(a, .2)}</div><div class="pan hv">${chip(b, .2)}</div></div><div class="post"></div>`,
  ok: ([a]) => `<div class="solo"><i>${pic(...a)}${mark(1)}</i><span>${esc(a[1])}</span></div>`,
  no: ([a]) => `<div class="solo nope"><i>${pic(...a)}${mark(0)}</i><span>${esc(a[1])}</span></div>`,
  alert: ([a, b]) => `<div class="solo al ${b ? 'lft' : ''}"><i>${pic(...a)}<u></u><u></u></i><span>${esc(a[1])}</span></div>` + (b ? ob(b, 74, 48, .7, 'wob hot') : ''),
  say: ([a], t) => ob(a, 17, 54, 0, 'talk') + `<div class="bub" style="--d:.4s">${esc(t)}</div>`,
  think: ([a], t) => ob(a, 17, 54, 0, 'big1') + `<div class="bub th" style="--d:.4s">${esc(t)}<u></u><u></u></div>`,
  wait: ([a], t) => ob(a, 24, 50) + `<div class="clk"><u></u><u></u></div><div class="wt">${esc(t)}</div>`,
  loop: l => { const k = l.length; if (k === 1) return `<div class="solo sp"><i>${ic(l[0][0])}<em>${ic('arrows-clockwise')}</em></i><span>${esc(l[0][1])}</span></div>`;
    return '<div class="orb"></div>' + l.map((x, i) => { const a = (i / k + (k === 2 ? .75 : 0)) * 2 * Math.PI, s = `left:${50 + 36 * Math.sin(a)}%;top:${50 - 33 * Math.cos(a)}%;--d:${i * .15}s;--l:${.6 + i * .9}s;--t:${k * .9}s`; return `<div class="ob lp" style="${s}"><div><i>${pic(...x)}</i><span>${esc(x[1])}</span></div></div>`; }).join(''); },
  gauge: (_, t, p, v) => `<div class="gg"><b>${esc(t)}</b><div class="gtr"><i style="--p:${p}%"></i></div><span>${esc(v)}</span></div>`,
  nest: l => `<div class="nst">${l.reduceRight((inner, x, i) => `<div class="nb" style="--d:${i * .6}s">${`<b>${ic(x[0])}${esc(x[1])}</b>`}${inner}</div>`, '')}</div>`,
  in: ([a, ...l]) => `<div class="nst"><div class="nb"><b>${ic(a[0])}${esc(a[1])}</b><div class="kd">${l.map((x, i) => chip(x, .5 + i * .45)).join('')}</div></div></div>`,
  split: ([a, ...l]) => fan(a, l, 0), join: l => fan(l.at(-1), l.slice(0, -1), 1),
  stack: l => `<div class="stk">${l.map((x, i) => chip(x, (l.length - 1 - i) * .5)).join('')}</div>`,
  hide: ([a, b]) => ob(a, 50, 25, .8, 'wob') + `<div class="box">${chip(b, 0)}<div class="lid">${ic('eye-slash')}</div></div>`,
  many: ([a], t, n) => `<div class="mny" style="--c:${n > 8 ? 6 : n > 4 ? 5 : n}">${Array.from({ length: n }, (_, i) => `<i style="--d:${i * .12}s">${ic(a[0])}</i>`).join('')}</div><div class="mt2">${esc(t)}</div>`,
  climb: ([a], s, k) => { const n = s.length, w = 92 / n, h = i => 16 + i * (n > 4 ? 8 : 11); return s.map((x, i) => `<div class="stp ${i < k ? 'on' : ''}" style="left:${4 + i * w}%;width:${w - 1}%;height:${h(i)}%"><span>${esc(x)}</span></div>`).join('') + `<div class="cln">${esc(a[1])}</div><div class="clm ${n > 4 ? 'sml' : ''}" style="left:${4 + (k - .5) * w}%;bottom:${h(k - 1)}%;--fl:${4 + w / 2}%;--fb:${h(0)}%"><i>${pic(...a)}</i></div>`; },
  rise: ([a]) => bars(a, [22, 36, 52, 70, 90]), fall: ([a]) => bars(a, [90, 70, 52, 36, 22]),
  equals: (_, t) => `<div class="eq">${esc(t).split(/ (?=[+=])/).map((x, i) => `<span style="--d:${i * .7}s">${x}</span>`).join(' ')}</div>`,
};
const bars = (a, h) => `<div class="brs">${h.map((x, i) => `<i style="height:${x}%;--d:${i * .25}s"></i>`).join('')}</div>` + ob(a, 78, 50, .3);
const fan = (a, l, rev) => { const n = l.length, y = i => (i + .5) / n * 88 + 6, A = rev ? 82 : 18; return line(l.map((_, i) => rev ? `<path d="M52 ${y(i)}L72 44"/>` : `<path d="M28 44L48 ${y(i)}"/>`).join('')) + ob(a, A, 48, rev ? n * .4 + .3 : 0, rev ? 'wob hot' : '')
  + `<div class="fan ${rev ? 'rv' : ''}">${l.map((x, i) => chip(x, .3 + i * .4)).join('')}</div>`; };
export const sceneHtml = q => (V[q[0]] || V.pop)(q[2], q[3], q[4], q[5]);
export const movie = c => `<section class="mv" data-mv="${c.id}" aria-label="Animated story: ${esc(c.t)}"><div class="mbar">${c.X.s.map(() => '<i><u></u></i>').join('')}</div><div class="stage" aria-hidden="true"></div><p class="cap" aria-live="polite"></p>
  <div class="mctl"><button data-m="-1" aria-label="Previous scene">${ic('caret-left')}</button><button data-m="0" aria-label="Play or pause"></button><button data-m="1" aria-label="Next scene">${ic('caret-right')}</button></div></section>`;
const time = q => 2400 + q[1].split(' ').length * 260; // time to watch, then to read calmly
export function wire(root, byId) {
  for (const el of root.querySelectorAll('section[data-mv]')) { const it = byId[el.dataset.mv]; if (!it) continue; const s = it.X.s, st = el.querySelector('.stage'), cap = el.querySelector('.cap'), seg = [...el.querySelectorAll('.mbar i')], pb = el.querySelector('[data-m="0"]'); let i = 0, on = false, T = 0, held = false;
    const face = () => { const end = !on && i === s.length - 1 && el.dataset.end; pb.innerHTML = ic(on ? 'pause' : end ? 'arrow-counter-clockwise' : 'play') + `<span>${on ? 'Pause' : end ? 'Again' : 'Play'}</span>`; el.classList.toggle('paused', !on && !still.matches && !el.dataset.end); };
    const show = () => { clearTimeout(T); st.innerHTML = `<div class="sc v-${s[i][0]}">${sceneHtml(s[i])}</div>`; cap.textContent = s[i][1]; seg.forEach((e, k) => { e.className = k < i ? 'past' : k === i ? 'now' : ''; e.style.setProperty('--dur', time(s[i]) + 'ms'); }); if (on) T = setTimeout(next, time(s[i])); face(); };
    const next = () => { if (!el.isConnected) return; if (i < s.length - 1) { i++; if (i === s.length - 1 && !on) el.dataset.end = 1; show(); } else { on = false; el.dataset.end = 1; face(); } };
    const play = () => { if (el.dataset.end) { delete el.dataset.end; i = 0; } on = true; show(); };
    const pause = () => { on = false; clearTimeout(T); face(); };
    pb.onclick = () => on ? pause() : play(); el.querySelector('[data-m="1"]').onclick = () => { on = false; next(); }; el.querySelector('[data-m="-1"]').onclick = () => { on = false; delete el.dataset.end; i = Math.max(0, i - 1); show(); };
    show(); let first = true;
    if (!still.matches) new IntersectionObserver((e, o) => { if (!el.isConnected) return o.disconnect(); if (e[0].isIntersecting) { if (first || held) { first = held = false; play(); } } else if (on) { pause(); held = true; } }, { threshold: .55 }).observe(el); }
  watch(root);
}
// Pictures are always visible. They only start to move while they are on the screen.
export function watch(root) { const io = new IntersectionObserver(e => e.forEach(x => { if (!x.target.isConnected) return io.unobserve(x.target); x.target.classList.toggle('live', x.isIntersecting); if (x.isIntersecting) x.target.classList.add('seen'); }), { threshold: .15 }); root.querySelectorAll('.dia,.exs li').forEach(e => io.observe(e)); }
