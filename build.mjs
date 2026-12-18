// Static site generator: node build.mjs  →  docs/
import { mkdirSync, rmSync, cpSync, writeFileSync, existsSync } from 'node:fs';
import { site, djs, artists, days, faq, practical } from './src/data.mjs';

const OUT = 'docs';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync('src/img', `${OUT}/img`, { recursive: true });
cpSync('src/fonts', `${OUT}/fonts`, { recursive: true });
cpSync('src/style.css', `${OUT}/style.css`);
cpSync('src/main.js', `${OUT}/main.js`);
writeFileSync(`${OUT}/.nojekyll`, '');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const FILLS = ['magenta', 'lime', 'orange', 'yellow', 'cyan', 'white', 'red'];
const fill = (i) => FILLS[i % FILLS.length];
const rot = (i, amp = 4) => (((i * 37) % 7) - 3) * (amp / 3);

// Starburst polygon for the TICKET button
const star = (() => {
  const n = 14, pts = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? 40 : 49, a = (Math.PI * i) / n;
    pts.push(`${(Math.sin(a) * r).toFixed(1)},${(-Math.cos(a) * r).toFixed(1)}`);
  }
  return pts.join(' ');
})();
const starSvg = (cls = '') =>
  `<svg class="star ${cls}" viewBox="-52 -52 104 104" aria-hidden="true"><polygon points="${star}"/></svg>`;

const ticketHref = site.ticketUrl || 'index.html#tickets';
const ticketExt = site.ticketUrl ? ' target="_blank" rel="noopener"' : '';

function header(current) {
  const link = (href, label, key, i) =>
    `<li><a class="nav-sticker c-${fill(i + 1)}${current === key ? ' is-current' : ''}" style="--r:${rot(i + 2, 5)}deg" href="${href}"${current === key ? ' aria-current="page"' : ''}>${label}</a></li>`;
  return `
<a class="skip" href="#main">Naar de inhoud</a>
<header class="top">
  <a class="logo" href="index.html" aria-label="Horst Festival, home"><img src="img/horst-yellow.webp" alt="Horst Festival" width="711" height="210"></a>
  <nav id="nav" class="nav" aria-label="Hoofdmenu">
    <ul>
      ${link('index.html', 'home', 'home', 0)}
      ${link('index.html#arts', 'arts', 'arts', 1)}
      ${link('index.html#music', 'music', 'music', 2)}
      ${link('index.html#practical', 'practical', 'practical', 3)}
      ${link('about.html', 'about', 'about', 4)}
    </ul>
  </nav>
  <button class="burger" aria-expanded="false" aria-controls="nav"><span class="burger-open">MENU</span><span class="burger-close">SLUIT</span></button>
  <a class="ticket" href="${ticketHref}"${ticketExt}>${starSvg()}<span>TICKET</span></a>
</header>`;
}

function footer() {
  return `
<footer class="foot">
  <img class="foot-logo" src="img/horst-trio.webp" alt="" width="465" height="531" loading="lazy">
  <div class="foot-card sticker-card" style="--r:-1.5deg">
    <p><strong>${esc(site.name)}</strong><br>${esc(site.datesLong)}<br>${esc(site.place)}</p>
    <p class="foot-links"><a href="timetable.html">Timetable</a> · <a href="faq.html">FAQ</a> · <a href="about.html">About</a> · <a href="index.html#practical">Practical</a></p>
    <p class="small">Schoolopdracht. Alle namen, uren en teksten met TODO zijn voorlopig.</p>
  </div>
</footer>`;
}

function page({ file, title, bg = 'green', current = '', body, desc }) {
  const html = `<!doctype html>
<html lang="nl" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="claude:search" content="Colourful sticker-style festival website for a fictional arts and music festival in May 2027. Browse the line-up, arts list, timetable, FAQ and practical info; stickers can be dragged around. Gradient backgrounds in green, purple-blue and red-orange with black outlined lettering.">
<meta name="description" content="${esc(desc || site.theme)}">
<meta name="theme-color" content="#73f5b6">
<link rel="icon" href="img/favicon.png">
<link rel="preload" href="fonts/archivo-latin-wdth-italic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css">
<script>document.documentElement.className='js'</script>
<script src="main.js" defer></script>
</head>
<body data-bg="${bg}">
<div class="bgs" aria-hidden="true"><div class="bg g-green"></div><div class="bg g-purple"></div><div class="bg g-red"></div></div>
${header(current)}
<main id="main">
${body}
</main>
${footer()}
</body>
</html>`;
  writeFileSync(`${OUT}/${file}`, html);
}

const img = (name, alt, w, h, extra = '') =>
  `<img src="img/${name}.webp" alt="${esc(alt)}" width="${w}" height="${h}" ${extra}>`;
const SIZES = {
  something: [1400, 502], 'is-almost': [1400, 472], 'and-many-more': [1400, 1297], objekt: [1400, 590],
  everything: [1400, 419], brodinski: [1400, 285], djrum: [1400, 527], dvs1: [1400, 583], 'eris-drew': [1400, 969],
};
const sti = (name, alt, cls = '', style = '', drag = true, loading = 'lazy') => {
  const [w, h] = SIZES[name] || [1000, 400];
  return `<img class="st ${cls}" ${drag ? 'data-drag' : ''} style="${style}" src="img/${name}.webp" alt="${esc(alt)}" width="${w}" height="${h}" loading="${loading}">`;
};
const heading = (text, color, tag = 'h2', extra = '') =>
  `<${tag} class="h-sticker fx reveal" style="--fill:var(--${color});--r:${extra || '-2deg'}"><span>${esc(text)}</span></${tag}>`;

// ───────────────────────── LANDING ─────────────────────────
const lineup = djs
  .map((d, i) => {
    const pos = {
      objekt: '--x:2%;--y:2%;--w:40%;--r:-4deg;--mw:68%;--ml:0%',
      brodinski: '--x:40%;--y:0%;--w:56%;--r:2.5deg;--mw:92%;--ml:6%',
      djrum: '--x:3%;--y:30%;--w:32%;--r:5deg;--mw:56%;--ml:38%',
      dvs1: '--x:34%;--y:27%;--w:30%;--r:-3deg;--mw:58%;--ml:2%',
      'eris-drew': '--x:62%;--y:24%;--w:36%;--r:3deg;--mw:70%;--ml:26%',
    }[d.slug];
    const inner = sti(d.sticker, d.name, 'inl', '', false);
    return d.page
      ? `<a class="lu reveal link-st" style="${pos}" href="${d.slug}.html" aria-label="${esc(d.name)}, meer info">${inner}<span class="lu-more">meer →</span></a>`
      : `<div class="lu reveal" style="${pos}">${inner}</div>`;
  })
  .join('\n');

const artistList = artists
  .map((a, i) => {
    const inner = `<span class="ar-name">${esc(a.name)}</span><span class="ar-note">${esc(a.note || a.work || '')}</span>${a.page ? '<span class="ar-go">→</span>' : ''}`;
    const style = `--r:${rot(i + 1, 5)}deg;--fill:var(--${['yellow', 'cyan', 'lime', 'white', 'magenta', 'yellow'][i % 6]})`;
    return a.page
      ? `<li><a class="ar reveal is-link" style="${style}" href="${a.slug}.html">${inner}</a></li>`
      : `<li><div class="ar reveal" style="${style}">${inner}</div></li>`;
  })
  .join('\n');

const practicalCards = practical
  .map((p, i) => `<li class="pr reveal" style="--r:${rot(i + 3, 5)}deg;--fill:var(--${fill(i + 3)})"><span class="pr-k">${esc(p.k)}</span><span class="pr-v">${esc(p.v)}</span></li>`)
  .join('\n');

const landing = `
<section class="hero" data-bg="green" id="home">
  <div class="stage" id="stage">
    ${sti('something', 'Something', 'slap', '--x:47%;--y:0%;--w:52%;--r:-3deg;--mx:-3%;--my:19%;--mw:106%', true, 'eager')}
    <img class="st st-logo slap" data-drag style="--x:0%;--y:2%;--w:44%;--r:-2deg;--mx:3%;--my:0%;--mw:94%" src="img/horst-blue.webp" alt="Horst Festival" width="711" height="211" loading="eager">
    ${sti('is-almost', 'is almost', 'slap', '--x:53%;--y:29%;--w:34%;--r:4deg;--mx:30%;--my:34%;--mw:66%', true, 'eager')}
    ${sti('everything', 'Everything', 'slap', '--x:54%;--y:53%;--w:42%;--r:-2deg;--mx:2%;--my:50%;--mw:96%', true, 'eager')}
    <div class="datebox slap" data-drag style="--x:2%;--y:38%;--w:40%;--r:2deg;--mx:3%;--my:69%;--mw:94%">
      <div class="db-row">
        <span class="db-big fx" style="--fill:var(--orange)">6–8</span>
        <span class="db-may">MAY</span>
      </div>
      <div class="db-row">
        <span class="db-tile db-red">VILVOORDE</span>
        <span class="db-tile db-script fx" style="--fill:var(--yellow)">Asiat park</span>
      </div>
      <span class="db-ribbon">☆☆☆ 2027 ☆☆☆</span>
    </div>
    <span class="burst b1" aria-hidden="true">${starSvg()}</span>
    <span class="burst b2" aria-hidden="true">${starSvg()}</span>
  </div>
  <p class="hint"><span class="hint-fine">Klik om te plakken. Sleep om te verplaatsen.</span><span class="hint-touch">Tik om te plakken.</span></p>
</section>

<div class="tape" aria-hidden="true"><div class="tape-in"><span>HORST ARTS &amp; MUSIC ★ 06–08.05.2027 ★ VILVOORDE ★ ASIAT PARK ★ SOMETHING IS ALMOST EVERYTHING ★ </span><span>HORST ARTS &amp; MUSIC ★ 06–08.05.2027 ★ VILVOORDE ★ ASIAT PARK ★ SOMETHING IS ALMOST EVERYTHING ★ </span></div></div>

<section class="theme" data-bg="green" aria-labelledby="theme-h">
  <div class="sticker-card big reveal" style="--r:-1deg">
    <h2 id="theme-h" class="eyebrow">Thema</h2>
    <p class="theme-text">${esc(site.theme)}</p>
  </div>
</section>

<section class="sec music" id="music" data-bg="purple" aria-labelledby="music-h">
  <div class="sec-head">
    ${heading('MUSIC', 'cyan', 'h2')}
    <div class="sticker-card reveal" style="--r:1.5deg">
      <p>Drie nachten lang draait alles om dansen. Van warme house en disco tot harde techno en bass: de line-up van Horst springt van hoek naar hoek. Klik op een sticker voor meer.</p>
      <p><a class="btn" href="timetable.html">Timetable →</a></p>
    </div>
  </div>
  <h3 class="sr-only" id="music-h">Line-up</h3>
  <div class="lineup">
    ${lineup}
    <div class="lu lu-more reveal" style="--x:2%;--y:56%;--w:36%;--r:-5deg;--mw:62%;--ml:4%">${sti('and-many-more', 'and many more', 'inl', '', false)}</div>
  </div>
</section>

<section class="sec arts" id="arts" data-bg="red" aria-labelledby="arts-h">
  <div class="sec-head">
    ${heading('ARTS', 'yellow', 'h2', '2deg')}
    <div class="sticker-card reveal" style="--r:-1.5deg">
      <p>Overdag is Asiat park een tentoonstelling. Installaties, objecten, performances en workshops van makers die niet in hokjes denken. Je mag aanraken, meeplakken en meemaken.</p>
    </div>
  </div>
  <h3 class="sr-only" id="arts-h">Artiesten</h3>
  <ul class="arlist">
    ${artistList}
  </ul>
</section>

<section class="sec practical" id="practical" data-bg="green" aria-labelledby="practical-h">
  <div class="sec-head">
    ${heading('PRACTICAL', 'magenta', 'h2')}
    <div class="sticker-card reveal" style="--r:1deg">
      <p>Alles wat je moet weten voor je komt. De rest staat in de <a href="faq.html">FAQ</a>, de uren staan in de <a href="timetable.html">timetable</a>.</p>
    </div>
  </div>
  <h3 class="sr-only" id="practical-h">Praktische info</h3>
  <ul class="prgrid">
    ${practicalCards}
  </ul>
  <div class="tickets sticker-card big reveal" id="tickets" style="--r:-1.2deg">
    <h3 class="eyebrow">Tickets</h3>
    <p class="theme-text">Ticketverkoop start binnenkort. TODO: link en prijzen invullen in <code>src/data.mjs</code>.</p>
    <p class="row"><a class="btn" href="timetable.html">Timetable</a> <a class="btn alt" href="faq.html">FAQ</a> <a class="btn" href="about.html">About</a></p>
  </div>
</section>
`;
page({ file: 'index.html', title: 'Horst Arts & Music 2027 | 06–08.05.2027 Vilvoorde', bg: 'green', current: 'home', body: landing });

// ───────────────────────── DJ + ARTIST DETAIL ─────────────────────────
const pagedDjs = djs.filter((d) => d.page);
pagedDjs.forEach((d, i) => {
  const next = pagedDjs[(i + 1) % pagedDjs.length];
  const body = `
<article class="detail" data-bg="${d.bg}">
  <p class="crumb reveal"><a class="btn small" href="index.html#music">← line-up</a></p>
  <div class="detail-grid">
    <div class="detail-art">
      ${sti(d.sticker, d.name, 'slap big-st', '--r:-3deg', true, 'eager')}
      <ul class="tags">${d.tags.map((t, k) => `<li class="tag" style="--r:${rot(k + 1, 6)}deg;--fill:var(--${fill(k + 1)})">${esc(t)}</li>`).join('')}</ul>
    </div>
    <div class="detail-text">
      <h1 class="sr-only">${esc(d.name)}</h1>
      <p class="lead fx2 reveal" style="--r:1deg">${esc(d.intro)}</p>
      <ul class="setinfo reveal" style="--r:-1.5deg">
        <li><span>Dag</span><b>${esc(d.day)}</b></li>
        <li><span>Uur</span><b>${esc(d.time)}</b></li>
        <li><span>Stage</span><b>${esc(d.stage)}</b></li>
      </ul>
      <div class="sticker-card reveal" style="--r:.8deg">${d.bio.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
      <p class="row"><a class="btn" href="timetable.html">Timetable</a></p>
    </div>
  </div>
  <a class="nextlink reveal" href="${next.slug}.html" style="--r:2deg"><span>volgende</span>${sti(next.sticker, next.name, 'inl', '', false)}<span class="arrow">→</span></a>
</article>`;
  page({ file: `${d.slug}.html`, title: `${d.name} | Horst 2027`, bg: d.bg, current: 'music', body, desc: d.intro });
});

const art = artists.find((a) => a.page);
const blob = (c, r) => `<svg class="blob" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4l9 14 16-6 3 17 17 3-6 16 14 9-14 9 6 16-17 3-3 17-16-6-9 14-9-14-16 6-3-17-17-3 6-16-14-9 14-9-6-16 17-3 3-17 16 6z" fill="var(--${c})"/></svg>`;
page({
  file: `${art.slug}.html`, title: `${art.name} | Horst 2027`, bg: art.bg, current: 'arts', desc: art.intro,
  body: `
<article class="detail" data-bg="${art.bg}">
  <p class="crumb reveal"><a class="btn small" href="index.html#arts">← arts</a></p>
  <div class="detail-grid">
    <div class="detail-art artwork">
      <h1 class="h-sticker fx slap" data-drag style="--fill:var(--orange);--r:-3deg"><span>${esc(art.name)}</span></h1>
      <div class="art-blobs" aria-hidden="true">
        <span class="ab ab1" data-drag>${blob('magenta')}</span><span class="ab ab2" data-drag>${blob('yellow')}</span><span class="ab ab3" data-drag>${blob('cyan')}</span>
      </div>
    </div>
    <div class="detail-text">
      <p class="lead fx2 reveal" style="--r:1deg">${esc(art.intro)}</p>
      <ul class="setinfo reveal" style="--r:-1.5deg">
        <li><span>Werk</span><b>${esc(art.work)}</b></li>
        <li><span>Waar</span><b>${esc(art.where)}</b></li>
        <li><span>Wanneer</span><b>${esc(art.when)}</b></li>
      </ul>
      <div class="sticker-card reveal" style="--r:.8deg">${art.bio.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
      <p class="row"><a class="btn" href="timetable.html">Timetable</a></p>
    </div>
  </div>
</article>`,
});

// ───────────────────────── TIMETABLE ─────────────────────────
const slotHtml = (s, i) => {
  const inner = `<span class="sl-t">${s.t}</span><span class="sl-w">${esc(s.who)}</span><span class="sl-p">${esc(s.where)}</span>`;
  const cls = `slot t-${s.type} reveal`;
  const style = `--r:${rot(i + 1, 2)}deg`;
  return s.slug ? `<li><a class="${cls} is-link" style="${style}" href="${s.slug}.html">${inner}<span class="sl-go">→</span></a></li>` : `<li><div class="${cls}" style="${style}">${inner}</div></li>`;
};
page({
  file: 'timetable.html', title: 'Timetable | Horst 2027', bg: 'purple', current: '', desc: 'Voorlopige timetable van Horst 2027.',
  body: `
<section class="detail">
  <p class="crumb reveal"><a class="btn small" href="index.html">← home</a></p>
  ${heading('TIMETABLE', 'lime', 'h1')}
  <p class="sticker-card reveal" style="--r:1deg;display:inline-block">Voorlopig. Uren kunnen nog verschuiven. TODO: echte uren invullen.</p>
  <div class="tabs" role="tablist" aria-label="Dag">
    ${days.map((d, i) => `<button class="tab c-${fill(i + 2)}" role="tab" id="tab-${d.key}" aria-controls="day-${d.key}" aria-selected="${i === 0}" data-day="${d.key}" data-bg="${d.bg}" style="--r:${rot(i + 1, 6)}deg">${d.label}</button>`).join('')}
  </div>
  ${days.map((d, i) => `
  <section class="day" id="day-${d.key}" role="tabpanel" aria-labelledby="tab-${d.key}" data-bg="${d.bg}" ${i ? 'hidden' : ''}>
    <h2 class="day-h fx" style="--fill:var(--${fill(i + 3)})">${esc(d.long)}</h2>
    <ul class="slots">${d.slots.map(slotHtml).join('')}</ul>
  </section>`).join('')}
</section>`,
});

// ───────────────────────── FAQ ─────────────────────────
page({
  file: 'faq.html', title: 'FAQ | Horst 2027', bg: 'red', desc: 'Veelgestelde vragen over Horst 2027.',
  body: `
<section class="detail narrow" data-bg="red">
  <p class="crumb reveal"><a class="btn small" href="index.html">← home</a></p>
  ${heading('FAQ', 'yellow', 'h1', '-2deg')}
  <div class="faq">
    ${faq.map(([q, a], i) => `<details class="qa reveal" style="--r:${rot(i + 1, 2)}deg;--fill:var(--${fill(i + 1)})"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
  </div>
</section>`,
});

// ───────────────────────── ABOUT ─────────────────────────
page({
  file: 'about.html', title: 'About | Horst 2027', bg: 'purple', current: 'about', desc: 'Over Horst Arts & Music.',
  body: `
<section class="detail" data-bg="purple">
  <p class="crumb reveal"><a class="btn small" href="index.html">← home</a></p>
  ${heading('ABOUT', 'orange', 'h1')}
  <div class="detail-grid">
    <div class="detail-text">
      <div class="sticker-card big reveal" style="--r:-1deg">
        <p class="lead">Horst is een festival waar kunst en muziek op dezelfde grond staan.</p>
        <p>Overdag installaties, objecten en workshops, ’s nachts een dansvloer. Geen aparte werelden: wie voor de muziek komt loopt langs de kunst, wie voor de kunst komt blijft hangen voor de bas.</p>
        <p>Sinds de eerste editie communiceren we met stickers: snel, luid en makkelijk door te geven. Daarom is deze site gebouwd als een stickervel. Sleep, plak en laat het rommelig worden.</p>
      </div>
      <div class="sticker-card reveal" style="--r:1deg">
        <h2 class="eyebrow">Organisatie</h2>
        <p>TODO: organisatie, partners en contact invullen.</p>
      </div>
    </div>
    <div class="detail-art posters">
      <img class="poster slap" data-drag style="--r:-5deg" src="img/poster-green.webp" alt="Affiche in groen" width="436" height="612" loading="lazy">
      <img class="poster slap" data-drag style="--r:3deg" src="img/poster-purple.webp" alt="Affiche in paars" width="431" height="607" loading="lazy">
      <img class="poster slap" data-drag style="--r:-1deg" src="img/poster-cyan.webp" alt="Affiche in blauw" width="436" height="611" loading="lazy">
    </div>
  </div>
</section>`,
});

console.log('built →', OUT, existsSync(`${OUT}/index.html`) ? 'ok' : 'FAILED');
