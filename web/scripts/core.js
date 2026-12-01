/**
 * core.js — estado compartilhado, utilitários e bootstrap dos módulos.
 *
 * Os módulos são registrados em `window.AngularLesson.modules` e iniciados
 * pelo script.js. Não usamos ES modules para manter compatibilidade com file://.
 */
(function (global) {
  'use strict';

  if (global.AngularLesson) return;

  const makeMediaQuery = (query) => {
    if (typeof global.matchMedia === 'function') return global.matchMedia(query);
    return {
      matches: false,
      media: query,
      addEventListener() {},
      removeEventListener() {},
    };
  };

  const config = {
    CHAPTERS: {
      0: 'Abertura',
      1: 'Capítulo 1 · O que é Angular',
      2: 'Capítulo 2 · Ecossistema',
      3: 'Capítulo 3 · Ambiente',
      4: 'Capítulo 4 · Estrutura do projeto',
      5: 'Capítulo 5 · Tailwind CSS',
      6: 'Encerramento',
    },
    HASH_PREFIX: '#/',
    SWIPE_THRESHOLD: 56,
    FOCUS_DELAY: 90,
    BOOT_ORDER: ['deck', 'widgets', 'inputs', 'menu', 'motion'],
  };

  const state = {
    slides: [],
    index: 0,
    started: false,
    menuOpen: false,
    lastFocus: null,
    transition: null,
    reduced: makeMediaQuery('(prefers-reduced-motion: reduce)'),
    finePointer: makeMediaQuery('(pointer: fine)'),
  };

  const dom = {};

  const utils = {
    clamp: (value, min, max) => Math.min(Math.max(value, min), max),
    gsap: () => global.gsap || null,
    canAnimate: () => Boolean(global.gsap) && !state.reduced.matches,
    revealTargets: (slide) => Array.from(slide.querySelectorAll('[data-reveal]')),
    clearProps: (target, props = 'all') => {
      const gsap = utils.gsap();
      if (gsap && target) gsap.set(target, { clearProps: props });
    },
  };

  function cacheDom() {
    const doc = global.document;
    dom.deck = doc.getElementById('deck');
    dom.current = doc.querySelector('[data-current]');
    dom.chapterLabel = doc.querySelector('[data-chapter-label]');
    dom.progress = doc.querySelector('.progress');
    dom.progressBar = doc.querySelector('[data-progress]');
    dom.dots = doc.querySelector('[data-dots]');
    dom.prev = doc.querySelector('[data-nav="prev"]');
    dom.next = doc.querySelector('[data-nav="next"]');
    dom.menuButton = doc.querySelector('.menu-button');
    dom.drawer = doc.getElementById('chapter-menu');
    dom.drawerLinks = dom.drawer
      ? Array.from(dom.drawer.querySelectorAll('[data-chapter-link]'))
      : [];
  }

  function start() {
    if (state.started) return;

    cacheDom();
    if (!dom.deck) return;

    state.slides = Array.from(dom.deck.querySelectorAll('.slide'));
    if (!state.slides.length) return;

    state.started = true;
    global.document.documentElement.setAttribute('data-deck-ready', '');

    global.document.querySelectorAll('[data-total]').forEach((element) => {
      element.textContent = String(state.slides.length);
    });
    if (dom.progress) dom.progress.setAttribute('aria-valuemax', String(state.slides.length));

    config.BOOT_ORDER.forEach((name) => {
      const module = global.AngularLesson.modules[name];
      if (module && typeof module.init === 'function') module.init();
    });
  }

  global.AngularLesson = {
    config,
    state,
    dom,
    utils,
    modules: {},
    start,
  };
})(window);
