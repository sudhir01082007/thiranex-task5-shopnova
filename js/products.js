/**
 * products.js — Product Data Module
 * All product data lives here. Easy to extend.
 */

const CATEGORIES = [
  { id: 'electronics', name: 'Electronics', icon: '💻', desc: 'Gadgets & Tech' },
  { id: 'fashion',     name: 'Fashion',     icon: '👗', desc: 'Clothing & Style' },
  { id: 'home',        name: 'Home & Decor',icon: '🏠', desc: 'Interior & Living' },
  { id: 'sports',      name: 'Sports',      icon: '⚽', desc: 'Fitness & Outdoor' },
  { id: 'books',       name: 'Books',       icon: '📚', desc: 'Knowledge & Stories' },
  { id: 'beauty',      name: 'Beauty',      icon: '💄', desc: 'Skincare & Cosmetics' },
];

const PRODUCTS = [
  // Electronics
  { id: 1,  name: 'Pro Wireless Headphones',  category: 'electronics', price: 8999,  oldPrice: 12999, rating: 4.8, reviews: 2341, emoji: '🎧', badge: 'sale',    desc: 'Noise-cancelling Bluetooth headphones with 40-hour battery life and premium sound quality.', features: ['40hr battery', 'Active noise cancellation', 'Foldable design', 'USB-C charging'] },
  { id: 2,  name: 'Smart Watch Series 8',      category: 'electronics', price: 24999, oldPrice: 32000, rating: 4.7, reviews: 1876, emoji: '⌚', badge: 'sale',    desc: 'Premium smartwatch with health monitoring, GPS, and 2-day battery life.', features: ['Heart rate & SpO2', 'GPS built-in', 'Water resistant IP68', '45mm AMOLED display'] },
  { id: 3,  name: 'Mechanical Gaming Keyboard',category: 'electronics', price: 5499,  oldPrice: null,  rating: 4.6, reviews: 987,  emoji: '⌨️', badge: 'new',     desc: 'RGB backlit mechanical keyboard with Cherry MX switches for ultimate typing experience.', features: ['Cherry MX Red switches', 'Per-key RGB', 'Aluminium frame', 'Anti-ghosting'] },
  { id: 4,  name: '4K Webcam Pro',             category: 'electronics', price: 7299,  oldPrice: 9500,  rating: 4.5, reviews: 654,  emoji: '📷', badge: 'sale',    desc: 'Ultra HD 4K webcam with auto-focus and built-in ring light for professional video calls.', features: ['4K 30fps / 1080p 60fps', 'Auto light correction', 'Wide-angle lens', 'Plug & Play'] },
  { id: 5,  name: 'Portable Bluetooth Speaker', category: 'electronics', price: 3299, oldPrice: null,  rating: 4.4, reviews: 1230, emoji: '🔊', badge: null,      desc: 'Waterproof 360° surround sound speaker with 18-hour playtime.', features: ['360° sound', 'IPX7 waterproof', '18hr battery', 'True wireless pairing'] },
  { id: 6,  name: 'Wireless Mouse Ultra',       category: 'electronics', price: 2499, oldPrice: 3200,  rating: 4.3, reviews: 892,  emoji: '🖱️', badge: 'sale',    desc: 'Ergonomic wireless mouse with silent clicks and 70-day battery life.', features: ['Silent clicks', '70-day battery', '4000 DPI', 'Multi-device'] },

  // Fashion
  { id: 7,  name: 'Premium Linen Shirt',        category: 'fashion',     price: 1799, oldPrice: 2800,  rating: 4.5, reviews: 543,  emoji: '👔', badge: 'sale',    desc: 'Breathable 100% linen shirt perfect for summer. Available in multiple colours.', features: ['100% pure linen', 'Machine washable', 'Available S–XXL', 'Multiple colours'] },
  { id: 8,  name: 'Classic Leather Sneakers',   category: 'fashion',     price: 4299, oldPrice: null,  rating: 4.7, reviews: 1102, emoji: '👟', badge: 'new',     desc: 'Handcrafted genuine leather sneakers with cushioned sole for all-day comfort.', features: ['Genuine leather upper', 'Memory foam insole', 'Rubber outsole', 'Sizes 6–12'] },
  { id: 9,  name: 'Elegant Kurti Set',           category: 'fashion',     price: 2199, oldPrice: 3500,  rating: 4.6, reviews: 876,  emoji: '👗', badge: 'sale',    desc: 'Beautiful floral printed kurti with matching palazzo. Perfect for festive occasions.', features: ['Premium cotton blend', 'Floral print', 'Includes palazzo', 'Hand wash recommended'] },
  { id: 10, name: 'Minimalist Analog Watch',     category: 'fashion',     price: 3499, oldPrice: null,  rating: 4.4, reviews: 432,  emoji: '🕐', badge: null,      desc: 'Japanese movement analog watch with sapphire crystal glass and genuine leather strap.', features: ['Japanese Miyota movement', 'Sapphire glass', 'Genuine leather strap', '5ATM water resistant'] },

  // Home
  { id: 11, name: 'Aromatherapy Diffuser',       category: 'home',        price: 1999, oldPrice: 2800,  rating: 4.6, reviews: 765,  emoji: '🕯️', badge: 'sale',    desc: 'Ultrasonic essential oil diffuser with 7 LED colour modes and 500ml capacity.', features: ['7 LED colour modes', '500ml capacity', 'Auto shut-off', 'Whisper quiet'] },
  { id: 12, name: 'Smart LED Desk Lamp',          category: 'home',        price: 2599, oldPrice: null,  rating: 4.5, reviews: 543,  emoji: '💡', badge: 'new',     desc: 'Touch-control desk lamp with USB charging port and 5 brightness levels.', features: ['Touch control', '5 brightness levels', 'USB-A charging port', 'Memory function'] },
  { id: 13, name: 'Bamboo Kitchen Organiser',     category: 'home',        price: 1299, oldPrice: 1800,  rating: 4.3, reviews: 321,  emoji: '🪴', badge: 'sale',    desc: 'Eco-friendly bamboo kitchen organiser with adjustable dividers.', features: ['100% natural bamboo', 'Adjustable dividers', 'Easy to clean', 'Multiple sizes'] },
  { id: 14, name: 'Luxury Throw Blanket',          category: 'home',        price: 1799, oldPrice: null,  rating: 4.7, reviews: 654,  emoji: '🛏️', badge: null,      desc: 'Super soft sherpa fleece throw blanket. Perfect for cosy evenings.', features: ['Sherpa fleece', '130x150 cm', 'Machine washable', '10 colours available'] },

  // Sports
  { id: 15, name: 'Yoga Mat Premium',             category: 'sports',      price: 1599, oldPrice: 2200,  rating: 4.6, reviews: 987,  emoji: '🧘', badge: 'sale',    desc: 'Non-slip, eco-friendly TPE yoga mat with alignment lines. 6mm thick.', features: ['6mm thick TPE', 'Non-slip surface', 'Alignment lines', 'Includes carry strap'] },
  { id: 16, name: 'Adjustable Dumbbell Set',       category: 'sports',      price: 5999, oldPrice: 8000,  rating: 4.8, reviews: 1231, emoji: '🏋️', badge: 'sale',    desc: 'Space-saving adjustable dumbbells from 2kg to 24kg in a single set.', features: ['2–24kg adjustable', 'Quick-select dial', 'Anti-roll base', 'Compact storage'] },
  { id: 17, name: 'Running Shoes Ultra',           category: 'sports',      price: 3999, oldPrice: null,  rating: 4.5, reviews: 876,  emoji: '👟', badge: 'new',     desc: 'Lightweight running shoes with responsive foam and breathable mesh upper.', features: ['Responsive foam sole', 'Breathable mesh', 'Sizes 6–13', 'Reflective strips'] },

  // Books
  { id: 18, name: 'Atomic Habits – James Clear',  category: 'books',       price: 499,  oldPrice: 799,   rating: 4.9, reviews: 5432, emoji: '📗', badge: 'sale',    desc: 'The life-changing million-copy bestseller on building good habits and breaking bad ones.', features: ['Paperback 320 pages', 'Bestseller', 'English edition', 'Free bookmark included'] },
  { id: 19, name: 'Deep Work – Cal Newport',       category: 'books',       price: 449,  oldPrice: null,  rating: 4.7, reviews: 2341, emoji: '📘', badge: null,      desc: 'Rules for focused success in a distracted world. A must-read for professionals.', features: ['Paperback 296 pages', 'Business & self-help', 'English edition', 'Gift wrap available'] },
  { id: 20, name: 'The Alchemist – Paulo Coelho',  category: 'books',       price: 299,  oldPrice: 499,   rating: 4.8, reviews: 8765, emoji: '📙', badge: 'sale',    desc: 'A magical fable about following your dreams. One of the best-selling books in history.', features: ['Paperback 208 pages', 'International bestseller', 'English edition', 'Gift wrap available'] },

  // Beauty
  { id: 21, name: 'Vitamin C Serum 20%',          category: 'beauty',      price: 899,  oldPrice: 1400,  rating: 4.6, reviews: 2109, emoji: '✨', badge: 'sale',    desc: 'Brightening Vitamin C serum with hyaluronic acid for radiant, even-toned skin.', features: ['20% Vitamin C', 'Hyaluronic acid', 'Dermatologist tested', '30ml bottle'] },
  { id: 22, name: 'Rose Quartz Gua Sha',           category: 'beauty',      price: 699,  oldPrice: null,  rating: 4.5, reviews: 876,  emoji: '💆', badge: 'new',     desc: 'Authentic rose quartz gua sha tool for facial massage and de-puffing.', features: ['100% rose quartz', 'Includes guide card', 'Gift box packaging', 'All skin types'] },
  { id: 23, name: 'Matte Lipstick Collection',     category: 'beauty',      price: 599,  oldPrice: 900,   rating: 4.4, reviews: 1543, emoji: '💄', badge: 'sale',    desc: 'Long-lasting matte lipstick set with 6 trending shades. 8-hour wear formula.', features: ['8-hour wear', 'Moisturising formula', 'Set of 6 shades', 'Cruelty-free'] },
  { id: 24, name: 'Hair Growth Serum',             category: 'beauty',      price: 749,  oldPrice: null,  rating: 4.3, reviews: 987,  emoji: '💇', badge: null,      desc: 'Clinically tested hair growth serum with Biotin, Keratin, and Castor oil.', features: ['Biotin + Keratin', 'Castor oil formula', 'Clinically tested', '60ml bottle'] },
];

/**
 * Get products by category id
 */
function getProductsByCategory(catId) {
  return catId ? PRODUCTS.filter(p => p.category === catId) : PRODUCTS;
}

/**
 * Get single product by id
 */
function getProductById(id) {
  return PRODUCTS.find(p => p.id === Number(id));
}

/**
 * Search products
 */
function searchProducts(query) {
  const q = query.toLowerCase().trim();
  if (!q) return PRODUCTS;
  return PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.desc.toLowerCase().includes(q)
  );
}

/**
 * Sort products
 */
function sortProducts(products, method) {
  const arr = [...products];
  switch (method) {
    case 'price-asc':  return arr.sort((a, b) => a.price - b.price);
    case 'price-desc': return arr.sort((a, b) => b.price - a.price);
    case 'rating':     return arr.sort((a, b) => b.rating - a.rating);
    case 'newest':     return arr.sort((a, b) => b.id - a.id);
    default:           return arr;
  }
}

/**
 * Format price in Indian Rupees
 */
function formatPrice(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

/**
 * Render star string from rating number
 */
function renderStars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}
