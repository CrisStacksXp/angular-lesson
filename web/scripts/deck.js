/**
 * deck.js — navegação e transição de slides.
 *
 * Regra anti-flash: o estado inicial do slide que entra (opacidade e posição)
 * é aplicado com GSAP ANTES de adicionar a classe `is-active`. A animação
 * usa apenas `to()` — nunca `fromTo()` depois do slide já estar visível.
 */
(function (global) {
  'use strict';

  const AL = global.AngularLesson;
  const { config, state, dom, utils } = AL;

  let ready = false;

  function hideSlide(slide) {
    slide.toggleAttribute('inert', true);
    slide.setAttribute('aria-hidden', 'true');
  }

  function clearReveal(slide, gsap) {
    if (!gsap) return;
    const targets = utils.revealTargets(slide);
    if (targets.length) gsap.set(targets, { clearProps: 'opacity,transform' });
  }

  function cancelTransition() {
    if (!state.transition) return;
    state.transition.kill();
    state.transition = null;
  }

  function finalize(current) {
    state.transition = null;
    const gsap = utils.gsap();

    state.slides.forEach((slide) => {
      if (slide === current) return;
      slide.classList.remove('is-active');
      hideSlide(slide);
      if (gsap) gsap.set(slide, { clearProps: 'all' });
      clearReveal(slide, gsap);
    });

    if (gsap) {
      gsap.set(current, { clearProps: 'opacity,transform,zIndex' });
      clearReveal(current, gsap);
    }
  }

  function prepareIncoming(next, previous, direction, crossfade, intro, gsap) {
    const targets = utils.revealTargets(next);

    gsap.killTweensOf([next, previous].filter(Boolean));
    if (targets.length) gsap.killTweensOf(targets);

    // Feito enquanto `next` ainda está oculto pelo CSS: o navegador nunca
    // pinta o conteúdo cheio antes do início da animação.
    gsap.set(next, {
      opacity: 0,
      x: crossfade ? direction * 44 : 0,
      zIndex: 2,
    });
    if (targets.length) gsap.set(targets, { opacity: 0, y: 16 });
    if (previous && previous !== next) gsap.set(previous, { zIndex: 1 });

    return targets;
  }

  function animateIncoming(next, previous, targets, crossfade, intro, gsap) {
    const reveal = {
      opacity: 1,
      y: 0,
      duration: 0.5,
      stagger: 0.055,
      ease: 'power3.out',
      clearProps: 'opacity,transform',
    };

    if (crossfade) {
      const timeline = gsap.timeline({ onComplete: () => finalize(next) });
      timeline.to(previous, {
        opacity: 0,
        x: directionSign(previous, next) * -26,
        duration: 0.32,
        ease: 'power2.inOut',
        onComplete: () => {
          // O slide que sai deixa de ser interativo assim que termina o fade,
          // sem esperar a revelação do conteúdo do slide que entra.
          if (state.slides[state.index] === previous) return;
          previous.classList.remove('is-active');
          hideSlide(previous);
          gsap.set(previous, { clearProps: 'all' });
          clearReveal(previous, gsap);
        },
      }, 0);
      timeline.to(next, { opacity: 1, x: 0, duration: 0.46, ease: 'power2.out' }, 0.04);
      if (targets.length) timeline.to(targets, reveal, 0.2);
      return timeline;
    }

    if (intro) {
      const timeline = gsap.timeline({ onComplete: () => finalize(next) });
      timeline.to(next, { opacity: 1, duration: 0.18, ease: 'power1.out' }, 0.04);
      if (targets.length) timeline.to(targets, reveal, 0.1);
      return timeline;
    }

    return null;
  }

  function directionSign(previous, next) {
    const from = state.slides.indexOf(previous);
    const to = state.slides.indexOf(next);
    return to >= from ? 1 : -1;
  }

  function setActiveSlide(next, previous, { animate, firstRender }) {
    const gsap = utils.gsap();
    const canAnimate = utils.canAnimate();
    const crossfade = Boolean(animate && previous && previous !== next && gsap && canAnimate);
    const intro = Boolean(firstRender && gsap && canAnimate);

    cancelTransition();

    // Etapa 1 — preparar estados antes de qualquer mudança de visibilidade.
    const targets = crossfade || intro
      ? prepareIncoming(next, previous, directionSign(previous, next), crossfade, intro, gsap)
      : [];

    // Etapa 2 — ativar o slide já com o estado inicial preparado.
    state.slides.forEach((slide) => {
      if (slide === next || slide === previous) return;
      slide.classList.remove('is-active');
      hideSlide(slide);
      utils.clearProps(slide);
      clearReveal(slide, gsap);
    });

    next.classList.add('is-active');
    next.removeAttribute('inert');
    next.setAttribute('aria-hidden', 'false');

    // Etapa 3 — animar a partir do estado preparado (sem "fromTo").
    const timeline = animateIncoming(next, previous, targets, crossfade, intro, gsap);
    if (timeline) {
      state.transition = timeline;
      return;
    }

    if (previous && previous !== next) {
      previous.classList.remove('is-active');
      hideSlide(previous);
    }
    utils.clearProps(state.slides);
    state.slides.forEach((slide) => clearReveal(slide, gsap));
  }

  function focusSlide(slide) {
    const heading = slide.querySelector('h1, h2');
    if (!heading) return;

    global.setTimeout(() => {
      heading.focus({ preventScroll: true });
    }, config.FOCUS_DELAY);
  }

  function updateDots(index) {
    if (!dom.dots) return;

    Array.from(dom.dots.children).forEach((dot, dotIndex) => {
      if (dotIndex === index) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });

    const activeDot = dom.dots.children[index];
    if (!activeDot || dom.dots.scrollWidth <= dom.dots.clientWidth) return;

    const left = activeDot.offsetLeft - dom.dots.clientWidth / 2 + activeDot.offsetWidth / 2;
    dom.dots.scrollTo({ left, behavior: utils.canAnimate() ? 'smooth' : 'auto' });
  }

  function updateDrawer(current) {
    dom.drawerLinks.forEach((link) => {
      const isCurrent = link.dataset.chapterLink === current.dataset.chapter;
      link.classList.toggle('is-current', isCurrent);
      if (isCurrent) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  function updateInterface(current) {
    const index = state.index;
    const total = state.slides.length;

    if (dom.current) dom.current.textContent = String(index + 1);
    if (dom.progressBar) dom.progressBar.style.width = `${((index + 1) / total) * 100}%`;
    if (dom.progress) dom.progress.setAttribute('aria-valuenow', String(index + 1));

    const chapterLabel = config.CHAPTERS[current.dataset.chapter];
    if (dom.chapterLabel && chapterLabel) dom.chapterLabel.textContent = chapterLabel;

    if (dom.prev) dom.prev.disabled = index === 0;
    if (dom.next) dom.next.disabled = index === total - 1;

    updateDots(index);
    updateDrawer(current);
    global.document.title = `${current.dataset.title || 'Apresentação'} · Angular Lesson`;
  }

  function updateHash(slide) {
    const hash = `${config.HASH_PREFIX}${slide.id}`;
    if (global.location.hash === hash) return;

    try {
      global.history.replaceState(null, '', hash);
    } catch {
      global.location.hash = hash;
    }
  }

  function indexFromHash() {
    if (!global.location.hash.startsWith(config.HASH_PREFIX)) return -1;
    const id = decodeURIComponent(global.location.hash.slice(config.HASH_PREFIX.length));
    return state.slides.findIndex((slide) => slide.id === id);
  }

  function goTo(targetIndex, options = {}) {
    const total = state.slides.length;
    const index = utils.clamp(targetIndex, 0, total - 1);
    const next = state.slides[index];
    const previous = state.slides[state.index];
    const firstRender = !ready;

    if (!firstRender && next === previous) {
      if (options.focus !== false) focusSlide(next);
      return;
    }

    ready = true;
    state.index = index;
    setActiveSlide(next, previous, {
      animate: options.animate !== false,
      firstRender,
    });

    updateInterface(next);
    updateHash(next);
    if (options.focus !== false) focusSlide(next);
  }

  function buildDots() {
    if (!dom.dots) return;

    const fragment = global.document.createDocumentFragment();

    state.slides.forEach((slide, index) => {
      const button = global.document.createElement('button');
      button.type = 'button';
      button.className = 'dot';
      button.dataset.index = String(index);
      button.setAttribute(
        'aria-label',
        `Ir para o slide ${index + 1}: ${slide.dataset.title || ''}`.trim(),
      );

      const mark = global.document.createElement('span');
      mark.className = 'dot__mark';
      mark.setAttribute('aria-hidden', 'true');

      button.appendChild(mark);
      fragment.appendChild(button);
    });

    dom.dots.replaceChildren(fragment);
  }

  function init() {
    buildDots();
    const hashIndex = indexFromHash();
    goTo(hashIndex >= 0 ? hashIndex : 0, { animate: false, focus: false });
  }

  AL.modules.deck = {
    init,
    goTo,
    indexFromHash,
    next: () => goTo(state.index + 1),
    previous: () => goTo(state.index - 1),
  };
})(window);
