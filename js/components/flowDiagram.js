/**
 * flowDiagram.js — Grid serpentina con info flotante al lado de cada tarjeta
 * Layout:
 *   [3]→info   [4]→info   [5]→info
 *    ↑                       ↓
 *   [2]→info               [6]→info
 *    ↑                       ↓
 *   [1]→info   ← ← ← ←    [7]→info
 */
const FlowDiagram = (() => {
  function render(steps) {
    const container = document.getElementById('flow-grid');
    if (!container) return;

    let html = '';
    steps.forEach((step, i) => {
      const pos = i + 1;
      const subItemsHtml = step.subItems.map(item => `
        <div class="info-item">
          <span class="iid">${e(item.id)}</span>
          <span class="iname">${e(item.title)}</span>
          <div class="idesc">${e(item.desc)}</div>
        </div>
      `).join('');

      html += `
        <div class="grid-cell" data-pos="${pos}">
          <div class="step-card" data-step="${step.id}">
            <div class="card-number">${pos}</div>
            <div class="card-icon">${step.icon}</div>
            <div class="card-title">${e(step.title)}</div>
            <div class="card-image-wrapper">
              <img src="${step.image}" alt="${e(step.imageAlt)}" loading="lazy"
                onerror="this.parentElement.innerHTML='<div style=\\'padding:0.6rem;text-align:center;font-size:1.5rem;line-height:60px\\'>${step.icon}</div>'"/>
            </div>
            <span class="card-badge">${step.subItems.length} subprocesos</span>
          </div>
          <div class="card-info" data-info="${step.id}">
            <div class="info-header">
              <span class="ii">${step.icon}</span>
              <span class="it">${e(step.title)}</span>
            </div>
            <div class="info-desc">${e(step.shortDesc)}</div>
            ${step.subTitle ? `<div class="info-sub">${e(step.subTitle)}</div>` : ''}
            ${subItemsHtml}
          </div>
        </div>`;
    });

container.innerHTML = html;
     renderArrows(container);
   }
 
   function scheduleArrows(container) {
    const draw = () => requestAnimationFrame(() => requestAnimationFrame(() => renderArrows(container)));
    draw();
    const imgs = container.querySelectorAll('img');
    let count = 0;
    if (imgs.length === 0) return;
    imgs.forEach(img => {
      if (img.complete) { count++; if (count === imgs.length) draw(); }
      else {
        img.addEventListener('load', () => { count++; if (count === imgs.length) draw(); });
        img.addEventListener('error', () => { count++; if (count === imgs.length) draw(); });
      }
    });
  }

  function renderArrows(container) {
    container.querySelectorAll('.arrow-svg').forEach(el => el.remove());
    const cells = container.querySelectorAll('.grid-cell');
    if (cells.length < 7) return;

    const arrows = [
      { from: 0, to: 1, dir: 'up' },
      { from: 1, to: 2, dir: 'right' },
      { from: 2, to: 3, dir: 'right' },
      { from: 3, to: 4, dir: 'down' },
      { from: 4, to: 5, dir: 'down' },
      { from: 5, to: 6, dir: 'left' },
      { from: 6, to: 0, dir: 'snake' }
    ];

    const gridRect = container.getBoundingClientRect();
    const getCenter = (el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left - gridRect.left + r.width / 2, y: r.top - gridRect.top + r.height / 2 };
    };

    arrows.forEach(({ from, to, dir }) => {
      const fromEl = cells[from].querySelector('.step-card');
      const toEl = cells[to].querySelector('.step-card');
      if (!fromEl || !toEl) return;

      const p1 = getCenter(fromEl);
      const p2 = getCenter(toEl);

      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'arrow-svg');

      const color = '#e8b830';
      const w = 2.5;
      const off = 15;

      if (dir === 'left') {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const d = `M ${p1.x} ${p1.y} C ${p1.x - 70} ${p1.y}, ${p2.x - 70} ${p2.y}, ${p2.x} ${p2.y}`;
        path.setAttribute('d', d);
        path.setAttribute('stroke', color);
        path.setAttribute('stroke-width', w);
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke-dasharray', '6,4');
        svg.appendChild(path);
        addHead(svg, p2.x + 5, p2.y, 'right', color);
      } else {
        let p1b = { ...p1 }, p2b = { ...p2 };
        if (dir === 'up') { p1b.y = p1.y - off; p2b.y = p2.y + off; }
        else if (dir === 'down') { p1b.y = p1.y + off; p2b.y = p2.y - off; }
        else if (dir === 'right') { p1b.x = p1.x + off; p2b.x = p2.x - off; }

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const d = `M ${p1.x} ${p1.y} C ${p1b.x} ${p1b.y}, ${p2b.x} ${p2b.y}, ${p2.x} ${p2.y}`;
        path.setAttribute('d', d);
        path.setAttribute('stroke', color);
        path.setAttribute('stroke-width', w);
        path.setAttribute('fill', 'none');
        svg.appendChild(path);

        const s = 8;
        let pts = '';
        if (dir === 'up') { const y = p2.y + 4; pts = `${p2.x},${y - s} ${p2.x - s*0.5},${y} ${p2.x + s*0.5},${y}`; }
        else if (dir === 'down') { const y = p2.y - 4; pts = `${p2.x},${y + s} ${p2.x - s*0.5},${y} ${p2.x + s*0.5},${y}`; }
        else if (dir === 'right') { const x = p2.x - 4; pts = `${x + s},${p2.y} ${x},${p2.y - s*0.5} ${x},${p2.y + s*0.5}`; }
        const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
        poly.setAttribute('points', pts);
        poly.setAttribute('fill', color);
        svg.appendChild(poly);
      }

      container.appendChild(svg);
    });
  }

  function addHead(svg, x, y, dir, color) {
    const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    const s = 8;
    let pts;
    if (dir === 'right') pts = `${x + s},${y} ${x},${y - s*0.5} ${x},${y + s*0.5}`;
    else if (dir === 'left') pts = `${x - s},${y} ${x},${y - s*0.5} ${x},${y + s*0.5}`;
    else if (dir === 'up') pts = `${x},${y - s} ${x - s*0.5},${y} ${x + s*0.5},${y}`;
    else pts = `${x},${y + s} ${x - s*0.5},${y} ${x + s*0.5},${y}`;
    poly.setAttribute('points', pts);
    poly.setAttribute('fill', color);
    svg.appendChild(poly);
  }

  function e(t) {
    const d = document.createElement('div');
    d.textContent = t;
    return d.innerHTML;
  }

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const c = document.getElementById('flow-grid');
      if (c && c.querySelector('.step-card')) renderArrows(c);
    }, 300);
  });

  return { render };
})();
