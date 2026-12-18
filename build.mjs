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

const tiles = artists.map((a, i) => {
  const inner = `<span class="tile-n">${pad2(i + 1)}</span>${a.page ? '<span class="go">↗</span>' : ''}<span><span class="tile-name display">${esc(a.name)}</span><span class="tile-note">${esc(a.note || a.work || '')}</span></span>`;
  const style = `style="--bg:var(--${['yellow', 'cyan', 'lime', 'white', 'magenta'][i % 5]})"`;
  return a.page
    ? `<a class="tile feature reveal" ${style} href="${a.slug}.html">${inner}</a>`
    : `<div class="tile reveal" ${style}>${inner}</div>`;
}).join('\n');

const facts = practical.map((p) => `<div class="fact reveal"><dt class="label">${esc(p.k)}</dt><dd>${esc(p.v)}</dd></div>`).join('\n');
const tapeText = 'HORST ARTS &amp; MUSIC ★ 06–08.05.2027 ★ VILVOORDE ★ ASIAT PARK ★ SOMETHING IS ALMOST EVERYTHING ★ AND MANY MORE ★ ';
const tape = (cls) => `<div class="tape ${cls}"><div class="tape-in"><span>${tapeText}</span><span>${tapeText}</span><span>${tapeText}</span><span>${tapeText}</span></div></div>`;

page({
  file: 'index.html', title: 'Horst Arts & Music 2027 | 06–08.05.2027 Vilvoorde', bg: 'green', current: '',
  body: `
<section class="hero" data-bg="green" aria-label="Horst 2027">
  <h1 class="sr-only">Horst Arts &amp; Music Festival, 6 tot 8 mei 2027, Asiat park Vilvoorde. Something is almost everything.</h1>
  <div class="wall">
    <div class="cell c-logo slap">${im('horst-blue', 'Horst Festival', 'eager')}</div>
    <div class="cell c-some slap" style="animation-delay:.08s">${im('something', 'Something', 'eager')}</div>
    <div class="cell c-date slap" style="animation-delay:.16s">
      <span class="date-big display">6–8</span>
      <span class="date-sub"><b>MAY</b><span>2027</span><span>do · vr · za</span></span>
    </div>
    <div class="cell c-almost slap" style="animation-delay:.24s">${im('is-almost', 'is almost', 'eager')}</div>
    <div class="cell c-every slap" style="animation-delay:.32s">${im('everything', 'Everything', 'eager')}</div>
    <div class="cell c-more slap" style="animation-delay:.4s">${im('and-many-more', 'and many more', 'eager')}</div>
    <div class="cell c-place slap" style="animation-delay:.48s">
      <span class="place-big display">Vilvoorde <span>Asiat park</span></span>
      <span class="place-small label"><span>Arts overdag</span><span>Music ’s nachts</span><span>3 dagen</span></span>
    </div>
  </div>
</section>

<div class="tapes" aria-hidden="true">${tape('')}${tape('rev hollow')}</div>

<section class="theme" data-bg="green" aria-labelledby="theme-h">
  <div class="wrap theme-grid">
    <h2 id="theme-h" class="theme-title display reveal">Something is <i>almost</i> everything</h2>
    <p class="theme-text reveal">${esc(site.theme.replace('Something is almost everything. ', ''))}</p>
  </div>
</section>

<section class="sec" id="music" data-bg="purple" aria-labelledby="music-h">
  ${secBar('01', 'MUSIC', 'cyan', `${djs.length} namen + many more`, 'do 6 · vr 7 · za 8 mei', 'h2').replace('<h2 class="sec-title display">', '<h2 id="music-h" class="sec-title display">')}
  <div class="wrap sec-intro">
    <p class="reveal">Drie nachten lang draait alles om dansen. Van warme house en disco tot harde techno en bass: de line-up van Horst springt van hoek naar hoek. Klik op een naam voor meer.</p>
    <p class="row reveal"><a class="btn" href="timetable.html">Timetable →</a></p>
  </div>
  <div class="bands">
    ${bands}
    <div class="band more reveal" style="--bg:var(--white)"><span class="band-img">${im('and-many-more', 'and many more')}</span><span class="band-meta"><span>status</span><span>namen volgen</span></span><span class="band-go"></span></div>
  </div>
</section>

<div class="tapes" aria-hidden="true">${tape('rev')}</div>

<section class="sec" id="arts" data-bg="red" aria-labelledby="arts-h" style="padding-top:clamp(40px,6vw,80px)">
  ${secBar('02', 'ARTS', 'yellow', `${artists.length} makers`, 'installaties · objecten · performance', 'h2').replace('<h2 class="sec-title display">', '<h2 id="arts-h" class="sec-title display">')}
  <div class="wrap sec-intro">
    <p class="reveal">Overdag is Asiat park een tentoonstelling. Installaties, objecten, performances en workshops van makers die niet in hokjes denken. Je mag aanraken, meeplakken en meemaken.</p>
    <p></p>
  </div>
  <div class="tiles">
    ${tiles}
  </div>
</section>

<section class="sec" id="practical" data-bg="green" aria-labelledby="practical-h" style="padding-top:clamp(40px,6vw,80px)">
  ${secBar('03', 'PRACTICAL', 'magenta', 'alles voor je komt', 'zie ook FAQ', 'h2').replace('<h2 class="sec-title display">', '<h2 id="practical-h" class="sec-title display">')}
  <div class="wrap" style="padding-top:clamp(24px,3vw,44px)">
    <dl class="facts">
      ${facts}
    </dl>
    <div class="tickets reveal" id="tickets">
      <div>
        <h3 class="display">Tickets</h3>
        <p>Ticketverkoop start binnenkort. TODO: link en prijzen invullen in <code>src/data.mjs</code>.</p>
      </div>
      <a class="btn" href="faq.html">Eerst de FAQ →</a>
    </div>
  </div>
  <nav class="links" aria-label="Meer info">
    <a class="link-row" style="--bg:var(--cyan)" href="timetable.html"><span>Timetable</span><span>→</span></a>
    <a class="link-row" style="--bg:var(--yellow)" href="faq.html"><span>FAQ</span><span>→</span></a>
    <a class="link-row" style="--bg:var(--magenta)" href="about.html"><span>About</span><span>→</span></a>
  </nav>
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
  </div>
</section>`,
});

console.log('built →', OUT, existsSync(`${OUT}/index.html`) ? 'ok' : 'FAILED');
