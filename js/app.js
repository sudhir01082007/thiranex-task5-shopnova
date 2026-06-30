/**
 * app.js — Main Application Entry Point
 * Wires up router, cart, UI events, and all page views.
 */

/* ============================================================
   GLOBAL HELPERS
   ============================================================ */

/** Show a toast notification */
function showToast(msg, type = 'info') {
  const wrap  = document.getElementById('toast-wrap');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  wrap.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

/** Build a product card HTML string */
function buildProductCard(p) {
  return `
    <div class="product-card fade-in" onclick="Router.navigate('/products/${p.id}')" id="pc-${p.id}">
      ${p.badge === 'sale' ? '<span class="badge-sale">SALE</span>' : ''}
      ${p.badge === 'new'  ? '<span class="badge-new">NEW</span>'  : ''}
      <div class="product-img-wrap">
        <span class="product-emoji">${p.emoji}</span>
      </div>
      <div class="product-info">
        <div class="product-cat">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-stars">${renderStars(p.rating)} <small style="color:var(--text3)">(${p.reviews.toLocaleString()})</small></div>
        <div class="product-footer">
          <div>
            <div class="product-price">${formatPrice(p.price)}</div>
            ${p.oldPrice ? `<div class="product-old">${formatPrice(p.oldPrice)}</div>` : ''}
          </div>
          <button class="add-btn" onclick="event.stopPropagation(); Cart.add(window._products.find(x=>x.id===${p.id}))" id="add-${p.id}">+ Add</button>
        </div>
      </div>
    </div>`;
}


/* ============================================================
   HOME VIEW
   ============================================================ */
function renderHome() {
  const featured  = PRODUCTS.slice(0, 8);
  const catCards  = CATEGORIES.map(c => {
    const count = PRODUCTS.filter(p => p.category === c.id).length;
    return `<div class="cat-card" onclick="Router.navigate('/products?cat=${c.id}')" id="cat-${c.id}">
      <div class="cat-icon">${c.icon}</div>
      <div class="cat-name">${c.name}</div>
      <div class="cat-count">${count} products</div>
    </div>`;
  }).join('');

  document.getElementById('app').innerHTML = `
    <!-- HERO -->
    <section class="hero">
      <div style="position:relative;z-index:1;max-width:720px;">
        <div class="hero-tag">🚀 New Arrivals Every Week</div>
        <h1 class="hero-title">Shop Premium.<br/>Live Better.</h1>
        <p class="hero-sub">Discover thousands of curated products across electronics, fashion, home, sports and more — all in one place.</p>
        <div class="hero-btns">
          <a href="#/products" class="btn-primary" id="hero-shop-btn">Shop Now →</a>
          <a href="#/about" class="btn-ghost" id="hero-learn-btn">Learn More</a>
        </div>
        <div class="hero-stats">
          <div class="stat"><div class="stat-num">24+</div><div class="stat-lbl">Products</div></div>
          <div class="stat"><div class="stat-num">6</div><div class="stat-lbl">Categories</div></div>
          <div class="stat"><div class="stat-num">4.7★</div><div class="stat-lbl">Avg Rating</div></div>
          <div class="stat"><div class="stat-num">Free</div><div class="stat-lbl">Shipping</div></div>
        </div>
      </div>
    </section>

    <!-- CATEGORIES -->
    <div class="section">
      <div class="section-head">
        <h2 class="section-title">Shop by <span>Category</span></h2>
      </div>
      <div class="cat-grid">${catCards}</div>
    </div>

    <!-- FEATURED PRODUCTS -->
    <div class="section" style="background:var(--bg2);max-width:100%;padding:80px 0;">
      <div style="max-width:1280px;margin:0 auto;padding:0 24px;">
        <div class="section-head">
          <h2 class="section-title">Featured <span>Products</span></h2>
          <a href="#/products" class="btn-ghost" id="view-all-btn">View All →</a>
        </div>
        <div class="product-grid">${featured.map(buildProductCard).join('')}</div>
      </div>
    </div>

    <!-- PROMO BANNER -->
    <div class="section">
      <div style="background:linear-gradient(135deg,#3b1a6b,#1a0a40);border:1px solid var(--border);border-radius:var(--radius);padding:60px 48px;text-align:center;">
        <h2 style="font-family:'Outfit',sans-serif;font-size:2.2rem;font-weight:800;margin-bottom:16px;">Free Shipping on Orders Above <span style="color:var(--gold)">₹999</span></h2>
        <p style="color:var(--text2);margin-bottom:28px;font-size:1.05rem;">Use code <strong style="color:var(--accent2)">SHOPNOVA</strong> for an extra 10% off your first order!</p>
        <a href="#/products" class="btn-primary" id="promo-btn">Grab the Deal →</a>
      </div>
    </div>`;
}


/* ============================================================
   PRODUCTS LIST VIEW
   ============================================================ */
function renderProducts(params) {
  const urlCat  = params ? params.cat  : null;
  const urlSort = params ? params.sort : null;

  let currentCat  = urlCat  || 'all';
  let currentSort = urlSort || 'default';
  let searchQuery = '';

  function getFiltered() {
    let list = currentCat === 'all' ? [...PRODUCTS] : getProductsByCategory(currentCat);
    if (searchQuery) list = list.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.desc.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return sortProducts(list, currentSort);
  }

  function renderGrid() {
    const filtered = getFiltered();
    const grid = document.getElementById('prod-grid');
    const count = document.getElementById('prod-count');
    if (count) count.textContent = `${filtered.length} product${filtered.length !== 1 ? 's' : ''} found`;
    if (grid) grid.innerHTML = filtered.length
      ? filtered.map(buildProductCard).join('')
      : `<div style="grid-column:1/-1;text-align:center;padding:80px;color:var(--text2)"><p style="font-size:3rem;">😕</p><p style="margin-top:12px;">No products found.</p></div>`;
  }

  const catBtns = [{ id: 'all', name: 'All' }, ...CATEGORIES].map(c =>
    `<button class="filter-btn ${currentCat === c.id ? 'active' : ''}" data-cat="${c.id}" id="cat-btn-${c.id}">${c.id === 'all' ? 'All' : c.name}</button>`
  ).join('');

  document.getElementById('app').innerHTML = `
    <div class="page-banner">
      <h1>All Products</h1>
      <p>Discover our curated collection of premium products</p>
    </div>
    <div class="section">
      <div class="filters-bar" id="filters-bar">
        ${catBtns}
        <select class="sort-select" id="sort-select">
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="rating">Highest Rated</option>
          <option value="newest">Newest</option>
        </select>
        <input type="text" class="filter-select" id="prod-search" placeholder="🔍 Search…" style="flex:1;min-width:160px;" autocomplete="off"/>
        <span class="results-count" id="prod-count"></span>
      </div>
      <div class="product-grid" id="prod-grid"></div>
    </div>`;

  // Pre-select category from URL
  if (urlCat) {
    const btn = document.querySelector(`[data-cat="${urlCat}"]`);
    if (btn) { document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active'); }
  }

  renderGrid();

  // Category filter buttons
  document.getElementById('filters-bar').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCat = btn.dataset.cat;
    renderGrid();
  });

  // Sort select
  document.getElementById('sort-select').addEventListener('change', e => {
    currentSort = e.target.value;
    renderGrid();
  });

  // Inline search
  document.getElementById('prod-search').addEventListener('input', e => {
    searchQuery = e.target.value;
    renderGrid();
  });
}


/* ============================================================
   PRODUCT DETAIL VIEW
   ============================================================ */
function renderProductDetail(params) {
  const product = getProductById(params.id);
  if (!product) { Router.navigate('/products'); return; }

  let qty = 1;

  document.getElementById('app').innerHTML = `
    <div class="detail-page">
      <div class="breadcrumb">
        <a href="#/">Home</a><span>›</span>
        <a href="#/products">Products</a><span>›</span>
        <a href="#/products?cat=${product.category}">${product.category}</a><span>›</span>
        ${product.name}
      </div>
      <div class="detail-grid">
        <div>
          <div class="detail-img-box" id="detail-img">${product.emoji}</div>
        </div>
        <div>
          <div class="detail-badge">
            ${product.badge === 'sale' ? '<span class="badge-sale">SALE</span>' : ''}
            ${product.badge === 'new'  ? '<span class="badge-new">NEW</span>'  : ''}
          </div>
          <div style="color:var(--text3);font-size:.9rem;text-transform:uppercase;letter-spacing:.08em;margin-bottom:8px;">${product.category}</div>
          <h1 class="detail-title">${product.name}</h1>
          <div class="detail-stars">
            ${renderStars(product.rating)}
            <span class="detail-reviews">&nbsp;${product.rating} (${product.reviews.toLocaleString()} reviews)</span>
          </div>
          <p class="detail-desc">${product.desc}</p>
          <div>
            <span class="detail-price">${formatPrice(product.price)}</span>
            ${product.oldPrice ? `<span class="detail-old">&nbsp;${formatPrice(product.oldPrice)}</span>` : ''}
            ${product.oldPrice ? `<span style="color:var(--green);font-size:.9rem;margin-left:8px;">Save ${formatPrice(product.oldPrice - product.price)}</span>` : ''}
          </div>
          <div class="detail-actions">
            <div class="qty-control">
              <button class="qty-btn" id="qty-minus">−</button>
              <span class="qty-num" id="qty-display">1</span>
              <button class="qty-btn" id="qty-plus">+</button>
            </div>
            <button class="btn-primary" id="detail-add-btn">🛒 Add to Cart</button>
          </div>
          <ul class="features-list">
            ${product.features.map(f => `<li>${f}</li>`).join('')}
          </ul>
          <div style="margin-top:24px;display:flex;gap:16px;flex-wrap:wrap;">
            <span style="color:var(--green);font-size:.9rem;">✓ Free Shipping</span>
            <span style="color:var(--green);font-size:.9rem;">✓ 7-Day Returns</span>
            <span style="color:var(--green);font-size:.9rem;">✓ Secure Payment</span>
          </div>
        </div>
      </div>
    </div>`;

  // Qty controls
  document.getElementById('qty-minus').addEventListener('click', () => {
    if (qty > 1) { qty--; document.getElementById('qty-display').textContent = qty; }
  });
  document.getElementById('qty-plus').addEventListener('click', () => {
    if (qty < 10) { qty++; document.getElementById('qty-display').textContent = qty; }
  });
  document.getElementById('detail-add-btn').addEventListener('click', () => {
    Cart.add(product, qty);
    openCart();
  });
}


/* ============================================================
   ABOUT VIEW
   ============================================================ */
function renderAbout() {
  document.getElementById('app').innerHTML = `
    <div class="section">
      <div class="about-hero">
        <h1>About <span style="color:var(--accent2)">ShopNova</span></h1>
        <p style="color:var(--text2);font-size:1.1rem;max-width:600px;margin:16px auto;">We're on a mission to make premium shopping accessible to everyone. Quality products, fair prices, fast delivery.</p>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:24px;margin-bottom:60px;">
        ${[
          { icon:'🎯', title:'Our Mission', text:'Curate the best products from around the world and deliver them to your doorstep at unbeatable prices.' },
          { icon:'🌱', title:'Sustainability', text:'We partner with eco-conscious brands and use minimal, recyclable packaging for every order.' },
          { icon:'🛡️', title:'Trust & Safety', text:'100% secure payments, genuine products, and a hassle-free 7-day return policy on all orders.' },
        ].map(c => `
          <div class="info-card">
            <div style="font-size:2.5rem;margin-bottom:16px;">${c.icon}</div>
            <h4>${c.title}</h4>
            <p style="color:var(--text2);margin-top:8px;">${c.text}</p>
          </div>`).join('')}
      </div>
      <div class="section-head"><h2 class="section-title">Meet the <span>Team</span></h2></div>
      <div class="team-grid">
        ${[
          { name:'Aryan Sharma',  role:'CEO & Founder',      emoji:'👨‍💼' },
          { name:'Priya Nair',    role:'Head of Product',     emoji:'👩‍💻' },
          { name:'Ravi Menon',    role:'Lead Developer',      emoji:'👨‍💻' },
          { name:'Sneha Gupta',   role:'UI/UX Designer',      emoji:'👩‍🎨' },
          { name:'Kabir Patel',   role:'Marketing Director',  emoji:'👨‍📊' },
          { name:'Ananya Rao',    role:'Customer Success',    emoji:'👩‍🎯' },
        ].map(m => `
          <div class="team-card">
            <div class="team-avatar">${m.emoji}</div>
            <div class="team-name">${m.name}</div>
            <div class="team-role">${m.role}</div>
          </div>`).join('')}
      </div>
    </div>`;
}


/* ============================================================
   CONTACT VIEW
   ============================================================ */
function renderContact() {
  document.getElementById('app').innerHTML = `
    <div class="page-banner">
      <h1>Contact Us</h1>
      <p>We're here to help. Reach out anytime!</p>
    </div>
    <div class="section">
      <div class="contact-grid">
        <div class="contact-info">
          ${[
            { icon:'📍', title:'Address',  text:'42, MG Road, Bengaluru, Karnataka 560001' },
            { icon:'📞', title:'Phone',    text:'+91 98765 43210' },
            { icon:'✉️', title:'Email',    text:'support@shopnova.in' },
            { icon:'⏰', title:'Hours',    text:'Mon–Sat: 9am – 7pm IST' },
          ].map(c => `
            <div class="info-card">
              <h4>${c.icon} ${c.title}</h4>
              <p>${c.text}</p>
            </div>`).join('')}
        </div>
        <div class="contact-form">
          <h2>Send a Message</h2>
          <form id="contact-form" novalidate>
            <div class="form-group">
              <label for="cf-name">Full Name</label>
              <input type="text" class="form-control" id="cf-name" placeholder="Your name" required/>
            </div>
            <div class="form-group">
              <label for="cf-email">Email Address</label>
              <input type="email" class="form-control" id="cf-email" placeholder="your@email.com" required/>
            </div>
            <div class="form-group">
              <label for="cf-subject">Subject</label>
              <input type="text" class="form-control" id="cf-subject" placeholder="Order issue, return, etc."/>
            </div>
            <div class="form-group">
              <label for="cf-msg">Message</label>
              <textarea class="form-control" id="cf-msg" rows="5" placeholder="Describe your issue…" required></textarea>
            </div>
            <button type="submit" class="btn-primary full" id="cf-submit">Send Message →</button>
          </form>
        </div>
      </div>
    </div>`;

  document.getElementById('contact-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('cf-name').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const msg   = document.getElementById('cf-msg').value.trim();
    if (!name || !email || !msg) { showToast('Please fill in all required fields.', 'error'); return; }
    showToast(`✅ Thanks ${name}! We'll reply to ${email} within 24 hours.`, 'success');
    document.getElementById('contact-form').reset();
  });
}


/* ============================================================
   CART DRAWER CONTROLS
   ============================================================ */
function openCart() {
  document.getElementById('cart-drawer').classList.add('open');
  document.getElementById('overlay').classList.add('show');
}
function closeCart() {
  document.getElementById('cart-drawer').classList.remove('open');
  document.getElementById('overlay').classList.remove('show');
}


/* ============================================================
   GLOBAL SEARCH
   ============================================================ */
function initSearch() {
  const input = document.getElementById('search-input');
  if (!input) return;
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const q = input.value.trim();
      if (q) {
        Router.navigate('/products');
        // Wait for products view to render
        setTimeout(() => {
          const ps = document.getElementById('prod-search');
          if (ps) { ps.value = q; ps.dispatchEvent(new Event('input')); }
        }, 200);
      }
    }
  });
}


/* ============================================================
   INIT — Boot the application
   ============================================================ */
(function init() {
  // Expose PRODUCTS for inline onclick handlers
  window._products = PRODUCTS;

  // Load cart from storage
  Cart.load();
  Cart.updateBadge();

  // Register routes
  Router.on('/',              () => renderHome());
  Router.on('/products',      (p) => renderProducts(new URLSearchParams(window.location.hash.split('?')[1] || '')));
  Router.on('/products/:id',  (p) => renderProductDetail(p));
  Router.on('/about',         () => renderAbout());
  Router.on('/contact',       () => renderContact());

  // Start router
  Router.init();

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').style.boxShadow =
      window.scrollY > 20 ? '0 4px 24px rgba(0,0,0,.4)' : 'none';
  });

  // Cart open/close
  document.getElementById('cart-btn').addEventListener('click', openCart);
  document.getElementById('close-cart').addEventListener('click', closeCart);
  document.getElementById('overlay').addEventListener('click', closeCart);
  document.getElementById('keep-btn').addEventListener('click', closeCart);
  document.getElementById('checkout-btn').addEventListener('click', () => {
    if (Cart.getCount() === 0) { showToast('Your cart is empty!', 'error'); return; }
    showToast('🎉 Order placed! Thank you for shopping with ShopNova.', 'success');
    Cart.clear();
    closeCart();
  });

  // Mobile hamburger
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('nav-links').classList.toggle('open');
  });

  // Global search
  initSearch();

  // Close nav on link click (mobile)
  document.getElementById('nav-links').addEventListener('click', () => {
    document.getElementById('nav-links').classList.remove('open');
  });
})();
