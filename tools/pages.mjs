// Makes a plain page for each trek, which search engines can read and which works without 3D: node tools/pages.mjs OUT https://address/
// Words come from pages/content.mjs and src/treks.js; lengths, climbs and heights are measured on the trek files. Also writes sitemap.xml.
import fs from 'fs'; import path from 'path'; import { createHash } from 'crypto'; import { fileURLToPath } from 'url'; import assert from 'assert';
import { openPack } from '../src/pack.js'; import { makeTrail } from '../src/trail.js'; import { TREKS } from '../src/treks.js'; import { FACTS } from '../src/advice.js'; import { LODGES } from '../src/lodges.js'; import { CODE } from '../src/count.js'; import * as GUIDE from '../src/guide.js'; import { PAGES, TEXT, UI, SRC, READ } from '../pages/content.mjs';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), [, , OUT, URL_] = process.argv; assert(URL_ && URL_.startsWith('https://') && URL_.endsWith('/'), 'node tools/pages.mjs OUT https://address/');
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'), put = (f, b) => { f = path.join(OUT, f); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, b); }, tag = (b) => createHash('sha256').update(b).digest('hex').slice(0, 8);
const FT = 3.28084, near = (v, k) => Math.round(v / k) * k, LOC = { en: 'en', fr: 'fr', de: 'de' }; const nums = (lang) => { const n = (v, d = 0) => new Intl.NumberFormat(LOC[lang], { maximumFractionDigits: d }).format(v), us = lang === 'en'; return { n, m: (v, k = 1) => n(near(v, k)) + ' m' + (us ? ` (${n(near(v * FT, k > 1 ? 50 : 10))} ft)` : ''), km: (v) => n(near(v / 100, 1) / 10, 1) + ' km' + (us ? ` (${n(near(v / 1609.344, .1), 1)} miles)` : '') }; };
const css = fs.readFileSync(path.join(root, 'pages/pages.css')); const cssName = `pages.css?v=${tag(css)}`; put('pages.css', css);
const pics = new Map(); for (const f of fs.readdirSync(path.join(root, 'pages/img'))) { const b = fs.readFileSync(path.join(root, 'pages/img', f)); put('img/' + f, b); pics.set(f, tag(b)); } const pic = (f) => { assert(pics.has(f), 'no picture ' + f); return `img/${f}?v=${pics.get(f)}`; };
async function measure(T, F) {
  const b = fs.readFileSync(path.join(root, T.file)), pack = await openPack(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)), trail = makeTrail(pack), places = pack.head.places, y = (s) => trail.at(s, {}).y, climb = (a, b_) => { let t = 0, p = y(a); for (let s = a + 20; s <= b_; s += 20) { const q = y(s); if (q > p) t += q - p; p = q; } return t; };
  let a = 0; const days = T.days.map((d, i) => { const p = places.find((q) => q.n === d.to), e = i === T.days.length - 1 ? trail.length : p.s, o = { ...d, from: i ? T.days[i - 1].to : places[0].n, far: e - a, up: climb(a, e), bed: y(e), s: e }; a = e; return o; }); return { trail, places: places.map((p) => ({ n: p.n, s: p.s, y: p.n === F.where || F.where === 'base camp' && p.n === T.days.at(-1).to ? F.top : y(p.s) })), days, y, climb: days.reduce((t, d) => t + d.up, 0) };
}
// the height of the path as a drawing with real text in it
function profile(M, N, label) {
  const W = 960, H = 300, L = 8, R = 8, B = 46, top = 64, ys = Array.from({ length: 321 }, (_, i) => M.y(M.trail.length * i / 320)), lo = Math.min(...ys), hi = Math.max(...ys), X = (s) => L + (W - L - R) * s / M.trail.length, Y = (v) => H - B - (H - B - top) * (v - lo) / (hi - lo) * .97 - 4, pts = ys.map((v, i) => `${X(M.trail.length * i / 320).toFixed(1)},${Y(v).toFixed(1)}`).join(' '), stops = [{ n: M.places[0].n, s: 0, bed: M.y(0) }, ...M.days.map((d) => ({ n: d.to, s: d.s, bed: M.places.find((p) => p.n === d.to).y }))]; const peak = M.places.reduce((a, p) => (p.y > a.y ? p : a)); if (!stops.some((q) => q.n === peak.n)) stops.push({ n: peak.n, s: peak.s, bed: peak.y });
  let t = ''; const used = []; for (const q of [...stops].sort((a, b) => b.bed - a.bed)) { const x = X(q.s), w = Math.max(q.n.length, 7) * 4.1, cx = Math.min(W - w - 4, Math.max(w + 4, x)); let y = Y(q.bed) - 34; while (used.some((u) => Math.abs(u.x - cx) < u.w + w && Math.abs(u.y - y) < 33)) y -= 33; if (y < 12) continue; used.push({ x: cx, y, w }); t += `<line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${(y + 19).toFixed(1)}" y2="${Y(q.bed).toFixed(1)}"/><text x="${cx.toFixed(1)}" y="${y.toFixed(1)}"><tspan class="n">${esc(q.n)}</tspan><tspan x="${cx.toFixed(1)}" dy="14">${N.n(near(q.bed, 10) === near(M.y(q.s), 10) ? near(q.bed, 10) : q.bed)} m</tspan></text>`; }
  const mark = [0, .25, .5, .75, 1].map((k) => { const s = M.trail.length * k; return `<text class="k" x="${X(s).toFixed(0)}" y="${H - 14}" text-anchor="${k === 0 ? 'start' : k === 1 ? 'end' : 'middle'}">${N.n(Math.round(s / 1000))} km</text>`; }).join(''); return `<div class="wide"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}"><polygon points="${X(0)},${H - B + 6} ${pts} ${X(M.trail.length)},${H - B + 6}"/><polyline points="${pts}"/>${t}${mark}</svg></div>`;
}
const memo = new Map(), dirty = [];
for (const P of PAGES) {
  const T = TREKS.find((t) => t.id === P.trek), M = memo.get(P.trek) || await measure(T, FACTS[P.trek]); memo.set(P.trek, M); const C = TEXT[P.lang][P.trek], U = UI[P.lang], N = nums(P.lang), F = FACTS[P.trek], up = '../'.repeat(P.slug.split('/').length), here = URL_ + P.slug + '/', go = (s) => `${up}#trek=${P.trek}${s === undefined ? '' : '&amp;at=' + Math.round(s)}`, h = (t) => `<h2>${esc(t)}</h2>`, ps = (l) => l.map((t) => `<p>${esc(t)}</p>`).join('\n'), cite = (...ids) => `<small class="src">${ids.map((i) => `<a href="${SRC[i][1]}">${esc(SRC[i][0])}</a>`).join(', ')}</small>`;
  for (const [f] of C.pics) { pic(f + '.jpg'); pic(f + '-s.jpg'); } const img = ([f, alt]) => `<figure><img src="${up}${pic(f + '.jpg')}" srcset="${up}${pic(f + '-s.jpg')} 800w, ${up}${pic(f + '.jpg')} 1600w" sizes="(max-width:760px) 100vw, 720px" width="1600" height="900" alt="${esc(alt)}" loading="lazy"><figcaption>${esc(alt)}</figcaption></figure>`;
  const notes = C.notes || T.days.map((d) => d.note), manners = C.manners || GUIDE.linesFor(P.trek).filter((l) => l.at && l.kind === 'custom').map((l) => [l.at, GUIDE.sayOf(l, {})]); assert.equal(notes.length, M.days.length); assert(!/~/.test(JSON.stringify(manners)));
  const same = PAGES.filter((q) => q.trek === P.trek), alts = same.length > 1 ? same.map((q) => `<link rel="alternate" hreflang="${q.lang}" href="${URL_}${q.slug}/">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${URL_}${same[0].slug}/">` : '', langs = same.length > 1 ? `<nav class="langs">${same.map((q) => (q === P ? `<b>${{ en: 'English', fr: 'Français', de: 'Deutsch' }[q.lang]}</b>` : `<a href="${up}${q.slug}/" hreflang="${q.lang}" lang="${q.lang}">${{ en: 'English', fr: 'Français', de: 'Deutsch' }[q.lang]}</a>`)).join(' ')}</nav>` : '';
  const facts = [[U.f.length, N.km(M.trail.length)], [U.f.days, M.days.length], [U.f.climb, N.m(M.climb, 50)], [U.f.hours, `${N.n(F.hours, 1)} ${U.hours}`], [U.f.top, `${N.m(F.top)}, ${F.where === 'base camp' ? T.days.at(-1).to : F.where}`], [U.f.bed, N.m(F.bed, 10)]], lodge = C.lodgeText || `The app shows ${C.lodges} lodges whose names are on public maps. ${T.counted ? 'The Khumbu municipality counted its lodges in 2025, and the app shows that number next to ours, village by village.' : T.inns} A name here doesn't mean that the lodge is open or recommended.`, body = `<header><img src="${up}${pic(C.pics[0][0] + '.jpg')}" srcset="${up}${pic(C.pics[0][0] + '-s.jpg')} 800w, ${up}${pic(C.pics[0][0] + '.jpg')} 1600w" sizes="(max-width:700px) 800px, 100vw" width="1600" height="900" alt="${esc(C.pics[0][1])}" fetchpriority="high"><div><a class="home" href="${up}">${U.site}</a>${langs}<h1>${esc(C.h1)}</h1><p><a class="walk" href="${go()}">${esc(U.walk)}</a><span>${esc(U.free)}</span></p></div></header>
<main>
${ps(C.intro)}
${h(U.facts)}
<dl>${facts.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
${h(U.profile)}
${profile(M, N, `${C.h1}: ${U.profile}`)}
${img(C.pics[1])}
${h(U.days)}
<table class="days"><thead><tr><th>${U.day}</th><th></th><th>${U.far}</th><th>${U.up}</th><th>${U.sleep}</th></tr></thead><tbody>
${M.days.map((d, i) => `<tr><th>${i + 1}</th><td><b>${esc(d.from)} ${P.lang === 'fr' ? 'à' : P.lang === 'de' ? 'bis' : 'to'} ${esc(d.to)}</b><br>${esc(notes[i])}</td><td data-l="${U.far}">${N.km(d.far)}</td><td data-l="${U.up}">${N.m(d.up, 50)}</td><td data-l="${U.sleep}">${i === M.days.length - 1 && T.after ? '' : N.m(d.bed, 10)}</td></tr>`).join('\n')}
</tbody></table>
${img(C.pics[2])}
${h(U.real)}
${ps([C.real])}
${h(U.when)}
${ps([C.when])}
${P.trek === 'everest' ? cite('snp') : P.trek === 'manaslu' ? cite('manaslu', 'flood') : P.trek === 'annapurna' ? cite('slide') : ''}
${img(C.pics[3])}
${h(U.permits)}
${ps(C.rules)}
<div class="wide"><table class="fees"><thead><tr>${U.pay.map((t) => `<th>${esc(t)}</th>`).join('')}</tr></thead><tbody>${C.fees.map((r) => `<tr><th>${esc(r[0])}</th><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody></table></div>
${ps([C.feeNote])}
${cite(...C.src.filter((i) => ['solo', 'imm', 'ntnc', 'snp', 'khumbu', 'tims'].includes(i)))}
${h(U.high)}
<ul>${C.high.map((t) => `<li>${esc(t)}</li>`).join('\n')}</ul>
${cite('hra', 'cdc')}
${h(U.manners)}
<ul>${manners.map(([a, t]) => `<li><b>${esc(a)}:</b> ${esc(t)}</li>`).join('\n')}</ul>
${cite('code', 'rough')}
${img(C.pics[4])}
${h(U.lodges)}
${ps([lodge])}
${h(U.places)}
<p>${esc(U.placesIntro)}</p>
<ul class="places">${M.places.map((p) => `<li><a href="${go(p.s)}">${esc(p.n)}</a> ${N.n(near(p.y, 10))} m</li>`).join('')}</ul>
<p class="again"><a class="walk" href="${go()}">${esc(U.walk)}</a></p>
${h(U.more)}
<ul class="places">${PAGES.filter((q) => q.lang === 'en' && q.trek !== P.trek).map((q) => `<li><a href="${up}${q.slug}/" hreflang="en">${esc(TEXT.en[q.trek].h1)}</a></li>`).join('')}</ul>
</main>
<footer><h2>${esc(U.source)}</h2><p>${esc(U.data)}</p><p>${esc(U.readOn)} ${READ[P.lang]}. ${esc(U.warn)}</p><p>${esc(U.pic)}</p><p>${esc(U.credits)} ${esc(U.all)}</p>${CODE ? `<p>${esc(U.count)} <button type="button" id="nocount" data-off="${esc(U.off)}" data-on="${esc(U.on)}"></button></p>` : ''}<p><a href="https://utsabpant.com/">${esc(U.made)}</a></p></footer>${CODE ? `\n<script type="module">import{count,notice}from'${up}src/count.js?v=${tag(fs.readFileSync(path.join(root, 'src/count.js')))}';count(location.pathname,document.title);const b=document.querySelector('#nocount');notice(b.parentNode,b)</script>` : ''}`;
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
<meta property="og:type" content="article"><meta property="og:site_name" content="Himal Walk"><meta property="og:title" content="${esc(C.title)}"><meta property="og:description" content="${esc(C.desc)}"><meta property="og:url" content="${here}"><meta property="og:image" content="${URL_}${share}"><meta property="og:image:width" content="1600"><meta property="og:image:height" content="900"><meta property="og:image:alt" content="${esc(C.pics[0][1])}"><meta property="og:locale" content="${{ en: 'en_US', fr: 'fr_FR', de: 'de_DE' }[P.lang]}">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#4a101b">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%234a101b'/%3E%3Cpath d='M3 25 12 9l5 8 3-4 9 12z' fill='%23fff3dc'/%3E%3Ccircle cx='24' cy='8' r='3' fill='%23f2a516'/%3E%3C/svg%3E">
<link rel="stylesheet" href="${up}${cssName}">
<script type="application/ld+json">${crumbs}</script>
</head>
<body>
${body}
</body>
</html>
`); dirty.push(here);
}
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[URL_, ...dirty].map((u) => `<url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(dirty.length, 'trek pages', pics.size, 'pictures');
