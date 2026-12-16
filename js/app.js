(function (global) {
  'use strict';

  const { CONFIG, UI, SECTIONS, PORTIONS } = global.CERDONIOS_CLASSIC;
  const STORAGE_KEY = 'cerdonios_cart_v1';

  let currentLang = 'es';
  let activeFilter = 'all';
  let orderMode = 'mesa';
  let orderNote = '';
  let toastTimer = null;
  let cart = loadCart();

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadCart() {
    try {
      const raw = global.localStorage && global.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed)
        ? parsed.filter((c) => c && typeof c.id === 'string' && Number(c.qty) > 0)
        : [];
    } catch (_) {
      return [];
    }
  }

  function saveCart() {
    try {
      if (global.localStorage) {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
      }
    } catch (_) {}
  }

  function waUrl(message) {
    return `https://wa.me/${CONFIG.whatsappPhone}?text=${encodeURIComponent(message)}`;
  }

  function findItemById(itemId) {
    for (const sec of SECTIONS) {
      const found = sec.items.find((item) => item.id === itemId);
      if (found) return found;
    }
    return PORTIONS.items.find((p) => p.id === itemId) || null;
  }

  function getItemQty(itemId) {
    const entry = cart.find((c) => c.id === itemId);
    return entry ? entry.qty : 0;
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

  function buildActionControlHTML(itemId) {
    const qty = getItemQty(itemId);
    if (qty > 0) {
      return `
        <div class="card-stepper">
          <button type="button" class="step-btn" data-action="qty" data-id="${esc(itemId)}" data-delta="-1" aria-label="Menos">−</button>
          <span class="step-qty">${qty}</span>
          <button type="button" class="step-btn" data-action="qty" data-id="${esc(itemId)}" data-delta="1" aria-label="Más">+</button>
        </div>`;
    }
    return `<button type="button" class="card-add-btn" data-action="add" data-id="${esc(itemId)}" aria-label="Agregar">+</button>`;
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

    document.getElementById('float-cart-label').textContent = u.basketLabel;
    document.getElementById('cart-panel-title').textContent = `🧺 ${u.basketTitle}`;
    document.getElementById('cart-total-label').textContent = u.totalLabel;
    document.getElementById('cart-send-wa-label').textContent = u.sendWaOrder;
    document.getElementById('cart-clear-btn').textContent = u.clearBasket;
    document.getElementById('cart-note-input').placeholder = u.notePlaceholder;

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
          <div class="card-price-row">
            <span class="card-price">S/ ${esc(item.price)}</span>
            <div class="card-action-slot" data-slot-id="${esc(item.id)}">${buildActionControlHTML(item.id)}</div>
          </div>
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
                  <div class="portion-row">
                    <span class="portion-name">${esc(pName)}</span>
                    <div class="portion-right">
                      <span class="portion-price">S/ ${esc(p.price)}</span>
                      <div class="card-action-slot" data-slot-id="${esc(p.id)}">${buildActionControlHTML(p.id)}</div>
                    </div>
                  </div>`;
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
        const title = card.querySelector('.card-title');
        if (title) title.addEventListener('click', () => openDetailModal(dishId));
      });
    });
  }

  function syncMenuActionSlots() {
    document.querySelectorAll('.card-action-slot[data-slot-id]').forEach((slot) => {
      slot.innerHTML = buildActionControlHTML(slot.dataset.slotId);
    });
  }

  function buildWhatsAppOrderMessage() {
    const u = UI[currentLang];
    let total = 0;
    const lines = [u.waOrderHeader, ''];

    cart.forEach((entry) => {
      const item = findItemById(entry.id);
      if (!item) return;
      const lineTotal = parseFloat(item.price) * entry.qty;
      total += lineTotal;
      lines.push(`• ${entry.qty}x ${item.name[currentLang]} — S/ ${lineTotal.toFixed(2)}`);
    });

    lines.push('');
    lines.push(`${u.waOrderModeLabel}: ${u.orderModes[orderMode]}`);
    if (orderNote.trim()) {
      lines.push(`${u.waOrderNoteLabel}: ${orderNote.trim()}`);
    }
    lines.push(`${u.waOrderTotalLabel}: S/ ${total.toFixed(2)}`);
    return lines.join('\n');
  }

  function renderCart() {
    const u = UI[currentLang];
    const badge = document.getElementById('float-cart-badge');
    const itemsBox = document.getElementById('cart-items');
    const footer = document.getElementById('cart-footer');
    const modePills = document.getElementById('cart-mode-pills');
    const totalEl = document.getElementById('cart-total-price');
    const sendBtn = document.getElementById('cart-send-wa-btn');

    let totalCount = 0;
    let subtotal = 0;

    cart.forEach((entry) => {
      const item = findItemById(entry.id);
      if (!item) return;
      totalCount += entry.qty;
      subtotal += parseFloat(item.price) * entry.qty;
    });

    badge.textContent = totalCount;

    if (cart.length === 0) {
      itemsBox.innerHTML = `<div class="cart-empty">${esc(u.basketEmpty)}</div>`;
      footer.style.display = 'none';
      return;
    }

    footer.style.display = 'flex';
    itemsBox.innerHTML = cart
      .map((entry) => {
        const item = findItemById(entry.id);
        if (!item) return '';
        const name = item.name[currentLang];
        const linePrice = (parseFloat(item.price) * entry.qty).toFixed(2);
        const thumb = item.img
          ? `<img class="cart-item-thumb" src="${esc(item.img)}" alt="${esc(name)}"/>`
          : `<div class="cart-item-thumb" style="display:flex;align-items:center;justify-content:center;font-size:1.1rem;">🥗</div>`;
        return `
          <div class="cart-item">
            ${thumb}
            <div class="cart-item-info">
              <div class="cart-item-name">${esc(name)}</div>
              <div class="cart-item-price">S/ ${esc(linePrice)}</div>
            </div>
            <div class="cart-item-actions">
              <div class="card-stepper">
                <button type="button" class="step-btn" data-action="qty" data-id="${esc(item.id)}" data-delta="-1" aria-label="Menos">−</button>
                <span class="step-qty">${entry.qty}</span>
                <button type="button" class="step-btn" data-action="qty" data-id="${esc(item.id)}" data-delta="1" aria-label="Más">+</button>
              </div>
              <button type="button" class="cart-del-btn" data-action="remove" data-id="${esc(item.id)}" aria-label="Eliminar">🗑️</button>
            </div>
          </div>`;
      })
      .join('');

    modePills.innerHTML = ['mesa', 'llevar', 'delivery']
      .map((m) => `<button type="button" class="cart-mode-pill ${orderMode === m ? 'active' : ''}" data-mode="${m}">${esc(u.orderModes[m])}</button>`)
      .join('');

    totalEl.textContent = `S/ ${subtotal.toFixed(2)}`;
    sendBtn.href = waUrl(buildWhatsAppOrderMessage());
  }

  function showToast(text) {
    const el = document.getElementById('app-toast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function pulseCartBtn() {
    const btn = document.getElementById('float-cart-btn');
    if (!btn) return;
    btn.classList.remove('pulse');
    void btn.offsetWidth;
    btn.classList.add('pulse');
  }

  function updateCartItem(itemId, delta) {
    const item = findItemById(itemId);
    if (!item) return;

    const existing = cart.find((c) => c.id === itemId);
    if (!existing && delta > 0) {
      cart.push({ id: itemId, qty: delta });
      showToast(UI[currentLang].addedToast(item.name[currentLang]));
      pulseCartBtn();
    } else if (existing) {
      existing.qty += delta;
      if (existing.qty <= 0) {
        cart = cart.filter((c) => c.id !== itemId);
      } else if (delta > 0) {
        showToast(UI[currentLang].addedToast(item.name[currentLang]));
        pulseCartBtn();
      }
    }

    saveCart();
    syncMenuActionSlots();
    renderCart();
  }

  function removeCartItem(itemId) {
    cart = cart.filter((c) => c.id !== itemId);
    saveCart();
    syncMenuActionSlots();
    renderCart();
  }

  function toggleCart(open) {
    const panel = document.getElementById('cart-panel');
    const overlay = document.getElementById('cart-overlay');
    const isOpen = typeof open === 'boolean' ? open : !panel.classList.contains('open');
    panel.classList.toggle('open', isOpen);
    overlay.classList.toggle('open', isOpen);
    panel.setAttribute('aria-hidden', String(!isOpen));
  }

  function openDetailModal(dishId) {
    const item = findItemById(dishId);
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
      <button type="button" class="modal-add-btn" data-action="modal-add" data-id="${esc(item.id)}">
        🧺 ${esc(u.addToBasket)} · S/ ${esc(item.price)}
      </button>`;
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
        renderCart();
      });
    });

    document.getElementById('filter-chips').addEventListener('click', (e) => {
      const chip = e.target.closest('.filter-chip');
      if (!chip) return;
      activeFilter = chip.dataset.filter;
      renderFilters();
      renderMenu();
    });

    document.addEventListener('click', (e) => {
      const actEl = e.target.closest('[data-action]');
      if (!actEl) return;
      const action = actEl.dataset.action;
      const id = actEl.dataset.id;

      if (action === 'add') {
        e.stopPropagation();
        updateCartItem(id, 1);
      } else if (action === 'qty') {
        e.stopPropagation();
        updateCartItem(id, Number(actEl.dataset.delta || 0));
      } else if (action === 'remove') {
        removeCartItem(id);
      } else if (action === 'modal-add') {
        updateCartItem(id, 1);
        closeModal();
      }
    });

    document.getElementById('float-cart-btn').addEventListener('click', () => toggleCart(true));
    document.getElementById('cart-close-btn').addEventListener('click', () => toggleCart(false));
    document.getElementById('cart-overlay').addEventListener('click', () => toggleCart(false));

    document.getElementById('cart-mode-pills').addEventListener('click', (e) => {
      const pill = e.target.closest('[data-mode]');
      if (!pill) return;
      orderMode = pill.dataset.mode;
      renderCart();
    });

    document.getElementById('cart-note-input').addEventListener('input', (e) => {
      orderNote = e.target.value;
      if (cart.length > 0) {
        document.getElementById('cart-send-wa-btn').href = waUrl(buildWhatsAppOrderMessage());
      }
    });

    document.getElementById('cart-clear-btn').addEventListener('click', () => {
      cart = [];
      saveCart();
      syncMenuActionSlots();
      renderCart();
    });

    const modal = document.getElementById('detail-modal');
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('[data-modal-close]')) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        toggleCart(false);
      }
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
    renderCart();
  });
})(window);
