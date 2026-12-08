/* Interface compartilhada: cabeçalho, menu mobile, progresso de leitura e galeria. Funciona sem GSAP. */
(() => {
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('[data-header]');
  const progress = document.querySelector('[data-progress]');

  /* Cabeçalho transparente sobre o topo; sólido ao rolar */
  let ticking = false;
  let lastY = window.scrollY;
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('is-solid', y > 24);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
    }
    lastY = y;
    ticking = false;
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* Menu mobile */
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');
  if (toggle && menu) {
    menu.querySelectorAll(':scope > a').forEach((anchor, index) => anchor.style.setProperty('--i', index));
    const label = toggle.querySelector('.sr-only');
    const mobile = window.matchMedia('(max-width: 960px)');
    const setOpen = (open) => {
      root.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      label.textContent = open ? 'Fechar menu' : 'Abrir menu';
      menu.inert = mobile.matches && !open;
    };
    setOpen(false);
    toggle.addEventListener('click', () => { setOpen(!root.classList.contains('menu-open')); if (root.classList.contains('menu-open')) menu.querySelector('a').focus(); });
    menu.addEventListener('click', (event) => { if (event.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && root.classList.contains('menu-open')) { setOpen(false); toggle.focus(); } });
    mobile.addEventListener('change', () => setOpen(false));
  }

  /* Galeria com lightbox */
  const dialog = document.querySelector('[data-lightbox]');
  const items = [...document.querySelectorAll('[data-gallery-item]')];
  if (dialog && items.length && typeof dialog.showModal === 'function') {
    const image = dialog.querySelector('[data-lb-image]');
    const caption = dialog.querySelector('[data-lb-caption]');
    const count = dialog.querySelector('[data-lb-count]');
    let current = 0;
    let opener;
    let closing = false;

    function show(index, animate = true) {
      current = (index + items.length) % items.length;
      const source = items[current].querySelector('img');
      const apply = () => {
        image.src = source.currentSrc || source.src;
        image.alt = source.alt;
        caption.textContent = source.alt;
        count.textContent = 'Foto ' + (current + 1) + ' de ' + items.length;
        dialog.classList.remove('is-swapping');
      };
      if (animate && !reduced.matches && dialog.open) {
        dialog.classList.add('is-swapping');
        setTimeout(apply, 150);
      } else apply();
    }
    function open(index) {
      opener = document.activeElement;
      closing = false;
      show(index, false);
      dialog.showModal();
      requestAnimationFrame(() => dialog.classList.add('is-open'));
      dialog.querySelector('[data-lb-close]').focus();
    }
    function close() {
      if (closing) return;
      closing = true;
      dialog.classList.remove('is-open');
      setTimeout(() => { dialog.close(); opener?.focus(); }, reduced.matches ? 0 : 280);
    }
    items.forEach((item, index) => item.addEventListener('click', () => open(index)));
    dialog.querySelector('[data-lb-close]').addEventListener('click', close);
    dialog.querySelector('[data-lb-prev]').addEventListener('click', () => show(current - 1));
    dialog.querySelector('[data-lb-next]').addEventListener('click', () => show(current + 1));
    dialog.addEventListener('cancel', (event) => { event.preventDefault(); close(); });
    dialog.addEventListener('click', (event) => { if (event.target === dialog || event.target.classList.contains('lb-stage')) close(); });
    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') show(current - 1);
      if (event.key === 'ArrowRight') show(current + 1);
    });
    let startX;
    dialog.addEventListener('touchstart', (event) => { startX = event.changedTouches[0].clientX; }, { passive: true });
    dialog.addEventListener('touchend', (event) => {
      if (startX === undefined) return;
      const dx = event.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 48) show(current + (dx < 0 ? 1 : -1));
      startX = undefined;
    }, { passive: true });
  }

  /* Fotos do hero passando em sequência: pausável, acessível e sem movimento com prefers-reduced-motion */
  const stage = document.querySelector('[data-hero-slides]');
  if (stage) {
    const slides = [...stage.querySelectorAll('[data-slide]')];
    const dots = [...document.querySelectorAll('[data-dot]')];
    const controls = document.querySelector('.hero-controls');
    const pause = document.querySelector('[data-hero-pause]');
    const caption = document.querySelector('[data-hero-caption]');
    const interval = 6500;
    let index = 0;
    let timer;
    let paused = reduced.matches;

    function show(next) {
      index = (next + slides.length) % slides.length;
      const slide = slides[index];
      const photo = slide.querySelector('img');
      const apply = () => {
        slides.forEach((item, i) => item.classList.toggle('is-active', i === index));
        dots.forEach((dot, i) => { dot.classList.toggle('is-active', i === index); i === index ? dot.setAttribute('aria-current', 'true') : dot.removeAttribute('aria-current'); });
        if (caption) {
          caption.href = slide.dataset.href;
          caption.querySelector('[data-caption-place]').textContent = slide.dataset.place;
          caption.querySelector('[data-caption-detail]').textContent = slide.dataset.detail;
        }
      };
      photo.loading = 'eager';
      Promise.race([photo.decode().catch(() => {}), new Promise((done) => setTimeout(done, 900))]).then(apply);
    }
    function schedule() {
      clearTimeout(timer);
      if (!paused && !document.hidden) timer = setTimeout(() => { show(index + 1); schedule(); }, interval);
    }
    function setPaused(value) {
      paused = value;
      pause?.classList.toggle('is-paused', paused);
      controls?.classList.toggle('is-paused', paused);
      pause?.setAttribute('aria-label', paused ? 'Retomar a sequência de fotos' : 'Pausar a sequência de fotos');
      if (!paused) { dots[index]?.classList.remove('is-active'); void controls?.offsetWidth; dots[index]?.classList.add('is-active'); }
      schedule();
    }
    dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i); schedule(); }));
    pause?.addEventListener('click', () => setPaused(!paused));
    document.addEventListener('visibilitychange', schedule);
    setPaused(paused);
  }
})();
