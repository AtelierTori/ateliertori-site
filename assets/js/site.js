/* Atelier Tori — comportements du site (sans dépendance) */
(() => {
  document.documentElement.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- En-tête : transparent sur le héros, opaque ensuite, masqué en descendant ---- */
  const header = document.querySelector('.site-header');
  const hero = document.querySelector('.hero');
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    const overHero = hero && y < hero.offsetHeight - 90;
    header.classList.toggle('is-over-hero', !!overHero);
    header.classList.toggle('is-solid', !overHero && y > 10);
    const goingDown = y > lastY && y > 400;
    header.classList.toggle('is-hidden', goingDown && !document.body.classList.contains('menu-open'));
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Menu mobile ---- */
  const toggle = document.querySelector('.menu-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const open = document.body.classList.toggle('menu-open');
      toggle.setAttribute('aria-expanded', open);
    });
    document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => {
      document.body.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  /* ---- Apparitions au défilement ---- */
  const items = document.querySelectorAll('.reveal, .reveal-img');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(el => io.observe(el));
  }

  /* ---- Rails horizontaux : boutons, compteur, glisser à la souris ---- */
  document.querySelectorAll('[data-rail]').forEach(block => {
    const rail = block.querySelector('.rail');
    const slides = [...rail.children];
    const count = block.querySelector('.rail-count');
    const total = String(slides.length).padStart(2, '0');
    const current = () => {
      const left = rail.scrollLeft + 2;
      let i = 0;
      slides.forEach((s, k) => { if (s.offsetLeft - rail.offsetLeft - parseFloat(getComputedStyle(rail).paddingLeft) <= left) i = k; });
      if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4) i = slides.length - 1;
      return i;
    };
    const update = () => { if (count) count.textContent = String(current() + 1).padStart(2, '0') + ' / ' + total; };
    const go = dir => {
      const i = Math.max(0, Math.min(slides.length - 1, current() + dir));
      const pad = parseFloat(getComputedStyle(rail).paddingLeft);
      rail.scrollTo({ left: slides[i].offsetLeft - rail.offsetLeft - pad, behavior: reduce ? 'auto' : 'smooth' });
    };
    block.querySelector('[data-prev]')?.addEventListener('click', () => go(-1));
    block.querySelector('[data-next]')?.addEventListener('click', () => go(1));
    rail.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    update();

    // glisser à la souris (bureau)
    let down = false, startX = 0, startLeft = 0, moved = false;
    rail.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = false; startX = e.clientX; startLeft = rail.scrollLeft;
    });
    addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) { moved = true; rail.classList.add('is-dragging'); }
      rail.scrollLeft = startLeft - dx;
    });
    addEventListener('pointerup', () => {
      if (!down) return;
      down = false;
      if (moved) { rail.classList.remove('is-dragging'); go(0); }
    });
    rail.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  });

  /* ---- Visionneuse plein écran ---- */
  const groups = {};
  document.querySelectorAll('[data-lightbox]').forEach(el => {
    const g = el.dataset.lightbox;
    (groups[g] = groups[g] || []).push(el);
  });
  if (!Object.keys(groups).length) return;

  const icon = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="${d}"/></svg>`;
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Visionneuse');
  lb.innerHTML = `
    <img class="lightbox-img" alt="">
    <button class="lb-btn lb-close" aria-label="Fermer">${icon('M5 5l14 14M19 5L5 19')}</button>
    <button class="lb-btn lb-prev" aria-label="Image précédente">${icon('M15 4l-8 8 8 8')}</button>
    <button class="lb-btn lb-next" aria-label="Image suivante">${icon('M9 4l8 8-8 8')}</button>
    <div class="lb-count"></div>`;
  document.body.appendChild(lb);
  const img = lb.querySelector('.lightbox-img');
  const cnt = lb.querySelector('.lb-count');
  let list = [], idx = 0, lastFocus = null;

  const show = i => {
    idx = (i + list.length) % list.length;
    const el = list[idx];
    img.classList.add('is-loading');
    const src = el.getAttribute('href') || el.dataset.full;
    const pre = new Image();
    pre.onload = () => { img.src = src; img.alt = el.querySelector('img')?.alt || ''; img.classList.remove('is-loading'); };
    pre.src = src;
    cnt.textContent = `${idx + 1} / ${list.length}`;
  };
  const open = (g, i) => {
    list = groups[g]; lastFocus = document.activeElement;
    show(i); lb.classList.add('is-open'); document.body.style.overflow = 'hidden';
    lb.querySelector('.lb-close').focus();
  };
  const close = () => {
    lb.classList.remove('is-open'); document.body.style.overflow = '';
    lastFocus?.focus();
  };
  Object.entries(groups).forEach(([g, els]) => els.forEach((el, i) => el.addEventListener('click', e => { e.preventDefault(); open(g, i); })));
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', () => show(idx - 1));
  lb.querySelector('.lb-next').addEventListener('click', () => show(idx + 1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
  let tx = null;
  lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
    tx = null;
  });
})();
