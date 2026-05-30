/**
 * app.js — Punto de entrada
 */
(function () {
  'use strict';

  function init() {
    try {
      if (typeof APP_DATA === 'undefined') {
        throw new Error('No se encontraron los datos');
      }
      FlowDiagram.render(APP_DATA.steps);
      console.log('[APP] Listo');
    } catch (error) {
      console.error('[APP] Error:', error);
      const g = document.getElementById('flow-grid');
      if (g) g.innerHTML = `<div style="padding:2rem;text-align:center;color:#c00">Error: ${error.message}</div>`;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
