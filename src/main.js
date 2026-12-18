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
    const names = ['objekt', 'brodinski', 'djrum', 'dvs1', 'eris-drew', 'and-many-more', 'something', 'is-almost', 'everything', 'horst-yellow'];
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
})();
