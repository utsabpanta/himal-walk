// Makes a plain page for each trek, which search engines can read and which works without 3D: node tools/pages.mjs OUT https://address/
// Words come from pages/content.mjs and src/treks.js; lengths, climbs and heights are measured on the trek files. Also writes sitemap.xml. Run tools/site.py into the same folder first.
import fs from 'fs'; import path from 'path'; import { createHash } from 'crypto'; import { fileURLToPath } from 'url'; import assert from 'assert';
import { openPack } from '../src/pack.js'; import { makeTrail } from '../src/trail.js'; import { TREKS } from '../src/treks.js'; import { FACTS } from '../src/advice.js'; import { LODGES } from '../src/lodges.js'; import { CODE } from '../src/count.js'; import * as GUIDE from '../src/guide.js'; import { PAGES, TEXT, UI, SRC, READ, UPDATED, PUBLISHED, COP } from '../pages/content.mjs';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), [, , OUT, URL_] = process.argv; assert(URL_ && URL_.startsWith('https://') && URL_.endsWith('/'), 'node tools/pages.mjs OUT https://address/');
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/(\d) (m|km|ft|miles|NPR)\b/g, '$1\u00a0$2').replace(/NPR (\d)/g, 'NPR\u00a0$1'), put = (f, b) => { f = path.join(OUT, f); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, b); }, tag = (b) => createHash('sha256').update(b).digest('hex').slice(0, 8);
// words with links in them, [like this](https://...); {cop} is the sentence that the Copernicus licence asks for. Links to pages in English say so on the French and German pages
const rich = (t, lang) => esc(t).replace(/\[([^\]]+)\]\((https:[^)]+)\)/g, (_, a, u) => `<a href="${u}">${a}</a>`).replace('{cop}', () => (lang === 'en' ? COP : `<span lang="en">${COP}</span>`));
const FT = 3.28084, near = (v, k) => Math.round(v / k) * k, LOC = { en: 'en', fr: 'fr', de: 'de' }; const nums = (lang) => { const n = (v, d = 0) => new Intl.NumberFormat(LOC[lang], { maximumFractionDigits: d }).format(v), us = lang === 'en'; return { n, m: (v, k = 1) => n(near(v, k)) + '\u00a0m' + (us ? ` (${n(near(v * FT, k > 1 ? 50 : 10))}\u00a0ft)` : ''), km: (v) => n(near(v / 100, 1) / 10, 1) + '\u00a0km' + (us ? ` (${n(near(v / 1609.344, .1), 1)}\u00a0miles)` : '') }; };
const css = fs.readFileSync(path.join(root, 'pages/pages.css')); for (const q of fs.readdirSync(OUT)) if (/^pages\.\w+\.css$/.test(q)) fs.rmSync(path.join(OUT, q)); const cssName = `pages.${tag(css)}.css`; put(cssName, css); put('pages.css', css); const own = fs.readdirSync(path.join(OUT, 'a')); assert.equal(own.length, 1, 'run tools/site.py first');
const pics = new Map(); for (const f of fs.readdirSync(path.join(root, 'pages/img'))) { const b = fs.readFileSync(path.join(root, 'pages/img', f)); put('img/' + f, b); pics.set(f, tag(b)); } const pic = (f) => { assert(pics.has(f), 'no picture ' + f); return `img/${f}?v=${pics.get(f)}`; };
async function measure(T) {
  const b = fs.readFileSync(path.join(root, T.file)), pack = await openPack(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)), trail = makeTrail(pack), P = PUBLISHED[T.id], y = (s) => trail.at(s, {}).y, climb = (a, b_) => { let t = 0, p = y(a); for (let s = a + 20; s <= b_; s += 20) { const q = y(s); if (q > p) t += q - p; p = q; } return t; };
  // one height for each place, the same everywhere on the page: the published one, or the measured one to the nearest 10 m
  for (const n in P) assert(pack.head.places.some((q) => q.n === n), n); const places = pack.head.places.map((p) => ({ n: p.n, s: p.s, y: P[p.n] || near(y(p.s), 10) }));
  let a = 0; const days = T.days.map((d, i) => { const p = places.find((q) => q.n === d.to), last = i === T.days.length - 1, e = last ? trail.length : p.s, o = { ...d, from: i ? T.days[i - 1].to : places[0].n, far: e - a, up: climb(a, e), bed: last && T.after ? null : p.y, s: e }; a = e; return o; }); days.forEach((d, i) => { d.more = i && d.bed !== null ? d.bed - days[i - 1].bed : null; d.fast = d.more > 500 && d.bed > 3000; }); return { trail, places, days, y, climb: days.reduce((t, d) => t + d.up, 0), top: places.reduce((q, p) => (p.y > q.y ? p : q)), bed: Math.max(...days.map((d) => d.bed)) };
}
// the height of the path as a drawing with real text in it: a wide one with every night, and a narrow one for phones with the start, the top and the end
function profile(M, N, label, small) {
  const W = small ? 360 : 720, H = small ? 260 : 380, f = small ? 15 : 14, B = 34, top = small ? 104 : 132, L = 4, ys = Array.from({ length: 321 }, (_, i) => M.y(M.trail.length * i / 320)), lo = Math.min(...ys), hi = Math.max(...ys), X = (s) => L + (W - 2 * L) * s / M.trail.length, Y = (v) => H - B - 6 - (H - B - top) * (v - lo) / (hi - lo), pts = ys.map((v, i) => `${X(M.trail.length * i / 320).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
  const all = [M.places[0], ...M.days.map((d) => M.places.find((p) => p.n === d.to)), M.top], stops = all.filter((q, i) => all.indexOf(q) === i && (!small || [all[0], M.top, all[M.days.length]].includes(q)));
  let t = ''; const used = []; for (const q of [...stops].sort((a, b) => (b === M.top) - (a === M.top) || b.y - a.y)) { const x = X(q.s), w = Math.max(q.n.length, 7) * f * .29, cx = Math.min(W - w - 2, Math.max(w + 2, x)), Yq = Y(M.y(q.s)); let y = Math.min(...ys.filter((_, i) => Math.abs(X(M.trail.length * i / 320) - cx) < w).map(Y)) - f * 1.6;   // clear of the hills on both sides
    while (used.some((u) => Math.abs(u.x - cx) < u.w + w && Math.abs(u.y - y) < f * 2.35)) y -= f * .6; if (y < f) { assert(!small, 'no room for ' + q.n); continue; } used.push({ x: cx, y, w }); t += `<line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${(y + f * 1.35).toFixed(1)}" y2="${Yq.toFixed(1)}"/><text text-anchor="middle" x="${cx.toFixed(1)}" y="${y.toFixed(1)}"><tspan class="n">${esc(q.n)}</tspan><tspan x="${cx.toFixed(1)}" dy="${f * 1.1}">${N.n(q.y)} m</tspan></text>`; }
  const mark = (small ? [0, .5, 1] : [0, .25, .5, .75, 1]).map((k) => { const s = M.trail.length * k; return `<text class="k" x="${X(s).toFixed(0)}" y="${H - 8}" text-anchor="${k === 0 ? 'start' : k === 1 ? 'end' : 'middle'}">${N.n(Math.round(s / 1000))} km</text>`; }).join(''); return `<svg class="${small ? 'narrow' : 'broad'}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}"><polygon points="${X(0)},${H - B} ${pts} ${X(M.trail.length)},${H - B}"/><polyline points="${pts}"/>${t}${mark}</svg>`;
}
const memo = new Map(), dirty = [];
for (const P of PAGES) {
  const T = TREKS.find((t) => t.id === P.trek), M = memo.get(P.trek) || await measure(T); memo.set(P.trek, M); const C = TEXT[P.lang][P.trek], U = UI[P.lang], N = nums(P.lang), F = FACTS[P.trek], up = '../'.repeat(P.slug.split('/').length), here = URL_ + P.slug + '/', go = (s) => `${up}#trek=${P.trek}${s === undefined ? '' : '&amp;at=' + Math.round(s)}`, h = (t) => `<h2>${esc(t)}</h2>`, ps = (l) => l.map((t) => `<p>${esc(t)}</p>`).join('\n'), en = P.lang === 'en' ? '' : ' hreflang="en" lang="en"', cite = (ids = []) => (ids.length ? `<small class="src">${ids.map((i) => { assert(SRC[i], 'no source ' + i); return `<a href="${SRC[i][1]}"${en}>${esc(SRC[i][0])}</a>`; }).join(', ')}</small>` : ''), say = (t) => rich(t, P.lang);
  const set = (f, sizes) => `src="${up}${pic(f + '-m.jpg')}" srcset="${up}${pic(f + '-s.jpg')} 800w, ${up}${pic(f + '-m.jpg')} 1200w, ${up}${pic(f + '.jpg')} 1600w" sizes="${sizes}" width="1600" height="900"`, img = ([f, words, alt]) => `<figure><img ${set(f, '(max-width:760px) 100vw, 720px')} alt="${esc(alt)}" loading="lazy"><figcaption>${esc(words)}</figcaption></figure>`;
  const notes = C.notes || T.days.map((d) => d.note), manners = C.manners || GUIDE.linesFor(P.trek).filter((l) => l.at && l.kind === 'custom').map((l) => [l.at, GUIDE.sayOf(l, {})]); assert.equal(notes.length, M.days.length); assert(!/~/.test(JSON.stringify(manners)));
  const same = PAGES.filter((q) => q.trek === P.trek), alts = same.length > 1 ? same.map((q) => `<link rel="alternate" hreflang="${q.lang}" href="${URL_}${q.slug}/">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${URL_}${same[0].slug}/">` : '', langs = same.length > 1 ? `<nav class="langs">${same.map((q) => (q === P ? `<b>${{ en: 'English', fr: 'Français', de: 'Deutsch' }[q.lang]}</b>` : `<a href="${up}${q.slug}/" hreflang="${q.lang}" lang="${q.lang}">${{ en: 'English', fr: 'Français', de: 'Deutsch' }[q.lang]}</a>`)).join(' ')}</nav>` : '';
  const facts = [[U.f.length, N.km(M.trail.length)], [U.f.days, M.days.length], [U.f.climb, N.m(M.climb, 50)], [U.f.hours, `${N.n(F.hours, 1)} ${U.hours}`], [U.f.top, `${N.m(M.top.y)}, ${M.top.n}`], [U.f.bed, N.m(M.bed)]], lodge = C.lodgeText?.replace('{n}', LODGES[P.trek].length) || `The app shows ${LODGES[P.trek].length} lodges whose names are on public maps. ${T.counted ? 'The Khumbu municipality counted its lodges in 2025, and the app shows that number next to ours, village by village.' : T.inns} A name here doesn't mean that the lodge is open or recommended.`, body = `<header><img ${set(C.pics[0][0], '(max-width:700px) 600px, 100vw')} alt="${esc(C.pics[0][2])}" fetchpriority="high"><div><a class="home" href="${up}">${U.site}</a>${langs}<h1>${esc(C.h1)}</h1><p><a class="walk" href="${go()}">${esc(U.walk)}</a><span>${esc(U.free)}</span></p></div></header>
<main>
${U.native ? `<p class="note">${say(U.native)}</p>\n` : ''}${ps(C.intro)}
${cite(C.introSrc)}
${h(U.facts)}
<dl>${facts.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
${h(U.profile)}
${[false, true].map((small) => profile(M, N, U.line(M.places[0].n, N.m(M.places[0].y), M.top === M.places.at(-1) ? '' : M.top.n, N.m(M.top.y), M.days.findIndex((d) => d.s >= M.top.s) + 1, M.places.at(-1).n, N.m(M.places.at(-1).y), N.km(M.trail.length)), small)).join('')}
${img(C.pics[1])}
${h(U.days)}
<table class="days" role="table"><thead><tr>${[U.day, U.way, U.far, U.up, U.sleep, U.night].map((t) => `<th scope="col">${esc(t)}</th>`).join('')}</tr></thead><tbody role="rowgroup">
${M.days.map((d, i) => `<tr role="row"><th scope="row" role="rowheader">${i + 1}</th><td role="cell"><b>${esc(d.from)} ${P.lang === 'fr' ? 'à' : P.lang === 'de' ? 'bis' : 'to'} ${esc(d.to)}</b><br>${esc(notes[i])}</td><td role="cell" data-l="${esc(U.far)}">${N.km(d.far)}</td><td role="cell" data-l="${esc(U.up)}">${N.m(d.up, 50)}</td><td role="cell" data-l="${esc(U.sleep)}">${d.bed === null ? '' : N.m(d.bed)}</td><td role="cell" data-l="${esc(U.night)}">${d.more === null ? '' : `${d.fast ? '<strong>' : ''}${d.more < 0 ? '−' : '+'}${N.m(Math.abs(d.more))}${d.fast ? '</strong>' : ''}`}</td></tr>`).join('\n')}
</tbody></table>
${M.days.some((d) => d.fast) ? `<p class="note">${esc(U.bold)}</p>` : ''}
<p class="warn">${esc(C.sleep || T.ready.sleep.replace(/([\d,]+) m\b/g, (a, v) => `${a} (${N.n(near(v.replace(/,/g, '') * FT, 50))} ft)`))}</p>
${cite(['hra', 'hra2', 'cdc', ...(C.sleepSrc || [])])}
${img(C.pics[2])}
${h(U.real)}
${ps([C.real, ...(C.plane ? [C.plane] : []), U.insure])}
${cite(C.realSrc)}
${h(U.when)}
${ps([C.when, ...(C.now || [])])}
${cite(C.whenSrc)}
${img(C.pics[3])}
${h(U.permits)}
${ps(C.rules)}
<table class="fees"><thead><tr>${U.pay.map((t) => `<th scope="col">${esc(t)}</th>`).join('')}</tr></thead><tbody>${C.fees.map((r) => `<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td><td>${esc(r[2] || U.ask)}</td></tr>`).join('')}</tbody></table>
${ps([C.feeNote])}
${cite(C.feeSrc)}
${h(U.high)}
<ul>${C.high.map((t) => `<li>${esc(t)}</li>`).join('\n')}</ul>
${cite(['hra', 'hra2', 'cdc'])}
${h(U.manners)}
<ul>${manners.map(([a, t]) => `<li><b>${esc(a)}:</b> ${esc(t)}</li>`).join('\n')}</ul>
<p class="note">${say(U.unchecked)}</p>
${cite([...(C.customSrc || []), 'code', 'rough'])}
${img(C.pics[4])}
${h(U.lodges)}
${ps([lodge])}
${h(U.places)}
<p>${esc(U.placesIntro)}</p>
<ul class="places">${M.places.map((p) => `<li><a href="${go(p.s)}">${esc(p.n)}</a> ${N.n(p.y)}\u00a0m</li>`).join('')}</ul>
<p class="again"><a class="walk" href="${go()}">${esc(U.walk)}</a></p>
${h(U.more)}
<ul class="places">${PAGES.filter((q) => q.lang === 'en' && q.trek !== P.trek).map((q) => `<li><a href="${up}${q.slug}/"${en}>${esc(TEXT.en[q.trek].h1)}</a></li>`).join('')}</ul>
</main>
<footer><h2>${esc(U.source)}</h2><p>${esc(U.data)}</p><p>${esc(U.readOn)} ${READ[P.lang]}. ${esc(U.warn)}</p><p>${esc(U.pic)}</p><p>${say(U.credits)} ${esc(U.all)}</p>${CODE ? `<p>${esc(U.count)} <button type="button" id="nocount" data-off="${esc(U.off)}" data-on="${esc(U.on)}"></button></p>` : ''}<p><a href="https://utsabpant.com/">${esc(U.made)}</a></p></footer>${CODE ? `\n<script type="module">import{count,notice}from'${up}a/${own[0]}/count.js';count(location.pathname,document.title);const b=document.querySelector('#nocount');notice(b.parentNode,b)</script>` : ''}`;
  const share = pic(C.pics[0][0] + '.jpg'), crumbs = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Himal Walk', item: URL_ }, { '@type': 'ListItem', position: 2, name: C.h1, item: here }] }).replace(/</g, '\\u003c');
  put(`${P.slug}/index.html`, `<!DOCTYPE html>
<html lang="${P.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(C.title)} | Himal Walk</title>
<meta name="description" content="${esc(C.desc)}">
<link rel="canonical" href="${here}">
${alts}
<meta property="og:type" content="article"><meta property="og:site_name" content="Himal Walk"><meta property="og:title" content="${esc(C.title)}"><meta property="og:description" content="${esc(C.desc)}"><meta property="og:url" content="${here}"><meta property="og:image" content="${URL_}${share}"><meta property="og:image:width" content="1600"><meta property="og:image:height" content="900"><meta property="og:image:alt" content="${esc(C.pics[0][2])}"><meta property="og:locale" content="${{ en: 'en_US', fr: 'fr_FR', de: 'de_DE' }[P.lang]}">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#4a101b">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%234a101b'/%3E%3Cpath d='M3 25 12 9l5 8 3-4 9 12z' fill='%23fff3dc'/%3E%3Ccircle cx='24' cy='8' r='3' fill='%23f2a516'/%3E%3C/svg%3E">
<link rel="stylesheet" href="${up}${cssName}" onerror="this.onerror=null;this.href='${up}pages.css'">
<script type="application/ld+json">${crumbs}</script>
</head>
<body>
${body}
</body>
</html>
`); dirty.push(here);
}
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[URL_, ...dirty].map((u) => `<url><loc>${u}</loc><lastmod>${UPDATED}</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log(dirty.length, 'trek pages', pics.size, 'pictures');
