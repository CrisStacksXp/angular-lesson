/**
 * widgets.js — interações de conteúdo: abas, linha do tempo, árvore de arquivos,
 * fluxo, matriz, simulador de breakpoints e botões de copiar código.
 *
 * Widgets com setas próprias chamam stopPropagation() para não navegar o deck.
 */
(function (global) {
  'use strict';

  const AL = global.AngularLesson;
  const doc = global.document;

  const NEXT_KEYS = ['ArrowRight', 'ArrowDown'];
  const PREV_KEYS = ['ArrowLeft', 'ArrowUp'];

  /** Seletor genérico usado por timeline, file-tree e flow. */
  function initSelector(root, { itemSelector, panelSelector, itemKey, panelKey }) {
    const items = Array.from(root.querySelectorAll(itemSelector));
    const panels = Array.from(root.querySelectorAll(panelSelector));
    if (!items.length || !panels.length) return;

    function select(index, moveFocus = false) {
      const key = items[index].dataset[itemKey];
      const panelIndex = panels.findIndex((panel) => panel.dataset[panelKey] === key);
      if (panelIndex < 0) return;

      items.forEach((item, itemIndex) => {
        const selected = itemIndex === index;
        item.classList.toggle('is-selected', selected);
        item.setAttribute('aria-pressed', String(selected));
      });

      panels.forEach((panel, panelIndexForPanel) => {
        panel.hidden = panelIndexForPanel !== panelIndex;
      });

      if (moveFocus) items[index].focus();
    }

    items.forEach((item, index) => {
      item.addEventListener('click', () => select(index));

      item.addEventListener('keydown', (event) => {
        let target = index;
        if (NEXT_KEYS.includes(event.key)) target = (index + 1) % items.length;
        else if (PREV_KEYS.includes(event.key)) target = (index - 1 + items.length) % items.length;
        else if (event.key === 'Home') target = 0;
        else if (event.key === 'End') target = items.length - 1;
        else return;

        event.preventDefault();
        event.stopPropagation();
        select(target, true);
      });
    });

    select(0);
  }

  function initTabs(root) {
    const tabs = Array.from(root.querySelectorAll('[data-tab]'));
    const panels = Array.from(root.querySelectorAll('[data-panel]'));
    if (!tabs.length || !panels.length) return;

    function select(index, moveFocus = false) {
      const key = tabs[index].dataset.tab;
      const panel = panels.find((candidate) => candidate.dataset.panel === key);
      if (!panel) return;

      tabs.forEach((tab, tabIndex) => {
        const selected = tabIndex === index;
        tab.classList.toggle('is-selected', selected);
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
      });

      panels.forEach((candidate) => {
        candidate.hidden = candidate !== panel;
      });

      if (moveFocus) tabs[index].focus();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => select(index));

      tab.addEventListener('keydown', (event) => {
        let target = index;
        if (NEXT_KEYS.includes(event.key)) target = (index + 1) % tabs.length;
        else if (PREV_KEYS.includes(event.key)) target = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') target = 0;
        else if (event.key === 'End') target = tabs.length - 1;
        else return;

        event.preventDefault();
        event.stopPropagation();
        select(target, true);
      });
    });

    select(0);
  }

  function initMatrix(root) {
    const headers = Array.from(root.querySelectorAll('[data-matrix-col]'));
    if (!headers.length) return;

    function highlight(key) {
      headers.forEach((header) => {
        header.classList.toggle('is-highlighted', header.dataset.matrixCol === key);
      });
      root.querySelectorAll('[data-col]').forEach((cell) => {
        cell.classList.toggle('is-highlighted', cell.dataset.col === key);
      });
    }

    function clear() {
      headers.forEach((header) => header.classList.remove('is-highlighted'));
      root.querySelectorAll('[data-col]').forEach((cell) => cell.classList.remove('is-highlighted'));
    }

    headers.forEach((header) => {
      const key = header.dataset.matrixCol;
      header.addEventListener('mouseenter', () => highlight(key));
      header.addEventListener('focus', () => highlight(key));
      header.addEventListener('click', () => highlight(key));
      header.addEventListener('mouseleave', clear);
      header.addEventListener('blur', clear);
    });

    highlight(headers[0].dataset.matrixCol);
  }

  function initBreakpoints(root) {
    const buttons = Array.from(root.querySelectorAll('[data-bp]'));
    const preview = root.querySelector('[data-bp-preview]');
    const label = root.querySelector('[data-bp-label]');
    if (!buttons.length || !preview) return;

    function select(index, moveFocus = false) {
      const button = buttons[index];
      buttons.forEach((candidate, candidateIndex) => {
        const selected = candidateIndex === index;
        candidate.classList.toggle('is-selected', selected);
        candidate.setAttribute('aria-pressed', String(selected));
      });
      preview.dataset.width = button.dataset.bp;
      if (label) label.textContent = button.dataset.label || button.dataset.bp;
      if (moveFocus) button.focus();
    }

    buttons.forEach((button, index) => {
      button.addEventListener('click', () => select(index));

      button.addEventListener('keydown', (event) => {
        let target = index;
        if (NEXT_KEYS.includes(event.key)) target = (index + 1) % buttons.length;
        else if (PREV_KEYS.includes(event.key)) target = (index - 1 + buttons.length) % buttons.length;
        else return;

        event.preventDefault();
        event.stopPropagation();
        select(target, true);
      });
    });

    select(0);
  }

  async function copyText(text) {
    try {
      if (global.navigator.clipboard && global.isSecureContext) {
        await global.navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      /* fallback abaixo */
    }

    const area = doc.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    doc.body.appendChild(area);
    area.select();

    let copied = false;
    try {
      copied = doc.execCommand('copy');
    } catch {
      copied = false;
    }
    area.remove();
    return copied;
  }

  function initCopy(root) {
    root.querySelectorAll('[data-copy]').forEach((button) => {
      button.addEventListener('click', async () => {
        const target = button.dataset.copyTarget
          ? doc.querySelector(button.dataset.copyTarget)
          : null;
        const text = target ? target.textContent : button.dataset.copyText || '';
        if (!text.trim()) return;

        const copied = await copyText(text.trim());
        if (!copied) return;

        const original = button.innerHTML;
        button.classList.add('is-copied');
        button.textContent = 'Copiado!';
        global.setTimeout(() => {
          button.innerHTML = original;
          button.classList.remove('is-copied');
        }, 1400);
      });
    });
  }

  function init() {
    doc.querySelectorAll('[data-tabs]').forEach(initTabs);
    doc.querySelectorAll('[data-timeline]').forEach((root) => {
      initSelector(root, {
        itemSelector: '[data-timeline-item]',
        panelSelector: '[data-timeline-panel]',
        itemKey: 'timelineItem',
        panelKey: 'timelinePanel',
      });
    });
    doc.querySelectorAll('[data-file-tree]').forEach((root) => {
      initSelector(root, {
        itemSelector: '[data-file]',
        panelSelector: '[data-file-panel]',
        itemKey: 'file',
        panelKey: 'filePanel',
      });
    });
    doc.querySelectorAll('[data-flow]').forEach((root) => {
      initSelector(root, {
        itemSelector: '[data-flow-step]',
        panelSelector: '[data-flow-panel]',
        itemKey: 'flowStep',
        panelKey: 'flowPanel',
      });
    });
    doc.querySelectorAll('[data-matrix]').forEach(initMatrix);
    doc.querySelectorAll('[data-breakpoints]').forEach(initBreakpoints);
    initCopy(doc);
  }

  AL.modules.widgets = { init };
})(window);
