/**
 * navigation.js — Navegación entre pasos
 * Controla la barra de progreso y el scroll a pasos específicos
 */
const Navigation = (() => {
  let currentIndex = 0;
  let steps = [];

  /**
   * Inicializa la navegación con los pasos
   * @param {Array} stepData - Datos de los pasos
   */
  function init(stepData) {
    steps = stepData;
    renderProgressBar();
    setupClickHandlers();
  }

  /**
   * Renderiza la barra de progreso en el header
   */
  function renderProgressBar() {
    const container = document.getElementById('progress-bar');
    if (!container) return;

    container.innerHTML = steps.map((step, index) => {
      const isLast = index === steps.length - 1;
      return `
        <div class="progress-step">
          <div
            class="progress-dot ${index === 0 ? 'active' : ''}"
            data-nav-index="${index}"
            title="${step.title}"
          >
            ${step.icon}
            <span class="dot-tooltip">Paso ${step.id}</span>
          </div>
          ${!isLast ? `<div class="progress-line" data-line-index="${index}"></div>` : ''}
        </div>
      `;
    }).join('');
  }

  /**
   * Configura los clicks en los dots de progreso
   */
  function setupClickHandlers() {
    const dots = document.querySelectorAll('.progress-dot');
    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const index = parseInt(dot.dataset.navIndex, 10);
        goToStep(index);
      });
    });
  }

  /**
   * Navega a un paso específico
   * @param {number} index - Índice del paso
   * @param {boolean} smooth - Si el scroll debe ser suave
   */
  function goToStep(index, smooth = true) {
    if (index < 0 || index >= steps.length) return;
    currentIndex = index;

    // Actualizar dots
    const dots = document.querySelectorAll('.progress-dot');
    const lines = document.querySelectorAll('.progress-line');

    dots.forEach((dot, i) => {
      dot.classList.remove('active', 'completed');
      if (i === index) dot.classList.add('active');
      else if (i < index) dot.classList.add('completed');
    });

    lines.forEach((line, i) => {
      line.classList.remove('active', 'completed');
      if (i < index) line.classList.add('completed');
      else if (i === index) line.classList.add('active');
    });

    // Scroll a la card correspondiente
    const card = document.querySelector(`.step-card[data-step-id="${steps[index].id}"]`);
    if (card) {
      card.scrollIntoView({
        behavior: smooth ? 'smooth' : 'instant',
        block: 'center'
      });
    }
  }

  /**
   * Obtiene el índice actual
   */
  function getCurrentIndex() {
    return currentIndex;
  }

  /**
   * Va al siguiente paso
   */
  function next() {
    if (currentIndex < steps.length - 1) {
      goToStep(currentIndex + 1);
    }
  }

  /**
   * Va al paso anterior
   */
  function prev() {
    if (currentIndex > 0) {
      goToStep(currentIndex - 1);
    }
  }

  return { init, goToStep, getCurrentIndex, next, prev };
})();
