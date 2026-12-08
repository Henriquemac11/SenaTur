/* Movimento da página inicial. Cada efeito tem uma função: guiar o olhar, dar profundidade às fotos ou contar a viagem.
   Sem GSAP (ou com prefers-reduced-motion) o conteúdo continua completo e visível. */
(() => {
  window.__movimento = true;
  const root = document.documentElement;
  const gsap = window.gsap;
  const scrollTrigger = window.ScrollTrigger;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Filtro de destinos: reordena os "slots" da composição assimétrica */
  const filters = document.querySelector('[data-world-filters]');
  if (filters) {
    const cards = [...document.querySelectorAll('[data-world-card]')];
    const buttons = [...filters.querySelectorAll('button')];
    const status = document.querySelector('[data-world-status]');
    filters.hidden = false;
    for (const button of buttons) {
      button.addEventListener('click', () => {
        const selection = button.dataset.worldFilter;
        for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
        let slot = 0;
        for (const card of cards) {
          card.hidden = selection !== 'all' && !card.dataset.worldTags.split(' ').includes(selection);
          if (!card.hidden) card.dataset.slot = String(++slot);
        }
        const shown = cards.filter((card) => !card.hidden);
        status.textContent = shown.length + (shown.length === 1 ? ' destino exibido.' : ' destinos exibidos.');
        if (gsap && !reduced.matches) gsap.fromTo(shown, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .5, stagger: .07, ease: 'power3.out', overwrite: true, clearProps: 'opacity,transform' });
        if (scrollTrigger) scrollTrigger.refresh();
      });
    }
  }

  if (!gsap) { root.classList.add('motion-ready'); return; }
  if (scrollTrigger) gsap.registerPlugin(scrollTrigger);

  /* Entrada do hero: foto assenta, título sobe por linhas, depois o restante */
  const hero = document.querySelector('[data-hero]');
  if (hero) {
    const lines = hero.querySelectorAll('[data-hero-line] > span');
    const rest = hero.querySelectorAll('[data-hero-anim]');
    const media = hero.querySelector('[data-hero-media]');
    if (reduced.matches) {
      root.classList.add('motion-ready');
    } else {
      gsap.set(lines, { yPercent: 115 });
      gsap.set(rest, { opacity: 0, y: 18 });
      gsap.set(media, { scale: 1.14 });
      root.classList.add('motion-ready');
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .to(media, { scale: 1, duration: 2.4, ease: 'power2.out' }, 0)
        .to(hero.querySelector('.hero-kicker'), { opacity: 1, y: 0, duration: .8 }, .25)
        .to(lines, { yPercent: 0, duration: 1.1, stagger: .14 }, .4)
        .to(hero.querySelector('.hero-lead'), { opacity: 1, y: 0, duration: .9 }, 1.1)
        .to(hero.querySelector('.hero-actions'), { opacity: 1, y: 0, duration: .8 }, 1.3)
        .to(hero.querySelector('.hero-caption'), { opacity: 1, y: 0, duration: .8 }, 1.6)
        .set([...rest, ...lines], { clearProps: 'transform,opacity' });
    }
  } else root.classList.add('motion-ready');

  if (!scrollTrigger || reduced.matches) return;
  const motion = gsap.matchMedia();

  /* Revelação das seções */
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    for (const section of document.querySelectorAll('[data-reveal]')) {
      gsap.from(section.children, {
        opacity: 0, y: 26, duration: .9, stagger: .12, ease: 'power3.out', clearProps: 'opacity,transform',
        scrollTrigger: { trigger: section, start: 'top 86%', once: true },
      });
    }
    for (const card of document.querySelectorAll('.trip-mosaic .trip-card, .world-card')) {
      gsap.from(card, {
        opacity: 0, y: 36, duration: .9, ease: 'power3.out', clearProps: 'opacity,transform',
        scrollTrigger: { trigger: card, start: 'top 90%', once: true },
      });
    }
    for (const item of document.querySelectorAll('.gallery-item')) {
      gsap.from(item, { opacity: 0, scale: .94, duration: .8, ease: 'power3.out', clearProps: 'opacity,transform', scrollTrigger: { trigger: item, start: 'top 92%', once: true } });
    }
  });

  /* Profundidade: só em telas grandes com mouse (parallax pesado fica fora do celular) */
  motion.add('(min-width: 961px) and (hover: hover) and (prefers-reduced-motion: no-preference)', () => {
    if (hero) {
      gsap.to(hero.querySelector('[data-hero-media]'), { yPercent: 9, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to(hero.querySelector('.hero-inner'), { yPercent: -7, opacity: .35, ease: 'none', scrollTrigger: { trigger: hero, start: '40% top', end: 'bottom top', scrub: true } });
    }
    for (const photo of document.querySelectorAll('[data-speed]')) {
      const amplitude = (Number(photo.dataset.speed) - 1) * 60;
      gsap.fromTo(photo, { yPercent: amplitude }, { yPercent: -amplitude, ease: 'none', scrollTrigger: { trigger: '.exp-grid', start: 'top bottom', end: 'bottom top', scrub: .6 } });
    }
    const cta = document.querySelector('[data-cta-media]');
    if (cta) {
      gsap.fromTo(cta, { clipPath: 'inset(9% 7% round 18px)' }, { clipPath: 'inset(0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: '.final-cta', start: 'top 92%', end: 'top 25%', scrub: true } });
      gsap.fromTo(cta.querySelector('img'), { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.final-cta', start: 'top bottom', end: 'bottom top', scrub: true } });
    }
  });

  /* Rota que se desenha com a rolagem (todas as telas, só transform/máscara) */
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    const mask = document.querySelector('[data-route-mask]');
    if (!mask) return;
    const length = mask.getTotalLength();
    gsap.set(mask, { strokeDasharray: length, strokeDashoffset: length });
    gsap.to(mask, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.journey', start: 'top 70%', end: 'bottom 70%', scrub: .5 } });
  });
})();
