/* Atelier Tori — comportements du site (sans dépendance) */
(() => {
  const EN = document.documentElement.lang === 'en';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const icon = (d, vb = '0 0 24 24') => `<svg viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="1.2"><path d="${d}"/></svg>`;

  /* ---- En-tête : le nom « Atelier Tori » s'efface dès qu'on défile ---- */
  // Le nom reste affiché au chargement ; il ne s'efface qu'après un vrai défilement.
  const header = document.querySelector('.site-header');
  let armed = false;
  const onScroll = () => { if (armed) header.classList.toggle('is-scrolled', scrollY > 160); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('load', () => setTimeout(() => { armed = true; onScroll(); }, 600));

  /* ---- Menu mobile ---- */
  const toggle = document.querySelector('.menu-toggle');
  toggle?.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    toggle.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('menu-open')));

  /* ---- Parallaxe des images de fond (comme sur Wix : l'image défile à 80 % de la vitesse) ---- */
  const bgs = [...document.querySelectorAll('.panel-bg')];
  if (bgs.length && !reduce) {
    const K = 0.2;
    let ticking = false;
    const size = () => bgs.forEach(bg => {
      const H = bg.parentElement.offsetHeight, vh = innerHeight;
      bg.style.top = `${-Math.round(K * vh)}px`;
      bg.style.height = `${Math.round(H + K * vh + K * H)}px`;
    });
    const update = () => {
      const vh = innerHeight;
      bgs.forEach(bg => {
        const r = bg.parentElement.getBoundingClientRect();
        if (r.bottom < -50 || r.top > vh + 50) return;
        const ty = Math.max(-K * r.height, Math.min(K * vh, K * r.top));
        bg.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
      });
      ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', () => { size(); update(); });
    size(); update();
  }

  /* ---- Apparition douce des textes ---- */
  const fades = document.querySelectorAll('.fade');
  if (reduce || !('IntersectionObserver' in window)) fades.forEach(el => el.classList.add('is-in'));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .15 });
    fades.forEach(el => io.observe(el));
  }

  /* ---- Diaporamas en fondu (collections, matériaux) ---- */
  document.querySelectorAll('[data-slideshow]').forEach(root => {
    const slides = [...root.querySelectorAll('.slide')];
    const counts = root.querySelectorAll('[data-count]');
    const delay = +root.dataset.slideshow || 4000;
    let i = 0, timer = null;
    const loadNear = k => [k, (k + 1) % slides.length].forEach(n => {
      const img = slides[n].querySelector('img[data-src]');
      if (img) { img.src = img.dataset.src; if (img.dataset.srcset) img.srcset = img.dataset.srcset; img.removeAttribute('data-src'); }
    });
    const show = k => {
      slides[i].classList.remove('is-active');
      i = (k + slides.length) % slides.length;
      loadNear(i);
      slides[i].classList.add('is-active');
      counts.forEach(c => c.textContent = `${i + 1}/${slides.length}`);
    };
    const play = () => { if (!reduce) { clearInterval(timer); timer = setInterval(() => show(i + 1), delay); } };
    root.querySelectorAll('[data-prev]').forEach(b => b.addEventListener('click', () => { show(i - 1); play(); }));
    root.querySelectorAll('[data-next]').forEach(b => b.addEventListener('click', () => { show(i + 1); play(); }));
    let x0 = null;
    root.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    root.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) { show(i + (dx < 0 ? 1 : -1)); play(); }
      x0 = null;
    });
    loadNear(0);
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? play() : clearInterval(timer)));
    io.observe(root);
  });

  /* ---- Bandeaux horizontaux (design 3D) ---- */
  document.querySelectorAll('[data-rail]').forEach(wrap => {
    const rail = wrap.querySelector('.rail');
    const step = () => (rail.firstElementChild?.getBoundingClientRect().width || rail.clientWidth * .8);
    const go = dir => {
      const end = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
      if (dir > 0 && end) rail.scrollTo({ left: 0, behavior: 'smooth' });
      else rail.scrollBy({ left: dir * step(), behavior: reduce ? 'auto' : 'smooth' });
    };
    wrap.querySelector('.rail-arrow.prev')?.addEventListener('click', () => go(-1));
    wrap.querySelector('.rail-arrow.next')?.addEventListener('click', () => go(1));
    const auto = +wrap.dataset.rail;
    if (auto && !reduce) {
      let t = setInterval(() => go(1), auto);
      wrap.addEventListener('pointerenter', () => clearInterval(t));
      wrap.addEventListener('pointerleave', () => { clearInterval(t); t = setInterval(() => go(1), auto); });
    }
  });

  /* ---- Visionneuse plein écran (galerie) ---- */
  const groups = {};
  document.querySelectorAll('[data-lightbox]').forEach(el => (groups[el.dataset.lightbox] ||= []).push(el));
  if (!Object.keys(groups).length) return;
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.innerHTML = `<img class="lightbox-img" alt="">
    <button class="lb-btn lb-close" aria-label="${EN ? 'Close' : 'Fermer'}">${icon('M5 5l14 14M19 5L5 19')}</button>
    <button class="lb-btn lb-prev" aria-label="${EN ? 'Previous' : 'Précédente'}">${icon('M15 4l-8 8 8 8')}</button>
    <button class="lb-btn lb-next" aria-label="${EN ? 'Next' : 'Suivante'}">${icon('M9 4l8 8-8 8')}</button>
    <div class="lb-count"></div>`;
  document.body.appendChild(lb);
  const img = lb.querySelector('.lightbox-img'), cnt = lb.querySelector('.lb-count');
  let list = [], idx = 0;
  const show = k => {
    idx = (k + list.length) % list.length;
    const href = list[idx].getAttribute('href');
    img.classList.add('is-loading');
    const pre = new Image();
    pre.onload = () => { img.src = href; img.alt = list[idx].querySelector('img')?.alt || ''; img.classList.remove('is-loading'); };
    pre.src = href;
    cnt.textContent = `${idx + 1}/${list.length}`;
  };
  const close = () => { lb.classList.remove('is-open'); document.body.style.overflow = ''; };
  Object.values(groups).forEach(els => els.forEach((el, k) => el.addEventListener('click', e => {
    e.preventDefault(); list = els; show(k); lb.classList.add('is-open'); document.body.style.overflow = 'hidden';
  })));
  lb.querySelector('.lb-close').onclick = close;
  lb.querySelector('.lb-prev').onclick = () => show(idx - 1);
  lb.querySelector('.lb-next').onclick = () => show(idx + 1);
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

/* Onglet du navigateur : « Atelier Tori | À propos » quand la section À propos est à l'écran (accueil) */
(() => {
  const about = document.getElementById('a-propos');
  if (!about || !('IntersectionObserver' in window)) return;
  const base = document.title;
  new IntersectionObserver(([e]) => { document.title = e.isIntersecting ? (document.documentElement.lang === 'en' ? 'Atelier Tori | About' : 'Atelier Tori | À propos') : base; }, { threshold: 0.5 }).observe(about);
})();

/* Choix de la langue : mémorisé (partagé avec l'outil Noko), puis on ouvre la page correspondante */
document.querySelectorAll('.lang-switch').forEach(a => a.addEventListener('click', () => {
  try { localStorage.setItem('tori-lang', a.dataset.lang); } catch (e) {}
  a.href = a.getAttribute('href').split('#')[0] + location.hash;
  // position de lecture : section visible + décalage dans la section, pour retomber au même endroit dans l'autre langue
  try {
    const secs = [...document.querySelectorAll('main > section, main > .panel')];
    let i = secs.findIndex(e => e.getBoundingClientRect().bottom > 1);
    if (i < 0) i = 0;
    const r = secs[i] ? secs[i].getBoundingClientRect() : null;
    sessionStorage.setItem('tori-pos', JSON.stringify({ to: new URL(a.href).pathname.replace(/index\.html$/, ''), i, off: r ? -r.top : scrollY, y: scrollY }));
  } catch (e) {}
}));
/* Arrivée par le sélecteur de langue : on reprend la lecture là où on était (même section, même décalage) */
(() => {
  let p; try { p = JSON.parse(sessionStorage.getItem('tori-pos') || 'null'); sessionStorage.removeItem('tori-pos'); } catch (e) {}
  if (!p || p.to !== location.pathname.replace(/index\.html$/, '')) return;
  const go = () => {
    const secs = [...document.querySelectorAll('main > section, main > .panel')];
    const t = secs[p.i];
    scrollTo({ top: t ? t.getBoundingClientRect().top + scrollY + p.off : p.y, behavior: 'instant' });
  };
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  go(); addEventListener('load', go);
})();
