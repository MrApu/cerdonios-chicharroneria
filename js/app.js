(function (global) {
  'use strict';

  const { CONFIG, UI, SECTIONS, PORTIONS } = global.CERDONIOS_CLASSIC;
  let currentLang = 'es';
  let activeFilter = 'all';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function waUrl(message) {
    return `https://wa.me/${CONFIG.whatsappPhone}?text=${encodeURIComponent(message)}`;
  }

  function init3DScene(scene, onTap, opts) {
    if (!scene || scene.dataset.bound3d) return;
    scene.dataset.bound3d = '1';

    const inner = scene.querySelector('.photo-inner, .logo-3d-inner');
    const glare = scene.querySelector('.photo-glare, .logo-glare');
    const edge = scene.querySelector('.photo-edge');
    if (!inner) return;

    const maxY = (opts && opts.maxY) || 40;
    const maxX = (opts && opts.maxX) || 18;
    const hoverScaleY = (opts && opts.hoverScaleY) || 14;
    const hoverScaleX = (opts && opts.hoverScaleX) || 8;
    const LERP = 0.1;

    let rotY = 0;
    let rotX = 0;
    let targetY = 0;
    let targetX = 0;
    let hoverY = 0;
    let hoverX = 0;
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let downX = 0;
    let downY = 0;
    let frameId = null;

    const lerp = (a, b, t) => a + (b - a) * t;
    const ensureLoop = () => { if (!frameId) frameId = requestAnimationFrame(tick); };

    function tick() {
      if (!document.contains(scene)) { frameId = null; return; }
      if (!isDragging) { targetY = hoverY; targetX = hoverX; }
      rotY = lerp(rotY, targetY, LERP);
      rotX = lerp(rotX, targetX, LERP);

      const settled = !isDragging && Math.abs(rotY - targetY) < 0.04 && Math.abs(rotX - targetX) < 0.04;
      if (settled) { rotY = targetY; rotX = targetX; }

      inner.style.transform = `perspective(900px) rotateY(${rotY}deg) rotateX(${rotX}deg)`;

      if (glare) {
        const gx = 50 - rotY * 1.25;
        const gy = 30 - rotX * 2.4;
        const intensity = Math.min(0.85, (Math.abs(rotY) + Math.abs(rotX)) / 22);
        glare.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.65) 0%, rgba(255,245,225,0.2) 45%, transparent 70%)`;
        glare.style.opacity = intensity;
      }

      if (edge) {
        const side = rotY > 0 ? 'right' : 'left';
        const rim = Math.abs(rotY) / maxY;
        edge.style.background = `linear-gradient(to ${side}, rgba(232,118,22,${rim * 0.16}) 0%, transparent 45%)`;
        edge.style.opacity = rim;
      }

      const card = scene.closest('.dish-card');
      if (card) {
        card.style.boxShadow = `${-rotY * 0.4}px ${rotX * 0.35 + 10}px ${24 + Math.abs(rotY) * 0.5}px rgba(13,44,84,0.14)`;
      }

      if (settled && targetY === 0 && targetX === 0) frameId = null;
      else frameId = requestAnimationFrame(tick);
    }

    const updateDrag = (clientX, clientY) => {
      const w = Math.max(1, scene.clientWidth);
      const h = Math.max(1, scene.clientHeight);
      targetY = Math.max(-maxY, Math.min(maxY, ((clientX - startX) / w) * maxY * 2.2));
      targetX = Math.max(-maxX, Math.min(maxX, -((clientY - startY) / h) * maxX * 2));
      startX = clientX;
      startY = clientY;
      ensureLoop();
    };

    scene.addEventListener('mousedown', (e) => {
      if (e.target.closest('button, a')) return;
      isDragging = true;
      startX = downX = e.clientX;
      startY = downY = e.clientY;
      ensureLoop();
    });

    const onWinMove = (e) => { if (isDragging) updateDrag(e.clientX, e.clientY); };
    const onWinUp = (e) => {
      if (!isDragging) return;
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      isDragging = false;
      if (dist < 7 && onTap) onTap();
      ensureLoop();
    };

    window.addEventListener('mousemove', onWinMove);
    window.addEventListener('mouseup', onWinUp);

    scene.addEventListener('mousemove', (e) => {
      if (isDragging) return;
      const r = scene.getBoundingClientRect();
      if (!r.width || !r.height) return;
      hoverY = ((e.clientX - r.left) / r.width - 0.5) * hoverScaleY;
      hoverX = -((e.clientY - r.top) / r.height - 0.5) * hoverScaleX;
      ensureLoop();
    });

    scene.addEventListener('mouseleave', () => {
      if (!isDragging) { hoverY = 0; hoverX = 0; ensureLoop(); }
    });

    scene.addEventListener('touchstart', (e) => {
      if (e.target.closest('button, a')) return;
      isDragging = true;
      startX = downX = e.touches[0].clientX;
      startY = downY = e.touches[0].clientY;
      ensureLoop();
    }, { passive: true });

    scene.addEventListener('touchmove', (e) => {
      if (isDragging && e.touches[0]) updateDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });

    scene.addEventListener('touchend', (e) => {
      if (isDragging && e.changedTouches && e.changedTouches[0]) {
        const dist = Math.hypot(e.changedTouches[0].clientX - downX, e.changedTouches[0].clientY - downY);
        if (dist < 10 && onTap) onTap();
      }
      isDragging = false;
      hoverY = 0;
      hoverX = 0;
      ensureLoop();
    });

    if (typeof MutationObserver === 'function') {
      const obs = new MutationObserver(() => {
        if (!document.contains(scene)) {
          if (frameId) cancelAnimationFrame(frameId);
          window.removeEventListener('mousemove', onWinMove);
          window.removeEventListener('mouseup', onWinUp);
          obs.disconnect();
        }
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  function findDishById(dishId) {
    for (const sec of SECTIONS) {
      const found = sec.items.find((item) => item.id === dishId);
      if (found) return found;
    }
    return null;
  }

  function buildSectionHeaderHTML(title, sub) {
    return `
      <div class="section-head">
        <h2 class="section-title">${esc(title)}</h2>
        <div class="section-ornament" aria-hidden="true">
          <span class="section-ornament-line"></span>
          <span class="section-keystone"></span>
          <span class="section-ornament-line"></span>
        </div>
        <p class="section-sub">${esc(sub)}</p>
      </div>`;
  }

  function updateStaticText() {
    const u = UI[currentLang];
    document.documentElement.lang = currentLang;
    document.getElementById('hero-tagline').textContent = CONFIG.tagline[currentLang];
    document.getElementById('hero-casona-line').textContent = CONFIG.casonaLine[currentLang];
    document.getElementById('hero-hint').textContent = u.dragHint;
    document.getElementById('top-sub').textContent = currentLang === 'es' ? 'Sabor Characato' : 'Characato Flavor';
    document.getElementById('footer-location').textContent = CONFIG.location[currentLang];
    document.getElementById('footer-note').textContent = u.footerNote;

    const waHref = waUrl(u.waGeneralMsg);
    document.getElementById('top-wa-btn').href = waHref;
    document.getElementById('float-wa-btn').href = waHref;
    document.getElementById('float-wa-label').textContent = u.waBtn;

    document.querySelectorAll('.lang-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
  }

  function renderFilters() {
    const u = UI[currentLang];
    const chips = [
      { id: 'all', label: u.allFilter },
      ...SECTIONS.map((s) => ({ id: s.id, label: s.title[currentLang] })),
      { id: PORTIONS.id, label: PORTIONS.title[currentLang] }
    ];
    document.getElementById('filter-chips').innerHTML = chips
      .map((c) => `<button type="button" class="filter-chip ${activeFilter === c.id ? 'active' : ''}" data-filter="${esc(c.id)}">${esc(c.label)}</button>`)
      .join('');
  }

  function renderDishCard(item) {
    const u = UI[currentLang];
    const name = item.name[currentLang];
    const badge =
      item.badgeType === 'weekend'
        ? `<span class="card-pill-badge">${esc(u.weekendBadge)}</span>`
        : item.badgeType === 'family'
          ? `<span class="card-pill-badge">${esc(u.familyBadge)}</span>`
          : '';

    return `
      <article class="dish-card ${item.id === 'plato-familiar' ? 'is-family' : ''}" data-dish-id="${esc(item.id)}">
        <div class="photo-scene" data-dish-id="${esc(item.id)}">
          <div class="photo-inner">
            <img class="dish-img" src="${esc(item.img)}" alt="${esc(name)}" draggable="false" loading="lazy"/>
            <div class="photo-glare"></div>
            <div class="photo-edge"></div>
          </div>
          ${badge}
          <span class="tap-pill">🔍 ${esc(u.tapHint)}</span>
        </div>
        <div class="card-minimal-bar">
          <h3 class="card-title">${esc(name)}</h3>
          <span class="card-price">S/ ${esc(item.price)}</span>
        </div>
      </article>`;
  }

  function renderMenu() {
    const u = UI[currentLang];
    const app = document.getElementById('menu-root');
    const html = [];

    SECTIONS.forEach((sec) => {
      if (activeFilter !== 'all' && activeFilter !== sec.id) return;
      html.push(`
        <section class="menu-section" id="sec-${esc(sec.id)}">
          ${buildSectionHeaderHTML(sec.title[currentLang], sec.sub[currentLang])}
          <div class="dish-grid">
            ${sec.items.map(renderDishCard).join('')}
          </div>
        </section>`);
    });

    if (activeFilter === 'all' || activeFilter === PORTIONS.id) {
      html.push(`
        <section class="menu-section" id="sec-${PORTIONS.id}">
          ${buildSectionHeaderHTML(PORTIONS.title[currentLang], u.portionsHint)}
          <div class="portions-sheet">
            <span class="casona-corner tl" aria-hidden="true"></span>
            <span class="casona-corner tr" aria-hidden="true"></span>
            <span class="casona-corner bl" aria-hidden="true"></span>
            <span class="casona-corner br" aria-hidden="true"></span>
            ${PORTIONS.items
              .map((p) => {
                const pName = p.name[currentLang];
                return `
                  <a class="portion-row" href="${esc(waUrl(u.waDishMsg(pName, p.price)))}" target="_blank" rel="noopener">
                    <span class="portion-name">${esc(pName)}</span>
                    <span class="portion-price">S/ ${esc(p.price)}</span>
                  </a>`;
              })
              .join('')}
          </div>
        </section>`);
    }

    app.innerHTML = html.join('');

    requestAnimationFrame(() => {
      app.querySelectorAll('.dish-card').forEach((card) => {
        const dishId = card.dataset.dishId;
        init3DScene(card.querySelector('.photo-scene'), () => openDetailModal(dishId));
        const bar = card.querySelector('.card-minimal-bar');
        if (bar) bar.addEventListener('click', () => openDetailModal(dishId));
      });
    });
  }

  function openDetailModal(dishId) {
    const item = findDishById(dishId);
    if (!item) return;
    const u = UI[currentLang];
    const name = item.name[currentLang];
    document.getElementById('detail-modal-body').innerHTML = `
      <div class="modal-photo-stage">
        <img src="${esc(item.img)}" alt="${esc(name)}"/>
      </div>
      <div class="modal-head-row">
        <h3 class="modal-title">${esc(name)}</h3>
        <span class="modal-price">S/ ${esc(item.price)}</span>
      </div>
      <div class="modal-desc-box">
        <div class="modal-desc-label">${esc(u.ingredientsTitle)}</div>
        <p class="modal-desc-text">${esc(item.desc[currentLang])}</p>
      </div>
      <a class="modal-wa-btn" href="${esc(waUrl(u.waDishMsg(name, item.price)))}" target="_blank" rel="noopener">
        💬 ${esc(u.waOrderDish)}
      </a>`;
    document.getElementById('detail-modal').classList.add('open');
  }

  function closeModal() {
    document.getElementById('detail-modal').classList.remove('open');
  }

  function bindEvents() {
    document.querySelectorAll('.lang-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.lang === currentLang) return;
        currentLang = btn.dataset.lang;
        updateStaticText();
        renderFilters();
        renderMenu();
      });
    });

    document.getElementById('filter-chips').addEventListener('click', (e) => {
      const chip = e.target.closest('.filter-chip');
      if (!chip) return;
      activeFilter = chip.dataset.filter;
      renderFilters();
      renderMenu();
    });

    const modal = document.getElementById('detail-modal');
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('[data-modal-close]')) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    init3DScene(document.getElementById('logo-3d-scene'), null, {
      maxY: 22,
      maxX: 12,
      hoverScaleY: 14,
      hoverScaleX: 8
    });
    bindEvents();
    updateStaticText();
    renderFilters();
    renderMenu();
  });
})(window);
