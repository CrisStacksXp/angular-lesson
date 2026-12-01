/**
 * motion.js — paralax de fundo e efeito magnético pontual.
 * Respeita `prefers-reduced-motion` e desativa tudo em telas sem mouse fino.
 */
(function (global) {
  'use strict';

  const AL = global.AngularLesson;
  const { state, utils } = AL;

  function initParallax(gsap) {
    const layers = Array.from(global.document.querySelectorAll('[data-depth]'));
    if (!layers.length) return;

    const items = layers.map((layer) => ({
      element: layer,
      depth: Number(layer.dataset.depth) || 0.3,
      x: gsap.quickTo(layer, 'x', { duration: 0.9, ease: 'power3.out' }),
      y: gsap.quickTo(layer, 'y', { duration: 0.9, ease: 'power3.out' }),
    }));

    const reset = () => items.forEach((item) => gsap.set(item.element, { x: 0, y: 0 }));

    global.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      if (!state.finePointer.matches || state.reduced.matches) return;

      const normalizedX = (event.clientX / global.innerWidth - 0.5) * 2;
      const normalizedY = (event.clientY / global.innerHeight - 0.5) * 2;

      items.forEach((item) => {
        item.x(normalizedX * 20 * item.depth);
        item.y(normalizedY * 16 * item.depth);
      });
    });

    if (typeof state.reduced.addEventListener === 'function') {
      state.reduced.addEventListener('change', (event) => {
        if (event.matches) reset();
      });
    }
  }

  function initMagnetic(gsap) {
    global.document.querySelectorAll('[data-magnetic]').forEach((element) => {
      const xTo = gsap.quickTo(element, 'x', { duration: 0.45, ease: 'power3.out' });
      const yTo = gsap.quickTo(element, 'y', { duration: 0.45, ease: 'power3.out' });

      element.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse') return;
        if (!state.finePointer.matches || state.reduced.matches) return;

        const rect = element.getBoundingClientRect();
        xTo((event.clientX - rect.left - rect.width / 2) * 0.18);
        yTo((event.clientY - rect.top - rect.height / 2) * 0.25);
      });

      element.addEventListener('pointerleave', () => {
        xTo(0);
        yTo(0);
      });
    });
  }

  function init() {
    const gsap = utils.gsap();
    if (!gsap) return;

    initParallax(gsap);
    initMagnetic(gsap);
  }

  AL.modules.motion = { init };
})(window);
