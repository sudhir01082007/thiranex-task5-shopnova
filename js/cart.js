/**
 * cart.js — Shopping Cart Module
 * Manages cart state with localStorage persistence.
 */

const Cart = (() => {
  const STORAGE_KEY = 'shopnova_cart';
  let items = [];

  /* ---- Load from localStorage ---- */
  function load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      items = saved ? JSON.parse(saved) : [];
    } catch {
      items = [];
    }
  }

  /* ---- Save to localStorage ---- */
  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    render();
    updateBadge();
  }

  /* ---- Add item ---- */
  function add(product, qty = 1) {
    const existing = items.find(i => i.id === product.id);
    if (existing) {
      existing.qty = Math.min(existing.qty + qty, 10);
    } else {
      items.push({ ...product, qty });
    }
    save();
    showToast(`${product.emoji} "${product.name}" added to cart!`, 'success');
  }

  /* ---- Remove item ---- */
  function remove(id) {
    items = items.filter(i => i.id !== id);
    save();
  }

  /* ---- Update quantity ---- */
  function updateQty(id, delta) {
    const item = items.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) items = items.filter(i => i.id !== id);
    save();
  }

  /* ---- Clear all ---- */
  function clear() {
    items = [];
    save();
  }

  /* ---- Get totals ---- */
  function getTotal() {
    return items.reduce((sum, i) => sum + i.price * i.qty, 0);
  }

  /* ---- Get item count ---- */
  function getCount() {
    return items.reduce((sum, i) => sum + i.qty, 0);
  }

  /* ---- Update cart badge ---- */
  function updateBadge() {
    const badge = document.getElementById('cart-badge');
    const count = getCount();
    if (badge) {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'inline-flex' : 'none';
    }
  }

  /* ---- Render cart drawer ---- */
  function render() {
    const body   = document.getElementById('cart-body');
    const empty  = document.getElementById('cart-empty');
    const foot   = document.getElementById('drawer-foot');
    const sub    = document.getElementById('sub-total');
    const grand  = document.getElementById('grand-total');

    if (!body) return;

    if (items.length === 0) {
      body.innerHTML = '';
      if (empty) empty.style.display = 'flex';
      if (foot)  foot.style.display  = 'none';
      return;
    }

    if (empty) empty.style.display = 'none';
    if (foot)  foot.style.display  = 'block';

    body.innerHTML = items.map(item => `
      <div class="cart-item" id="ci-${item.id}">
        <div class="cart-item-img">${item.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${formatPrice(item.price)}</div>
          <div class="cart-item-controls">
            <button class="ci-qty-btn" onclick="Cart.updateQty(${item.id}, -1)">−</button>
            <span style="min-width:20px;text-align:center;font-weight:600">${item.qty}</span>
            <button class="ci-qty-btn" onclick="Cart.updateQty(${item.id}, 1)">+</button>
            <button class="ci-remove" onclick="Cart.remove(${item.id})">Remove</button>
          </div>
        </div>
      </div>
    `).join('');

    const total = getTotal();
    if (sub)   sub.textContent   = formatPrice(total);
    if (grand) grand.textContent = formatPrice(total);
  }

  /* ---- Public API ---- */
  return { load, add, remove, updateQty, clear, getTotal, getCount, render, updateBadge, get items() { return items; } };
})();
