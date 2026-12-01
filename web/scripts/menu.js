/**
 * menu.js — drawer de capítulos: abertura, foco preso e fechamento.
 */
(function (global) {
  'use strict';

  const AL = global.AngularLesson;
  const { state, dom, utils } = AL;

  function focusableItems() {
    return Array.from(dom.drawer.querySelectorAll('a[href], button:not([disabled])'))
      .filter((element) => element.tabIndex >= 0);
  }

  function open() {
    if (state.menuOpen || !dom.drawer) return;

    state.menuOpen = true;
    state.lastFocus = global.document.activeElement;

    dom.drawer.hidden = false;
    global.requestAnimationFrame(() => dom.drawer.classList.add('is-open'));

    if (dom.menuButton) dom.menuButton.setAttribute('aria-expanded', 'true');

    const firstLink = dom.drawer.querySelector('.drawer__link');
    global.setTimeout(() => firstLink?.focus(), 60);
  }

  function close({ returnFocus = true } = {}) {
    if (!state.menuOpen || !dom.drawer) return;

    state.menuOpen = false;
    dom.drawer.classList.remove('is-open');
    if (dom.menuButton) dom.menuButton.setAttribute('aria-expanded', 'false');

    const hide = () => {
      dom.drawer.hidden = true;
    };

    if (utils.canAnimate()) global.setTimeout(hide, 220);
    else hide();

    if (returnFocus) {
      const target = state.lastFocus instanceof global.HTMLElement
        ? state.lastFocus
        : dom.menuButton;
      target?.focus();
    }
  }

  function trapFocus(event) {
    if (event.key !== 'Tab' || !dom.drawer) return;

    const focusable = focusableItems();
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && global.document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && global.document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function handleKeydown(event) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;

    if (event.key === 'Escape') {
      if (state.menuOpen) {
        event.preventDefault();
        close();
      }
      return;
    }

    if (event.key === 'm' || event.key === 'M') {
      event.preventDefault();
      if (state.menuOpen) close();
      else open();
    }
  }

  function init() {
    if (!dom.drawer || !dom.menuButton) return;

    dom.menuButton.addEventListener('click', () => {
      if (state.menuOpen) close();
      else open();
    });

    dom.drawer.querySelectorAll('[data-menu-close]').forEach((element) => {
      element.addEventListener('click', () => close());
    });

    dom.drawer.querySelectorAll('.drawer__link').forEach((link) => {
      link.addEventListener('click', () => close({ returnFocus: false }));
    });

    dom.drawer.addEventListener('keydown', trapFocus);
    global.document.addEventListener('keydown', handleKeydown);
  }

  AL.modules.menu = { init, open, close };
})(window);
