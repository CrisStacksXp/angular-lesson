/**
 * inputs.js — entradas do deck: botões, dots, teclado, swipe e hash.
 */
(function (global) {
  'use strict';

  const AL = global.AngularLesson;
  const { config, state, dom, utils } = AL;
  const deck = AL.modules.deck;

  const NAV_NEXT = ['ArrowRight', 'ArrowDown', 'PageDown', ' '];
  const NAV_PREV = ['ArrowLeft', 'ArrowUp', 'PageUp'];

  function isTypingTarget(target) {
    return target instanceof global.Element
      && Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));
  }

  function isInteractiveTarget(target) {
    return target instanceof global.Element
      && Boolean(target.closest('a, button, [role="button"], [role="tab"]'));
  }

  function handleKeydown(event) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    if (isTypingTarget(event.target) || state.menuOpen) return;

    if (event.key === ' ' && isInteractiveTarget(event.target)) return;

    if (NAV_NEXT.includes(event.key)) {
      event.preventDefault();
      deck.next();
    } else if (NAV_PREV.includes(event.key)) {
      event.preventDefault();
      deck.previous();
    } else if (event.key === 'Home') {
      event.preventDefault();
      deck.goTo(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      deck.goTo(state.slides.length - 1);
    }
  }

  function bindButtons() {
    if (dom.prev) dom.prev.addEventListener('click', () => deck.previous());
    if (dom.next) dom.next.addEventListener('click', () => deck.next());

    if (dom.dots) {
      dom.dots.addEventListener('click', (event) => {
        const dot = event.target.closest('.dot');
        if (!dot) return;
        deck.goTo(Number(dot.dataset.index));
      });
    }
  }

  function bindSwipe() {
    if (!dom.deck) return;

    let startX = 0;
    let startY = 0;
    let tracking = false;

    dom.deck.addEventListener(
      'touchstart',
      (event) => {
        if (event.touches.length !== 1) {
          tracking = false;
          return;
        }
        tracking = true;
        startX = event.touches[0].clientX;
        startY = event.touches[0].clientY;
      },
      { passive: true },
    );

    dom.deck.addEventListener(
      'touchend',
      (event) => {
        if (!tracking) return;
        tracking = false;

        const touch = event.changedTouches[0];
        const deltaX = touch.clientX - startX;
        const deltaY = touch.clientY - startY;

        if (Math.abs(deltaX) < config.SWIPE_THRESHOLD) return;
        if (Math.abs(deltaX) < Math.abs(deltaY) * 1.2) return;

        if (deltaX < 0) deck.next();
        else deck.previous();
      },
      { passive: true },
    );
  }

  function bindHash() {
    global.addEventListener('hashchange', () => {
      const index = deck.indexFromHash();
      if (index < 0 || index === state.index) return;
      if (state.menuOpen && AL.modules.menu) AL.modules.menu.close({ returnFocus: false });
      deck.goTo(index);
    });
  }

  function init() {
    bindButtons();
    bindSwipe();
    bindHash();
    global.document.addEventListener('keydown', handleKeydown);
  }

  AL.modules.inputs = { init };
})(window);
