/* altijd bovenaan beginnen, behalve bij een #anker */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo(0, location.hash ? window.scrollY : 0);
window.addEventListener('pageshow', (e) => { if (e.persisted && !location.hash) window.scrollTo(0, 0); });
(() => {
  const doc = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = matchMedia('(pointer: coarse)').matches;

  /* ── Header-logo verschijnt pas na de hero (op home staat het grote logo al) ── */
  if (document.getElementById('stage')) {
    document.body.classList.add('is-home');
    const onScroll = () => document.body.classList.toggle('scrolled', scrollY > innerHeight * 0.45);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Menu (mobile) ── */
  const burger = document.querySelector('.burger');
  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
  };
  burger?.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  document.querySelectorAll('.nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));

  /* ── Background gradient (green / purple / red) ── */
  const setBg = (name) => name && document.body.dataset.bg !== name && (document.body.dataset.bg = name);
  const zones = [...document.querySelectorAll('section[data-bg], article[data-bg]')].filter((el) => el.closest('main'));
  if (zones.length > 1 && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setBg(e.target.dataset.bg)),
      { rootMargin: '-45% 0px -45% 0px' }
    );
    zones.forEach((z) => io.observe(z));
  }

  /* ── Slap-in reveal ── */
  const revealEls = document.querySelectorAll('.reveal, .slap');
  if ('IntersectionObserver' in window && !reduce) {
    const io2 = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io2.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    revealEls.forEach((el) => io2.observe(el));
  } else revealEls.forEach((el) => el.classList.add('in'));

  /* ── Draggable stickers ── */
  let zTop = 20;
  const makeDraggable = (el) => {
    if (el.__drag) return;
    el.__drag = true;
    let sx = 0, sy = 0, ox = 0, oy = 0, id = null, moved = false;
    el.addEventListener('pointerdown', (e) => {
      if (coarse || e.button > 0) return;
      id = e.pointerId;
      el.setPointerCapture(id);
      sx = e.clientX; sy = e.clientY;
      ox = parseFloat(el.style.getPropertyValue('--dx')) || 0;
      oy = parseFloat(el.style.getPropertyValue('--dy')) || 0;
      el.classList.add('dragging');
      el.style.zIndex = ++zTop;
      moved = false;
      e.preventDefault();
    });
    el.addEventListener('pointermove', (e) => {
      if (e.pointerId !== id) return;
      moved = true;
      el.style.setProperty('--dx', ox + e.clientX - sx + 'px');
      el.style.setProperty('--dy', oy + e.clientY - sy + 'px');
    });
    const end = (e) => {
      if (e.pointerId !== id) return;
      id = null;
      el.classList.remove('dragging');
      el.classList.add('stuck');
      setTimeout(() => el.classList.remove('stuck'), 350);
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('dragstart', (e) => e.preventDefault());
  };
  document.querySelectorAll('[data-drag]').forEach(makeDraggable);

  /* ── Click-to-stick in the hero ── */
  const stage = document.getElementById('stage');
  if (stage) {
    const names = ['objekt', 'brodinski', 'djrum', 'dvs1', 'eris-drew', 'and-many-more', 'something', 'is-almost', 'everything', 'logo4'];
    const stuck = [];
    const hero = stage.closest('.hero');
    hero.addEventListener('click', (e) => {
      if (e.target.closest('a, button, [data-drag], .st')) return;
      const r = hero.getBoundingClientRect();
      const im = document.createElement('img');
      const n = names[Math.floor(Math.random() * names.length)];
      im.src = `img/${n}.webp`;
      im.alt = '';
      im.className = 'stuck-st st';
      im.setAttribute('data-drag', '');
      const w = 90 + Math.random() * 140;
      im.style.cssText = `left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;width:${w}px;--r:${(Math.random() * 40 - 20).toFixed(1)}deg;`;
      hero.appendChild(im);
      makeDraggable(im);
      stuck.push(im);
      if (stuck.length > 18) stuck.shift().remove();
    });
  }

  /* ── Timetable tabs ── */
  const tabs = [...document.querySelectorAll('.tab')];
  if (tabs.length) {
    const show = (key, push = true) => {
      tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.day === key)));
      document.querySelectorAll('.day').forEach((d) => (d.hidden = d.id !== 'day-' + key));
      const t = tabs.find((x) => x.dataset.day === key);
      setBg(t?.dataset.bg);
      document.querySelectorAll('.day:not([hidden]) .reveal').forEach((el) => el.classList.add('in'));
      if (push) history.replaceState(null, '', '#' + key);
    };
    tabs.forEach((t) => t.addEventListener('click', () => show(t.dataset.day)));
    const h = location.hash.slice(1);
    if (tabs.some((t) => t.dataset.day === h)) show(h, false);
  }

  /* ═════ UPGRADE ═════ */
  const $ = (q, r = document) => r.querySelector(q);
  const $$ = (q, r = document) => [...r.querySelectorAll(q)];

  /* Aftellen naar do 6 mei 2027, 18:00 (Brussel) */
  const cd = $('#cd-d');
  if (cd) {
    const target = new Date('2027-05-06T18:00:00+02:00').getTime();
    const tick = () => {
      let d = Math.max(0, target - Date.now());
      const days = Math.floor(d / 864e5); d -= days * 864e5;
      const h = Math.floor(d / 36e5); d -= h * 36e5;
      const m = Math.floor(d / 6e4); d -= m * 6e4;
      const sec = Math.floor(d / 1e3);
      cd.textContent = String(days).padStart(3, '0');
      $('#cd-t').textContent = [h, m, sec].map((x) => String(x).padStart(2, '0')).join(':');
    };
    tick(); setInterval(tick, 1000);
  }

  /* Muis-parallax op de hero-wand */
  const wallEl = $('#wall-hero');
  if (wallEl && !coarse && !reduce) {
    wallEl.addEventListener('pointermove', (e) => {
      const r = wallEl.getBoundingClientRect();
      wallEl.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      wallEl.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    wallEl.addEventListener('pointerleave', () => { wallEl.style.setProperty('--px', 0); wallEl.style.setProperty('--py', 0); });
    $$('img', wallEl).forEach((img, i) => img.style.setProperty('--k', (3 + (i % 4) * 2) + 'px'));
    wallEl.style.cssText += ';';
  }

  /* Woordwissel in de titel */
  const swap = $('.swap');
  if (swap && !reduce) {
    const words = JSON.parse(swap.dataset.words);
    let i = 0;
    setInterval(() => {
      swap.classList.add('out');
      setTimeout(() => { i = (i + 1) % words.length; swap.textContent = words[i]; swap.classList.remove('out'); swap.style.animation = 'none'; void swap.offsetWidth; swap.style.animation = ''; }, 120);
    }, 850);
  }

  /* Tellers */
  const counters = $$('[data-count]');
  if (counters.length) {
    const run = (el) => {
      const n = +el.dataset.count, plus = 'plus' in el.dataset;
      if (reduce) { el.textContent = n + (plus ? '+' : ''); return; }
      const t0 = performance.now(), dur = 1400;
      const f = (t) => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))) + (k === 1 && plus ? '+' : ''); if (k < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    };
    const io3 = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { run(e.target); io3.unobserve(e.target); } }), { threshold: 0.4 });
    counters.forEach((c) => { c.textContent = '0'; io3.observe(c); });
  }

  /* Line-up-wand: elke rij vult de volle breedte */
  const fits = $$('.fit');
  const fit = () => fits.forEach((el) => {
    const row = el.parentElement, cs = getComputedStyle(row);
    const avail = row.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    el.style.fontSize = '100px';
    const w = el.getBoundingClientRect().width;
    el.style.fontSize = Math.min(avail / w * 100, 340) + 'px';
  });
  if (fits.length) { (document.fonts?.ready || Promise.resolve()).then(fit); addEventListener('resize', fit); }

  /* Plattegrond: zone <-> legenda */
  const link = (el, on) => { const z = el.dataset.zone; $$(`[data-zone="${z}"]`).forEach((x) => x.classList.toggle('on', on)); };
  $$('.zone, .lg').forEach((el) => {
    el.addEventListener('pointerenter', () => link(el, true)); el.addEventListener('pointerleave', () => link(el, false));
    el.addEventListener('focus', () => link(el, true)); el.addEventListener('blur', () => link(el, false));
  });

  /* Sticker-plakmuur */
  const pw = $('#plakwall');
  if (pw) {
    const COLS = { magenta: '#FF00FF', lime: '#00FF00', cyan: '#00C7AE', orange: '#FD4600', yellow: '#FFDB00', white: '#fff', red: '#FF0030' };
    const hint = $('.plakhint', pw);
    let z = 1;
    const place = (el, x, y) => { el.style.left = x + 'px'; el.style.top = y + 'px'; };
    const add = (src, x, y) => {
      const r = pw.getBoundingClientRect();
      if (x == null) { x = r.width * (0.15 + Math.random() * 0.7); y = r.height * (0.2 + Math.random() * 0.6); }
      let el;
      if (src.img) {
        el = document.createElement('img'); el.src = `img/${src.img}.webp`; el.alt = ''; el.draggable = false;
        el.style.setProperty('--w', Math.round(Math.min(r.width * 0.5, 160 + Math.random() * 260)) + 'px');
      } else {
        el = document.createElement('span'); el.textContent = src.text; el.className = 'ts';
        el.style.setProperty('--bgc', COLS[src.c] || '#fff'); el.style.setProperty('--fs', Math.round(46 + Math.random() * 70) + 'px');
      }
      el.classList.add('wi');
      el.style.setProperty('--r', (Math.random() * 30 - 15).toFixed(1) + 'deg');
      el.style.zIndex = ++z; place(el, x, y);
      let ox, oy, sx, sy, id = null;
      el.addEventListener('pointerdown', (e) => { id = e.pointerId; el.setPointerCapture(id); sx = e.clientX; sy = e.clientY; ox = parseFloat(el.style.left); oy = parseFloat(el.style.top); el.classList.add('drag'); el.style.zIndex = ++z; e.preventDefault(); });
      el.addEventListener('pointermove', (e) => { if (e.pointerId !== id) return; const r2 = pw.getBoundingClientRect(); place(el, Math.max(0, Math.min(r2.width, ox + e.clientX - sx)), Math.max(0, Math.min(r2.height, oy + e.clientY - sy))); });
      const end = (e) => { if (e.pointerId === id) { id = null; el.classList.remove('drag'); } };
      el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
      el.addEventListener('dblclick', () => el.remove());
      pw.appendChild(el); hint && (hint.style.display = 'none');
    };
    /* startmuur: een paar stickers staan er al */
    const seed = [['everything', .3, .2], ['logo6', .74, .24], ['something', .62, .62], ['is-almost', .22, .66], ['music2', .88, .8], ['logo9', .46, .42]];
    const seedRun = () => { const r = pw.getBoundingClientRect(); seed.forEach(([n, fx, fy]) => add({ img: n }, r.width * fx, r.height * fy)); [['MORE', 'magenta', .5, .45], ['06–08', 'yellow', .44, .85], ['★★★', 'cyan', .9, .5]].forEach(([t, c, fx, fy]) => add({ text: t, c }, r.width * fx, r.height * fy)); };
    seedRun();
    $$('.pal').forEach((b) => b.addEventListener('click', () => add(b.dataset.img ? { img: b.dataset.img } : { text: b.dataset.text, c: b.dataset.c })));
    $('#wall-random')?.addEventListener('click', () => { const bs = $$('.pal'); for (let i = 0; i < 8; i++) { const b = bs[Math.floor(Math.random() * bs.length)]; setTimeout(() => add(b.dataset.img ? { img: b.dataset.img } : { text: b.dataset.text, c: b.dataset.c }), i * 90); } });
    $('#wall-clear')?.addEventListener('click', () => { $$('.wi', pw).forEach((x) => x.remove()); hint && (hint.style.display = ''); });
  }

  /* Nieuwsbrief (nog niet gekoppeld) */
  const nl = $('#newsletter');
  nl?.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('#em').value.trim(), msg = $('#nl-msg');
    msg.textContent = /^\S+@\S+\.\S+$/.test(v) ? 'Vastgeplakt! (TODO: koppel een mailinglijst)' : 'Dat lijkt geen e-mailadres.';
  });

  /* ── stickers met vaste plek: de opmaak wisselt, rustig en afgestemd ── */
  (() => {
    const show = (items, from, to) => { items[from].classList.remove('on'); items[to].classList.add('on'); };
    /* hero: elke sticker wisselt op zijn eigen moment, maar de kleurverdeling blijft altijd goed */
    const slots = $$('[data-sync]').map((box) => ({ box, items: [...box.children], i: 0 }));
    if (slots.length) {
      const fixed = { 3: 'orange', 4: 'magenta' };   /* kleur van het vaste buurstickertje */
      const statics = ['orange', 'teal', 'magenta'];  /* everything, is almost, something */
      const col = (s) => s.items[s.i].dataset.c;
      const heroEl = $('.hero');
      const BGS = [['#FF0030', 'red'], ['#9295FA', 'purple'], ['#28FA9A', 'green']];
      let bgi = 0, bgName = 'red', moves = 0;
      const setBg = () => { bgName = BGS[bgi][1]; heroEl.style.setProperty('--hb', BGS[bgi][0]); };
      setBg();
      const ok = (k, c, strict) => {
        if (!c) return true;
        if (c === bgName) return false;
        if (slots[k - 1] && col(slots[k - 1]) === c) return false;
        if (slots[k + 1] && col(slots[k + 1]) === c) return false;
        if (!strict) return true;
        if (fixed[k] === c) return false;
        const n = slots.filter((s, x) => x !== k && col(s) === c).length + statics.filter((x) => x === c).length;
        return n < 2;
      };
      const next = (k) => {
        const s = slots[k];
        for (const strict of [true, false, null]) {
          for (let d = 1; d < s.items.length; d++) {
            const n = (s.i + d) % s.items.length;
            if (strict === null || ok(k, s.items[n].dataset.c, strict)) { show(s.items, s.i, n); s.i = n; if (++moves % 8 === 0) { bgi = (bgi + 1) % BGS.length; setBg(); slots.forEach((q, x) => { if (col(q) === bgName && x !== k) next(x); }); } return; }
          }
        }
      };
      slots.forEach((s, k) => s.box.addEventListener('click', (e) => { e.preventDefault(); next(k); }));
      if (!reduce) {
        /* alleen stickers die in beeld zijn doen mee, zodat de ronde zonder wachttijd opnieuw begint */
        const vis = new Set(slots.map((_, k) => k));
        if ('IntersectionObserver' in window) {
          vis.clear();
          const io = new IntersectionObserver((es) => es.forEach((en) => { const k = slots.findIndex((s) => s.box === en.target); en.isIntersecting ? vis.add(k) : vis.delete(k); }), { threshold: 0.2 });
          slots.forEach((s) => io.observe(s.box));
        }
        let t = 0;
        setInterval(() => {
          if (document.hidden) return;
          for (let d = 0; d < slots.length; d++) { const k = (t + d) % slots.length; if (vis.has(k)) { next(k); t = k + 1; return; } }
        }, 450);
      }
    }
    $$('[data-cyc]:not([data-sync])').forEach((box, bi) => {
      const items = [...box.children];
      if (items.length < 2) return;
      let i = 0;
      const go = () => { const n = (i + 1) % items.length; show(items, i, n); i = n; };
      box.addEventListener('click', (e) => { e.preventDefault(); go(); });
      if (reduce) return;
      setTimeout(() => setInterval(() => { if (!document.hidden) go(); }, 1600 + (bi % 4) * 300), 600 + bi * 250);
    });
  })();
})();
