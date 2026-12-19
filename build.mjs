// Static site generator: node build.mjs  →  docs/
import { mkdirSync, rmSync, cpSync, writeFileSync, existsSync } from 'node:fs';
import { site, djs, artists, days, faq, practical, stats, swapWords, lineupWall, zones, tiers, manifest } from './src/data.mjs';

const OUT = 'docs';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync('src/img', `${OUT}/img`, { recursive: true });
cpSync('src/fonts', `${OUT}/fonts`, { recursive: true });
cpSync('src/style.css', `${OUT}/style.css`);
cpSync('src/main.js', `${OUT}/main.js`);
writeFileSync(`${OUT}/.nojekyll`, '');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const COL = ['magenta', 'lime', 'cyan', 'orange', 'yellow', 'white'];
const col = (i) => COL[i % COL.length];
const pad2 = (n) => String(n).padStart(2, '0');

const ticketHref = site.ticketUrl || 'index.html#tickets';
const ticketExt = site.ticketUrl ? ' target="_blank" rel="noopener"' : '';

const header = (current) => {
  const link = (href, label, key, c) =>
    `<li><a class="nav-link${current === key ? ' is-current' : ''}" style="--c:var(--${c})" href="${href}"${current === key ? ' aria-current="page"' : ''}>${label}</a></li>`;
  return `
<a class="skip" href="#main">Naar de inhoud</a>
<header class="top">
  <a class="logo" href="index.html" aria-label="Horst Festival, home"><img src="img/horst-yellow.webp" alt="Horst Festival" width="150" height="44"></a>
  <nav id="nav" class="nav" aria-label="Hoofdmenu">
    <ul>
      ${link('index.html#arts', 'arts', 'arts', 'yellow')}
      ${link('index.html#music', 'music', 'music', 'cyan')}
      ${link('index.html#practical', 'practical', 'practical', 'lime')}
      ${link('about.html', 'about', 'about', 'magenta')}
    </ul>
  </nav>
  <a class="ticket" href="${ticketHref}"${ticketExt}>TICKET</a>
  <button class="burger" aria-expanded="false" aria-controls="nav"><span class="burger-open">MENU</span><span class="burger-close">SLUIT</span></button>
</header>`;
};

const footer = () => `
<footer class="foot">
  <div class="wrap">
    <img class="foot-logo" src="img/horst-trio.webp" alt="" width="465" height="531" loading="lazy">
    <div>
      <p class="foot-big display">${esc(site.dates)}<br>${esc(site.place)}</p>
      <p class="foot-links"><a href="index.html#music">Music</a><a href="index.html#arts">Arts</a><a href="timetable.html">Timetable</a><a href="faq.html">FAQ</a><a href="about.html">About</a><a href="index.html#practical">Practical</a></p>
    </div>
    <p class="foot-small">${esc(site.name)}. Schoolopdracht: alle namen, uren en teksten met TODO zijn voorlopig.</p>
  </div>
</footer>`;

function page({ file, title, bg = 'green', current = '', body, desc }) {
  writeFileSync(`${OUT}/${file}`, `<!doctype html>
<html lang="nl" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="claude:search" content="Raw but professional festival website for a fictional arts and music festival in May 2027: black header bar, stacked colour bands for the line-up, tile wall for the arts programme, sticker lettering on green, purple-blue and red-orange gradients.">
<meta name="description" content="${esc(desc || site.theme)}">
<meta name="theme-color" content="#000000">
<link rel="icon" href="img/favicon.png">
<link rel="preload" href="fonts/archivo-latin-wdth-normal.woff2" as="font" type="font/woff2" crossorigin>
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
</html>`);
}

const SIZES = {
  something: [1400, 502], 'is-almost': [1400, 472], 'and-many-more': [1400, 1297], objekt: [1400, 590],
  everything: [1400, 419], brodinski: [1400, 285], djrum: [1400, 527], dvs1: [1400, 583], 'eris-drew': [1400, 969],
  'horst-yellow': [711, 210], 'horst-blue': [711, 211],
};
const im = (name, alt, loading = 'lazy') => `<img src="img/${name}.webp" alt="${esc(alt)}" width="${SIZES[name][0]}" height="${SIZES[name][1]}" loading="${loading}">`;

const secBar = (n, title, fill, meta1, meta2, tag = 'h2') => `
<div class="sec-bar" style="--fill:var(--${fill})"><div class="wrap">
  <${tag} class="sec-title display">${esc(title)}</${tag}>
  <div class="sec-meta"><span class="label">${esc(n)}</span><span class="label">${esc(meta1)}</span><span class="label">${esc(meta2)}</span></div>
</div></div>`;

const pageBar = (title, fill, tag = 'h1') => `
<div class="page-bar" style="--fill:var(--${fill})"><div class="wrap"><${tag} class="page-title display">${esc(title)}</${tag}></div></div>`;

// ───────── landing ─────────
const bandBg = { objekt: 'cyan', brodinski: 'yellow', 'eris-drew': 'lime', djrum: 'magenta', dvs1: 'orange' };
const bands = djs.map((d) => {
  const meta = `<span class="band-meta"><span>dag</span><span>${esc(d.day)}</span><span>uur</span><span>${esc(d.time)}</span><span>stage</span><span>${esc(d.stage)}</span></span>`;
  const inner = `<span class="band-img">${im(d.sticker, d.name)}</span>${meta}<span class="band-go">${d.page ? '→' : ''}</span>`;
  const style = `style="--bg:var(--${bandBg[d.slug]})"`;
  return d.page
    ? `<a class="band reveal" ${style} href="${d.slug}.html" aria-label="${esc(d.name)}, meer info">${inner}</a>`
    : `<div class="band reveal" ${style}>${inner}</div>`;
}).join('\n');

const tiles = (() => {
  const pat = (cls, bg, cap) => `<div class="tile pat ${cls} reveal" style="--bg:var(--${bg})" aria-hidden="true"><span class="tile-n">${esc(cap)}</span></div>`;
  const name = (a, i, bg) => `<div class="tile reveal" style="--bg:var(--${bg})"><span class="tile-n">${pad2(i + 1)}</span><span><span class="tile-name display">${esc(a.name)}</span><span class="tile-note">${esc(a.note || '')}</span></span></div>`;
  const f = artists[0];
  return [
    `<a class="tile feature pat pat-rays reveal" style="--bg:var(--magenta)" href="${f.slug}.html"><span class="tile-n">01</span><span class="go">↗</span><span class="feat-in"><span class="tile-name display">${esc(f.name)}</span><span class="tile-note">${esc(f.work)}</span></span></a>`,
    pat('p-dots', 'yellow', 'beeld volgt'),
    name(artists[1], 1, 'cyan'), name(artists[2], 2, 'lime'),
    pat('p-stripes', 'orange', 'beeld volgt'),
    name(artists[3], 3, 'white'), name(artists[4], 4, 'yellow'),
    pat('p-check', 'cyan', 'beeld volgt'),
    name(artists[5], 5, 'magenta'),
  ].join('\n');
})();

const facts = practical.map((p) => `<div class="fact reveal"><dt class="label">${esc(p.k)}</dt><dd>${esc(p.v)}</dd></div>`).join('\n');
const tapeText = 'HORST ARTS &amp; MUSIC ★ 06–08.05.2027 ★ VILVOORDE ★ ASIAT PARK ★ SOMETHING IS ALMOST EVERYTHING ★ AND MANY MORE ★ ';
const tape = (cls) => `<div class="tape ${cls}"><div class="tape-in"><span>${tapeText}</span><span>${tapeText}</span><span>${tapeText}</span><span>${tapeText}</span></div></div>`;
const withId = (html, id) => html.replace('<h2 class="sec-title display">', `<h2 id="${id}" class="sec-title display">`);

const lw = lineupWall.map((d) => `
  <div class="lw-day" style="--bg:var(--${d.bg})">
    <div class="lw-head"><span class="display">${esc(d.day)}</span><span class="label">full line-up</span></div>
    ${d.rows.map((r, i) => `<div class="lw-row r${i % 4}"><span class="fit">${esc(r.join(' ★ '))}</span></div>`).join('')}
  </div>`).join('');

const palImgs = ['something', 'is-almost', 'everything', 'and-many-more', 'objekt', 'brodinski', 'djrum', 'dvs1', 'eris-drew', 'horst-yellow', 'horst-blue'];
const palTxt = ['MORE', 'OK', '?!', '★★★', '06–08', 'PLAK', 'HORST', 'YES'];
const palette = palImgs.map((n) => `<button class="pal" data-img="${n}" aria-label="Plak sticker ${n}"><img src="img/${n}.webp" alt="" width="${SIZES[n][0]}" height="${SIZES[n][1]}" loading="lazy"></button>`).join('') +
  palTxt.map((t, i) => `<button class="pal txt" data-text="${t}" data-c="${COL[i % COL.length]}" aria-label="Plak tekst ${t}">${t}</button>`).join('');

const map = `
<svg class="map" viewBox="0 0 800 480" role="img" aria-label="Schematische plattegrond van Asiat park (plaatshouder)">
  <path d="M0 462 Q200 410 400 452 T800 440 V480 H0Z" fill="var(--blue)" stroke="#000" stroke-width="4"/>
  <path d="M40 90 L220 30 L520 50 L760 120 L770 330 L600 440 L260 430 L60 360 Z" fill="#fff" stroke="#000" stroke-width="6" stroke-linejoin="round"/>
  <path d="M115 335 C 220 320 300 300 380 250 S 450 215 480 215" fill="none" stroke="#000" stroke-width="5" stroke-dasharray="3 12" stroke-linecap="round"/>
  <g class="zone" data-zone="hoofdweide" tabindex="0"><path d="M200 70 L410 58 L430 135 L225 155Z" fill="var(--lime)"/><text x="300" y="112">HOOFDWEIDE</text></g>
  <g class="zone" data-zone="hal" tabindex="0"><rect x="470" y="150" width="210" height="130" fill="var(--magenta)"/><text x="575" y="224">HAL</text></g>
  <g class="zone" data-zone="weide" tabindex="0"><ellipse cx="290" cy="250" rx="105" ry="62" fill="var(--cyan)"/><text x="290" y="258">WEIDE</text></g>
  <g class="zone" data-zone="toren" tabindex="0"><circle cx="640" cy="350" r="40" fill="var(--orange)"/><circle cx="715" cy="318" r="30" fill="var(--orange)"/><text x="645" y="358">TOREN</text></g>
  <g class="zone" data-zone="food" tabindex="0"><rect x="340" y="340" width="150" height="56" fill="var(--yellow)"/><text x="415" y="376">FOOD</text></g>
  <g class="zone" data-zone="poort" tabindex="0"><rect x="62" y="305" width="115" height="72" fill="var(--yellow)" transform="rotate(-8 120 340)"/><text x="118" y="347" transform="rotate(-8 120 340)">POORT</text></g>
</svg>`;

const tierHtml = tiers.map((t, i) => `
  <div class="tier reveal${t.hot ? ' hot' : ''}" style="--bg:var(--${t.c})">
    ${t.hot ? '<span class="hotsticker" aria-hidden="true">BEST<br>DEAL</span>' : ''}
    <h4 class="display">${esc(t.name)}</h4>
    <p class="price display">${esc(t.price)}</p>
    <ul>${t.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <span class="btn soon">Binnenkort</span>
  </div>`).join('');

page({
  file: 'index.html', title: 'Horst Arts & Music 2027 | 06–08.05.2027 Vilvoorde', bg: 'green', current: '',
  body: `
<section class="hero" data-bg="green" aria-label="Horst 2027">
  <h1 class="sr-only">Horst Arts &amp; Music Festival, 6 tot 8 mei 2027, Asiat park Vilvoorde. Something is almost everything.</h1>
  <div class="wall" id="wall-hero">
    <div class="cell c-logo slap">${im('horst-blue', 'Horst Festival', 'eager')}</div>
    <div class="cell c-some slap" style="animation-delay:.08s">${im('something', 'Something', 'eager')}</div>
    <div class="cell c-date slap" style="animation-delay:.16s">
      <span class="date-big display">6–8</span>
      <span class="date-sub"><b>MAY</b><span>2027</span><span>do · vr · za</span></span>
    </div>
    <div class="cell c-almost slap" style="animation-delay:.24s">${im('is-almost', 'is almost', 'eager')}</div>
    <div class="cell c-every slap" style="animation-delay:.32s">${im('everything', 'Everything', 'eager')}</div>
    <div class="cell c-more slap" style="animation-delay:.4s">${im('and-many-more', 'and many more', 'eager')}</div>
    <div class="cell c-count slap" style="animation-delay:.48s" aria-label="Aftellen naar Horst 2027">
      <span class="label">nog</span>
      <span class="count-big display" id="cd-d">000</span>
      <span class="count-sub"><b>DAGEN</b><span id="cd-t">00:00:00</span></span>
    </div>
    <div class="cell c-place slap" style="animation-delay:.56s">
      <span class="place-big display">Vilvoorde <span>Asiat park</span></span>
      <span class="place-small label"><span>Arts overdag</span><span>Music ’s nachts</span><span>3 dagen</span></span>
    </div>
  </div>
</section>

<div class="tapes" aria-hidden="true">${tape('')}${tape('rev hollow')}</div>

<section class="stats" aria-label="Horst in cijfers (plaatshouder)">
  ${stats.map((s) => `<div class="stat" style="--bg:var(--${s.c})"><span class="stat-n display" data-count="${s.n}"${s.plus ? ' data-plus' : ''}>${s.n}</span><span class="label">${esc(s.l)}</span></div>`).join('')}
</section>

<section class="theme" data-bg="green" aria-labelledby="theme-h">
  <div class="wrap theme-grid">
    <h2 id="theme-h" class="theme-title display reveal">Something is <i>almost</i> <span class="swap" data-words='${esc(JSON.stringify(swapWords))}'>everything</span></h2>
    <p class="theme-text reveal">${esc(site.theme.replace('Something is almost everything. ', ''))}</p>
  </div>
</section>

<section class="sec" id="music" data-bg="purple" aria-labelledby="music-h">
  ${withId(secBar('01', 'MUSIC', 'cyan', `${djs.length} namen + many more`, 'do 6 · vr 7 · za 8 mei', 'h2'), 'music-h')}
  <div class="wrap sec-intro">
    <p class="reveal">Drie nachten lang draait alles om dansen. Van warme house en disco tot harde techno en bass: de line-up van Horst springt van hoek naar hoek. Klik op een naam voor meer.</p>
    <p class="row reveal"><a class="btn" href="timetable.html">Timetable →</a></p>
  </div>
  <div class="bands">
    ${bands}
    <div class="band more reveal" style="--bg:var(--white)"><span class="band-img">${im('and-many-more', 'and many more')}</span><span class="band-meta"><span>status</span><span>namen volgen</span></span><span class="band-go"></span></div>
  </div>
  <div class="lw" aria-label="Volledige line-up (plaatshouder-namen)">${lw}</div>
  <p class="wrap lw-note label">Alleen Objekt, Brodinski, Eris Drew, DJ Rum en DVS1 zijn echte namen. De rest is plaatshouder.</p>
</section>

<div class="tapes" aria-hidden="true">${tape('rev')}</div>

<section class="sec" id="arts" data-bg="red" aria-labelledby="arts-h" style="padding-top:clamp(40px,6vw,80px)">
  ${withId(secBar('02', 'ARTS', 'yellow', `${artists.length} makers`, 'installaties · objecten · performance', 'h2'), 'arts-h')}
  <div class="wrap sec-intro">
    <p class="reveal">Overdag is Asiat park een tentoonstelling. Installaties, objecten, performances en workshops van makers die niet in hokjes denken. Je mag aanraken, meeplakken en meemaken.</p>
    <p></p>
  </div>
  <div class="tiles">${tiles}</div>
</section>

<section class="sec" id="plak" data-bg="purple" aria-labelledby="plak-h" style="padding-top:clamp(40px,6vw,80px)">
  ${withId(secBar('03', 'PLAK MEE', 'lime', 'sleep · dubbelklik wist', 'jouw muur', 'h2'), 'plak-h')}
  <div class="wrap">
    <p class="sec-intro-one reveal">Op Horst praten we met stickers. Probeer het hier: kies een sticker, sleep hem op de muur en maak je eigen affiche. Dubbelklik wist een sticker.</p>
    <div class="palette" role="group" aria-label="Stickers">${palette}</div>
    <div class="plakwall" id="plakwall" aria-label="Plakmuur"><span class="plakhint label">klik op een sticker hierboven</span></div>
    <p class="row" style="margin-top:14px"><button class="btn" id="wall-random">Schud er 8 bij</button><button class="btn light" id="wall-clear">Muur wissen</button></p>
  </div>
</section>

<section class="sec" id="practical" data-bg="green" aria-labelledby="practical-h" style="padding-top:clamp(40px,6vw,80px)">
  ${withId(secBar('04', 'PRACTICAL', 'magenta', 'alles voor je komt', 'zie ook FAQ', 'h2'), 'practical-h')}
  <div class="wrap" style="padding-top:clamp(24px,3vw,44px)">
    <dl class="facts">${facts}</dl>

    <h3 class="sub display reveal">Het terrein</h3>
    <div class="mapgrid reveal">
      <div class="mapbox">${map}</div>
      <ul class="legend">${zones.map((z, i) => `<li class="lg" data-zone="${z.id}" tabindex="0"><span class="lg-n display">${pad2(i + 1)}</span><span><b class="display">${esc(z.name)}</b><span>${esc(z.text)}</span></span></li>`).join('')}</ul>
    </div>
    <p class="label" style="margin-top:10px">Schematisch en verzonnen, de echte plattegrond volgt.</p>

    <h3 class="sub display reveal" id="tickets">Tickets</h3>
    <div class="tiers">${tierHtml}</div>
    <p class="label" style="margin-top:12px">Prijzen en ticketverkoop volgen. TODO: link invullen in <code>src/data.mjs</code>.</p>
  </div>
  <nav class="links" aria-label="Meer info">
    <a class="link-row" style="--bg:var(--cyan)" href="timetable.html"><span>Timetable</span><span>→</span></a>
    <a class="link-row" style="--bg:var(--yellow)" href="faq.html"><span>FAQ</span><span>→</span></a>
    <a class="link-row" style="--bg:var(--magenta)" href="about.html"><span>About</span><span>→</span></a>
  </nav>
</section>

<section class="stay" data-bg="red" aria-labelledby="stay-h">
  <div class="wrap stay-in">
    <h2 id="stay-h" class="display">Stay<br>stuck</h2>
    <form id="newsletter" class="reveal" novalidate>
      <p>Nieuws over line-up, arts en tickets in je mailbox. Geen spam, wel stickers.</p>
      <label class="label" for="em">E-mailadres</label>
      <div class="field"><input id="em" type="email" placeholder="jij@voorbeeld.be" autocomplete="email" required><button class="btn" type="submit">Plak me vast</button></div>
      <p class="label" id="nl-msg" aria-live="polite"></p>
    </form>
  </div>
</section>`,
});

// ───────── dj detail ─────────
const pagedDjs = djs.filter((d) => d.page);
pagedDjs.forEach((d, i) => {
  const next = pagedDjs[(i + 1) % pagedDjs.length];
  const bg = bandBg[d.slug];
  page({
    file: `${d.slug}.html`, title: `${d.name} | Horst 2027`, bg: d.bg, current: 'music', desc: d.intro,
    body: `
<article data-bg="${d.bg}">
  ${pageBar(d.name, bg)}
  <div class="wrap detail">
    <p class="crumb"><a class="btn light" href="index.html#music">← line-up</a></p>
    <div class="detail-grid">
      <div>
        <div class="panel slap" style="--bg:var(--${bg})">${im(d.sticker, d.name, 'eager')}</div>
        <ul class="tags">${d.tags.map((t, k) => `<li class="tag" style="--bg:var(--${col(k + 1)})">${esc(t)}</li>`).join('')}</ul>
      </div>
      <div class="detail-text">
        <p class="lead reveal">${esc(d.intro)}</p>
        <dl class="info reveal"><div><dt class="label">Dag</dt><dd>${esc(d.day)}</dd></div><div><dt class="label">Uur</dt><dd>${esc(d.time)}</dd></div><div><dt class="label">Stage</dt><dd>${esc(d.stage)}</dd></div></dl>
        <div class="paper reveal">${d.bio.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        <p class="row"><a class="btn" href="timetable.html">Timetable →</a></p>
      </div>
    </div>
    <a class="nextlink reveal" style="--bg:var(--${bandBg[next.slug]})" href="${next.slug}.html"><span class="label">volgende</span>${im(next.sticker, next.name)}<span class="arrow">→</span></a>
  </div>
</article>`,
  });
});

// ───────── artist detail ─────────
const art = artists.find((a) => a.page);
const words = art.name.toUpperCase().split(' ');
page({
  file: `${art.slug}.html`, title: `${art.name} | Horst 2027`, bg: art.bg, current: 'arts', desc: art.intro,
  body: `
<article data-bg="${art.bg}">
  ${pageBar(art.name, 'yellow')}
  <div class="wrap detail">
    <p class="crumb"><a class="btn light" href="index.html#arts">← arts</a></p>
    <div class="detail-grid">
      <div class="type-stack display slap" aria-hidden="true">
        <span>${esc(words[0])}</span><span>${esc(words[1] || art.name)}</span><span>PLAK</span><span>WERK</span>
      </div>
      <div class="detail-text">
        <p class="lead reveal">${esc(art.intro)}</p>
        <dl class="info reveal"><div><dt class="label">Werk</dt><dd>${esc(art.work)}</dd></div><div><dt class="label">Waar</dt><dd>${esc(art.where)}</dd></div><div><dt class="label">Wanneer</dt><dd>${esc(art.when)}</dd></div></dl>
        <div class="paper reveal">${art.bio.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        <p class="row"><a class="btn" href="timetable.html">Timetable →</a></p>
      </div>
    </div>
  </div>
</article>`,
});

// ───────── timetable ─────────
const dayBg = { do: 'lime', vr: 'cyan', za: 'orange' };
const slotHtml = (s) => {
  const inner = `<span class="sl-t">${s.t}</span><span class="sl-w">${esc(s.who)}</span><span class="sl-p">${esc(s.where)}</span><span class="sl-go">${s.slug ? '→' : ''}</span>`;
  return s.slug ? `<a class="slot t-${s.type}" href="${s.slug}.html">${inner}</a>` : `<div class="slot t-${s.type}">${inner}</div>`;
};
page({
  file: 'timetable.html', title: 'Timetable | Horst 2027', bg: 'purple', desc: 'Voorlopige timetable van Horst 2027.',
  body: `
<section>
  ${pageBar('TIMETABLE', 'lime')}
  <div class="wrap detail">
    <p class="crumb"><a class="btn light" href="index.html">← home</a> <span class="label" style="margin-left:12px">Voorlopig. TODO: echte uren invullen.</span></p>
    <div class="tabs" role="tablist" aria-label="Dag">
      ${days.map((d, i) => `<button class="tab" role="tab" id="tab-${d.key}" aria-controls="day-${d.key}" aria-selected="${i === 0}" data-day="${d.key}" data-bg="${d.bg}" style="--bg:var(--${dayBg[d.key]})">${d.label}</button>`).join('')}
    </div>
    ${days.map((d, i) => `
    <section class="day" id="day-${d.key}" role="tabpanel" aria-labelledby="tab-${d.key}" data-bg="${d.bg}" ${i ? 'hidden' : ''}>
      <h2 class="day-h display">${esc(d.long)}</h2>
      <div class="slots">${d.slots.map(slotHtml).join('')}</div>
    </section>`).join('')}
  </div>
</section>`,
});

// ───────── faq ─────────
page({
  file: 'faq.html', title: 'FAQ | Horst 2027', bg: 'red', desc: 'Veelgestelde vragen over Horst 2027.',
  body: `
<section data-bg="red">
  ${pageBar('FAQ', 'yellow')}
  <div class="wrap detail">
    <p class="crumb"><a class="btn light" href="index.html">← home</a></p>
    <div class="faq">
      ${faq.map(([q, a], i) => `<details class="qa" style="--bg:var(--${col(i + 1)})"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
    </div>
  </div>
</section>`,
});

// ───────── about ─────────
page({
  file: 'about.html', title: 'About | Horst 2027', bg: 'purple', current: 'about', desc: 'Over Horst Arts & Music.',
  body: `
<section data-bg="purple">
  ${pageBar('ABOUT', 'magenta')}
  <div class="wrap detail">
    <p class="crumb"><a class="btn light" href="index.html">← home</a></p>
    <div class="detail-grid">
      <div class="detail-text">
        <p class="lead reveal">Horst is een festival waar kunst en muziek op dezelfde grond staan.</p>
        <div class="paper reveal">
          <p>Overdag installaties, objecten en workshops, ’s nachts een dansvloer. Geen aparte werelden: wie voor de muziek komt loopt langs de kunst, wie voor de kunst komt blijft hangen voor de bas.</p>
          <p>We communiceren met stickers: snel, luid en makkelijk door te geven. Daarom plakt deze site vol.</p>
        </div>
        <div class="paper reveal"><h2 class="label" style="margin-bottom:10px">Organisatie</h2><p>TODO: organisatie, partners en contact invullen.</p></div>
      </div>
      <div class="posters">
        <img class="poster slap" style="--r:-4deg" src="img/poster-green.webp" alt="Affiche in groen" width="436" height="612" loading="lazy">
        <img class="poster slap" style="--r:3deg" src="img/poster-purple.webp" alt="Affiche in paars" width="431" height="607" loading="lazy">
        <img class="poster slap" style="--r:-1deg" src="img/poster-cyan.webp" alt="Affiche in blauw" width="436" height="611" loading="lazy">
      </div>
    </div>
    <ol class="manifest">${manifest.map((m, i) => `<li class="mrow reveal" style="--bg:var(--${col(i + 1)})"><span class="label">${pad2(i + 1)}</span><span class="display">${esc(m)}</span></li>`).join('')}</ol>
  </div>
</section>`,
});

console.log('built →', OUT, existsSync(`${OUT}/index.html`) ? 'ok' : 'FAILED');
