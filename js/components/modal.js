/**
 * modal.js — Sistema de modales para ver detalles de cada paso
 * Maneja apertura/cierre y renderizado del contenido dinámico
 */
const ModalSystem = (() => {
  let overlayEl = null;
  let currentStepId = null;
  let onCloseCallback = null;

  /**
   * Inicializa el sistema de modales
   */
  function init() {
    // Crear overlay si no existe
    if (!overlayEl) {
      overlayEl = document.createElement('div');
      overlayEl.className = 'modal-overlay';
      overlayEl.id = 'modal-overlay';
      overlayEl.addEventListener('click', (e) => {
        if (e.target === overlayEl) close();
      });
      document.body.appendChild(overlayEl);
    }

    // Escuchar tecla Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen()) close();
    });
  }

  /**
   * Abre el modal con el detalle de un paso
   * @param {Object} step - Datos del paso
   */
  function open(step) {
    if (!overlayEl) init();

    currentStepId = step.id;

    const subItemsHtml = step.subItems.map((item) => `
      <li class="sub-item">
        <div class="sub-item-title">
          <span class="sub-item-code">${escapeHtml(item.id)}</span>
          <span class="sub-item-name">${escapeHtml(item.title)}</span>
        </div>
        <div class="sub-item-desc">${escapeHtml(item.desc)}</div>
      </li>
    `).join('');

    overlayEl.innerHTML = `
      <div class="modal-window" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal-header">
          <div class="modal-header-left">
            <span class="modal-icon">${step.icon}</span>
            <h2 id="modal-title">${escapeHtml(step.title)}</h2>
          </div>
          <button class="modal-close" aria-label="Cerrar" data-modal-close>&times;</button>
        </div>
        <div class="modal-body">
          ${step.subTitle ? `<span class="oea-badge">${escapeHtml(step.subTitle)}</span>` : ''}
          <ul class="sub-item-list">
            ${subItemsHtml}
          </ul>
        </div>
      </div>
    `;

    // Botón de cierre
    const closeBtn = overlayEl.querySelector('[data-modal-close]');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => close());
    }

    // Mostrar
    requestAnimationFrame(() => {
      overlayEl.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }

  /**
   * Cierra el modal
   */
  function close() {
    if (!overlayEl) return;
    overlayEl.classList.remove('open');
    document.body.style.overflow = '';
    currentStepId = null;

    if (onCloseCallback) {
      onCloseCallback();
      onCloseCallback = null;
    }
  }

  /**
   * Verifica si el modal está abierto
   */
  function isOpen() {
    return overlayEl && overlayEl.classList.contains('open');
  }

  /**
   * Obtiene el ID del paso actualmente abierto
   */
  function getCurrentStepId() {
    return currentStepId;
  }

  /**
   * Registra callback para cuando se cierra el modal
   */
  function onClose(callback) {
    onCloseCallback = callback;
  }

  /**
   * Escapa HTML
   */
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  return { init, open, close, isOpen, getCurrentStepId, onClose };
})();
