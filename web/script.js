/**
 * script.js — bootstrap da apresentação.
 *
 * A lógica vive em web/scripts/*.js. Este arquivo apenas aguarda o DOM e
 * inicia o bootstrap definido em core.js.
 */
(function () {
  'use strict';

  function bootstrap() {
    if (window.AngularLesson) window.AngularLesson.start();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
  } else {
    bootstrap();
  }
})();
