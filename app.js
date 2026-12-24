/* =========================================================
   Coffee Cup — sahifa interaktivligi (portfolio demo)
   Savatcha, menyu filtri/qidiruv, bronlash, sharhlar, toast
   ========================================================= */
(function () {
  'use strict';

  const MENU = window.COFFEE_MENU || [];
  const CATEGORIES = window.COFFEE_CATEGORIES || [];
  const REVIEWS = window.COFFEE_REVIEWS || [];
  const CART_KEY = 'coffeecup_cart_v1';
  const BOOKING_KEY = 'coffeecup_bookings_v1';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const money = n => Number(n).toLocaleString('uz-UZ') + ' so\'m';
  const esc = str => String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const page = document.body.dataset.page || 'home';

  function read(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (_) { return fallback; }
  }
  function write(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) { /* xotira cheklangan */ }
  }

  /* ---------- Savatcha ---------- */
  let cart = read(CART_KEY, []);
  if (!Array.isArray(cart)) cart = [];
  const saveCart = () => { write(CART_KEY, cart); updateCartBadges(); };
  const itemById = id => MENU.find(m => m.id === id);
  function addToCart(id) {
    const item = itemById(id);
    if (!item) return;
    const row = cart.find(r => r.id === id);
    if (row) row.qty += 1;
    else cart.push({ id, qty: 1 });
    saveCart();
    toast(`«${item.name}» savatchaga qo'shildi`);
    if (page === 'cart') renderCart();
  }
  function changeQty(id, delta) {
    const row = cart.find(r => r.id === id);
    if (!row) return;
    row.qty += delta;
    if (row.qty <= 0) cart = cart.filter(r => r.id !== id);
    saveCart();
    if (page === 'cart') renderCart();
  }
  function removeFromCart(id) {
    cart = cart.filter(r => r.id !== id);
    saveCart();
    if (page === 'cart') renderCart();
  }
  const cartCount = () => cart.reduce((s, r) => s + r.qty, 0);
  const cartTotal = () => cart.reduce((s, r) => s + (itemById(r.id)?.price || 0) * r.qty, 0);
  function updateCartBadges() {
    $$('[data-cart-count]').forEach(el => { el.textContent = String(cartCount()); });
  }
  updateCartBadges();

  /* ---------- Toast ---------- */
  let toastEl;
  function toast(text) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = text;
    toastEl.classList.add('is-visible');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
  }

  /* ---------- Mobil menyu va faol havola ---------- */
  function initNav() {
    const toggle = $('#nav-toggle');
    if (toggle) {
      $$('.main-nav a').forEach(a => a.addEventListener('click', () => { toggle.checked = false; }));
    }
    const path = location.pathname.split('/').pop() || 'index.html';
    $$('.main-nav a[href]').forEach(a => {
      if (a.getAttribute('href') === path) a.classList.add('is-current');
    });
  }
  initNav();

  function cardMarkup(m) {
    return `<article class="menu-card" data-group="${m.category}">
      <div class="drink-art ${m.tone}" aria-hidden="true"><span class="art-label">${esc(m.category.toUpperCase())}</span>${m.badge ? `<span class="card-badge">${esc(m.badge)}</span>` : ''}</div>
      <div class="menu-card-body">
        <div class="menu-card-top"><h3>${esc(m.name)}</h3><span class="price">${money(m.price)}</span></div>
        <p>${esc(m.desc)}</p>
        <div class="card-bottom"><span class="tag">${esc(m.size)}</span>
          <button type="button" class="add-btn" data-add="${m.id}">Savatchaga +</button></div>
      </div>
    </article>`;
  }

  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) { addToCart(add.dataset.add); return; }
    const qty = e.target.closest('[data-qty]');
    if (qty) { changeQty(qty.dataset.qty, Number(qty.dataset.delta)); return; }
    const rm = e.target.closest('[data-remove]');
    if (rm) { removeFromCart(rm.dataset.remove); return; }
  });

  /* ---------- Bosh sahifa: mashhur mahsulotlar, sharhlar, FAQ ---------- */
  if (page === 'home') {
    const popular = $('#popularGrid');
    if (popular) popular.innerHTML = MENU.filter(m => m.badge).slice(0, 3).map(cardMarkup).join('');

    const reviewBox = $('#reviewBox');
    let reviewIndex = 0;
    function showReview(i) {
      reviewIndex = (i + REVIEWS.length) % REVIEWS.length;
      const r = REVIEWS[reviewIndex];
      reviewBox.innerHTML = `<div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
        <p>«${esc(r.text)}»</p><strong>${esc(r.name)}</strong><small>Mehmon · ${reviewIndex + 1} / ${REVIEWS.length}</small>`;
    }
    if (reviewBox) {
      showReview(0);
      $('#reviewPrev').addEventListener('click', () => showReview(reviewIndex - 1));
      $('#reviewNext').addEventListener('click', () => showReview(reviewIndex + 1));
    }
    bindAccordion();
    bindSubscribe();
  }

  /* ---------- Menyu sahifasi ---------- */
  if (page === 'menu') {
    const filters = $('#menuFilters');
    const grid = $('#fullMenuGrid');
    let activeCat = 'all';
    let query = '';
    filters.innerHTML = CATEGORIES.map(c =>
      `<button type="button" class="menu-tab ${c.id === 'all' ? 'is-active' : ''}" data-cat="${c.id}" aria-pressed="${c.id === 'all'}">${esc(c.label)}</button>`
    ).join('');
    function renderMenu() {
      const list = MENU.filter(m =>
        (activeCat === 'all' || m.category === activeCat) &&
        (!query || [m.name, m.desc].join(' ').toLowerCase().includes(query))
      );
      $('#menuResultCount').textContent = String(list.length);
      $('#menuEmpty').hidden = list.length > 0;
      grid.innerHTML = list.map(cardMarkup).join('');
    }
    filters.addEventListener('click', e => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      activeCat = btn.dataset.cat;
      $$('.menu-tab', filters).forEach(b => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      renderMenu();
    });
    $('#menuSearch').addEventListener('input', e => { query = e.target.value.trim().toLowerCase(); renderMenu(); });
    renderMenu();
  }

  /* ---------- Savatcha sahifasi ---------- */
  function renderCart() {
    const box = $('#cartItems');
    if (!box) return;
    const rows = cart.map(r => {
      const m = itemById(r.id);
      if (!m) return '';
      return `<article class="cart-row">
        <div class="drink-art cart-thumb ${m.tone}" aria-hidden="true"></div>
        <div class="cart-info"><h3>${esc(m.name)}</h3><p>${esc(m.size)} · ${money(m.price)}</p>
          <div class="qty-ctrl">
            <button type="button" data-qty="${m.id}" data-delta="-1" aria-label="Kamaytirish">−</button>
            <span>${r.qty}</span>
            <button type="button" data-qty="${m.id}" data-delta="1" aria-label="Oshirish">+</button>
          </div>
        </div>
        <div class="cart-sum"><strong>${money(m.price * r.qty)}</strong>
          <button type="button" class="remove-link" data-remove="${m.id}">O'chirish</button></div>
      </article>`;
    }).join('');
    box.innerHTML = rows || `<div class="empty-box">Savatchangiz bo'sh. <a href="menu.html">Menyuga o'tish →</a></div>`;
    $('#cartSubtotal').textContent = money(cartTotal());
    $('#cartTotal').textContent = money(cartTotal());
    $('#checkoutBtn').disabled = cart.length === 0;
  }
  if (page === 'cart') {
    renderCart();
    $('#checkoutBtn').addEventListener('click', () => {
      const name = $('#orderName').value.trim();
      const phone = $('#orderPhone').value.trim();
      if (name.length < 2 || phone.length < 7) {
        toast('Ism va telefon raqamini to\'ldiring');
        return;
      }
      const order = { name, phone, note: $('#orderNote').value.trim(), total: cartTotal(), items: cart.length, date: new Date().toISOString() };
      const orders = read('coffeecup_orders_v1', []);
      orders.push(order);
      write('coffeecup_orders_v1', orders);
      cart = [];
      saveCart();
      renderCart();
      $('#orderSuccess').hidden = false;
      $('#orderSuccessName').textContent = name;
      $('#orderForm').reset();
      toast('Buyurtma qabul qilindi (demo)');
    });
  }

  /* ---------- Kontakt: stol bronlash + FAQ ---------- */
  if (page === 'contact') {
    bindAccordion();
    $('#bookingForm').addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const name = String(fd.get('name') || '').trim();
      const phone = String(fd.get('phone') || '').trim();
      const date = String(fd.get('date') || '');
      const time = String(fd.get('time') || '');
      const guests = String(fd.get('guests') || '2');
      const err = $('#bookingError');
      if (name.length < 2 || phone.length < 7 || !date || !time) {
        err.textContent = 'Ism, telefon, sana va vaqtni to\'ldiring.';
        err.hidden = false;
        return;
      }
      err.hidden = true;
      const list = read(BOOKING_KEY, []);
      list.push({ name, phone, date, time, guests });
      write(BOOKING_KEY, list);
      $('#bookingSuccess').hidden = false;
      $('#bookingSuccessText').textContent = `${name}, ${date} kuni soat ${time} ga ${guests} kishi uchun stol band qilindi (demo).`;
      e.target.reset();
      toast('Stol band qilindi (demo)');
    });
  }

  function bindAccordion() {
    $$('.faq-item summary').forEach(s => s.addEventListener('click', () => {
      setTimeout(() => {
        $$('.faq-item').forEach(item => { if (item !== s.parentElement) item.open = false; });
      }, 0);
    }));
  }
  function bindSubscribe() {
    const form = $('#subscribeForm');
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = $('#subscribeEmail');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) { toast('To\'g\'ri email kiriting'); return; }
      const subs = read('coffeecup_subs_v1', []);
      if (!subs.includes(input.value.trim())) subs.push(input.value.trim());
      write('coffeecup_subs_v1', subs);
      input.value = '';
      toast('Obuna bo\'ldingiz (demo)');
    });
  }
})();
