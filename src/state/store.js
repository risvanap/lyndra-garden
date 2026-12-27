import { PRODUCTS } from '../data/plants.js';
import { trackAddToCart, trackInitiateCheckout } from '../utils/analytics.js';

const CURRENCIES = {
  INR: { symbol: '₹', rate: 1.0, label: 'INR (₹)' },
  USD: { symbol: '$', rate: 1 / 83.5, label: 'USD ($)' },
  EUR: { symbol: '€', rate: 0.92 / 83.5, label: 'EUR (€)' },
  GBP: { symbol: '£', rate: 0.79 / 83.5, label: 'GBP (£)' }
};

const FREE_SHIPPING_THRESHOLD_USD = 999;

class Store {
  constructor() {
    this.subscribers = new Map();
    this.cart = this.loadLocalStorage('lyndra_cart_v2', []);
    this.wishlist = new Set(this.loadLocalStorage('lyndra_wishlist', ['pink-princess', 'fiddle-leaf-fig']));
    this.currency = this.loadLocalStorage('lyndra_currency_v2', 'INR');
    this.theme = this.loadLocalStorage('lyndra_theme', 'light');
    this.lang = 'en';
    this.promoCode = 'LYNDRA15'; // Default applied coupon for warm welcome
    this.promoDiscountPercent = 15;

    // Filter & Search states
    this.searchQuery = '';
    this.selectedCategory = 'all';
    this.filterPetSafe = false;
    this.filterDifficulty = 'all';
    this.filterMaxPrice = 5000;
    this.sortBy = 'featured';

    // Active modals
    this.activeModalProduct = null;
    this.isCartOpen = false;
    this.isWishlistOpen = false;
    this.isCheckoutOpen = false;
    this.isPlantDoctorOpen = false;
    this.isQuizModalOpen = false;

    // Apply theme to DOM on init
    document.documentElement.setAttribute('data-theme', this.theme);
  }

  loadLocalStorage(key, defaultVal) {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : defaultVal;
    } catch {
      return defaultVal;
    }
  }

  saveLocalStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      console.warn('Storage save failed:', e);
    }
  }

  subscribe(event, callback) {
    if (!this.subscribers.has(event)) {
      this.subscribers.set(event, []);
    }
    this.subscribers.get(event).push(callback);
    return () => {
      const arr = this.subscribers.get(event);
      this.subscribers.set(event, arr.filter(cb => cb !== callback));
    };
  }

  notify(event, payload) {
    if (this.subscribers.has(event)) {
      this.subscribers.get(event).forEach(cb => cb(payload));
    }
    if (this.subscribers.has('*')) {
      this.subscribers.get('*').forEach(cb => cb({ event, payload }));
    }
  }

  // --- Currency & Formatting ---
  setCurrency(curr) {
    if (CURRENCIES[curr]) {
      this.currency = curr;
      this.saveLocalStorage('lyndra_currency_v2', curr);
      this.notify('currency:change', curr);
    }
  }

  formatPrice(usdAmount) {
    const config = CURRENCIES[this.currency] || CURRENCIES.USD;
    const converted = usdAmount * config.rate;
    if (this.currency === 'INR') {
      return `${config.symbol}${Math.round(converted).toLocaleString('en-IN')}`;
    }
    return `${config.symbol}${converted.toFixed(0)}`;
  }

  // --- Theme Toggle ---
  toggleTheme() {
    this.theme = this.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', this.theme);
    this.saveLocalStorage('lyndra_theme', this.theme);
    this.notify('theme:change', this.theme);
  }

  // --- Cart Operations ---
  addToCart(product, potOption = null, quantity = 1) {
    const effectivePot = potOption || (product.potOptions ? product.potOptions[0] : null);
    const cartId = `${product.id}-${effectivePot ? effectivePot.id : 'std'}`;

    const existingIndex = this.cart.findIndex(item => item.cartId === cartId);
    if (existingIndex > -1) {
      this.cart[existingIndex].quantity += quantity;
    } else {
      this.cart.push({
        cartId,
        productId: product.id,
        product,
        potOption: effectivePot,
        quantity
      });
    }

    this.saveLocalStorage('lyndra_cart_v2', this.cart);
    this.notify('cart:change', this.cart);
    trackAddToCart(product, (product.price + (effectivePot?.priceDiff || 0)) * quantity);
    this.showToast('Added to Botanical Bag', `${product.name} has been placed in your sanctuary bag.`, 'success');
  }

  updateCartQuantity(cartId, delta) {
    const item = this.cart.find(i => i.cartId === cartId);
    if (item) {
      item.quantity += delta;
      if (item.quantity <= 0) {
        this.cart = this.cart.filter(i => i.cartId !== cartId);
      }
      this.saveLocalStorage('lyndra_cart_v2', this.cart);
      this.notify('cart:change', this.cart);
    }
  }

  removeFromCart(cartId) {
    this.cart = this.cart.filter(i => i.cartId !== cartId);
    this.saveLocalStorage('lyndra_cart_v2', this.cart);
    this.notify('cart:change', this.cart);
  }

  applyPromo(code) {
    const clean = code.trim().toUpperCase();
    if (clean === 'LYNDRA15') {
      this.promoCode = clean;
      this.promoDiscountPercent = 15;
      this.notify('cart:change', this.cart);
      this.showToast('Promo Applied!', '15% Sanctuary Special discount activated.', 'success');
      return { success: true, message: '15% Sanctuary Special applied!' };
    } else if (clean === 'SPRING20') {
      this.promoCode = clean;
      this.promoDiscountPercent = 20;
      this.notify('cart:change', this.cart);
      this.showToast('VIP Promo Applied!', '20% Botanical Collector discount applied!', 'success');
      return { success: true, message: '20% Botanical Collector discount applied!' };
    } else {
      return { success: false, message: 'Invalid promo code. Try "LYNDRA15"' };
    }
  }

  removePromo() {
    this.promoCode = null;
    this.promoDiscountPercent = 0;
    this.notify('cart:change', this.cart);
  }

  getCartCount() {
    return this.cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  getItemUnitPrice(item) {
    const base = item.product.price;
    const potDiff = item.potOption ? (item.potOption.priceDiff || 0) : 0;
    return base + potDiff;
  }

  getCartSubtotal() {
    return this.cart.reduce((sum, item) => sum + (this.getItemUnitPrice(item) * item.quantity), 0);
  }

  getCartDiscount() {
    if (!this.promoCode) return 0;
    const subtotal = this.getCartSubtotal();
    return Math.round(subtotal * (this.promoDiscountPercent / 100));
  }

  getShippingCost() {
    const subtotal = this.getCartSubtotal();
    if (subtotal === 0) return 0;
    return subtotal >= FREE_SHIPPING_THRESHOLD_USD ? 0 : 149;
  }

  getCartTotal() {
    const subtotal = this.getCartSubtotal();
    if (subtotal === 0) return 0;
    const discount = this.getCartDiscount();
    const shipping = this.getShippingCost();
    const tax = Math.round((subtotal - discount) * 0.05); // 5% eco botanical tax
    return subtotal - discount + shipping + tax;
  }

  getFreeShippingRemaining() {
    const subtotal = this.getCartSubtotal();
    const diff = FREE_SHIPPING_THRESHOLD_USD - subtotal;
    return diff > 0 ? diff : 0;
  }

  getFreeShippingPercent() {
    const subtotal = this.getCartSubtotal();
    const pct = (subtotal / FREE_SHIPPING_THRESHOLD_USD) * 100;
    return Math.min(100, Math.round(pct));
  }

  // --- Wishlist Operations ---
  toggleWishlist(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (this.wishlist.has(productId)) {
      this.wishlist.delete(productId);
      this.showToast('Removed from Wishlist', `${product ? product.name : 'Item'} removed.`, 'info');
    } else {
      this.wishlist.add(productId);
      this.showToast('Saved to Wishlist', `${product ? product.name : 'Item'} saved for later.`, 'success');
    }
    this.saveLocalStorage('lyndra_wishlist', Array.from(this.wishlist));
    this.notify('wishlist:change', Array.from(this.wishlist));
  }

  isWishlisted(productId) {
    return this.wishlist.has(productId);
  }

  // --- Filtering & Sorting ---
  setSearchQuery(q) {
    this.searchQuery = q;
    this.notify('filter:change', null);
  }

  setCategory(cat) {
    this.selectedCategory = cat;
    this.notify('filter:change', null);
  }

  setFilters({ petSafe, difficulty, maxPrice, sortBy }) {
    if (petSafe !== undefined) this.filterPetSafe = petSafe;
    if (difficulty !== undefined) this.filterDifficulty = difficulty;
    if (maxPrice !== undefined) this.filterMaxPrice = maxPrice;
    if (sortBy !== undefined) this.sortBy = sortBy;
    this.notify('filter:change', null);
  }

  getFilteredProducts() {
    let result = [...PRODUCTS];

    // Search query
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase().trim();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.botanicalName.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q)
      );
    }

    // Category
    if (this.selectedCategory !== 'all') {
      result = result.filter(p => p.category === this.selectedCategory);
    }

    // Pet Safe
    if (this.filterPetSafe) {
      result = result.filter(p => p.care.petSafe === true);
    }

    // Difficulty
    if (this.filterDifficulty !== 'all') {
      result = result.filter(p => p.care.difficulty.toLowerCase().includes(this.filterDifficulty.toLowerCase()));
    }

    // Max Price
    if (this.filterMaxPrice) {
      result = result.filter(p => p.price <= this.filterMaxPrice);
    }

    // Sorting
    switch (this.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
      default:
        // Featured default ordering
        break;
    }

    return result;
  }

  // --- Modals & Drawers ---
  openProductModal(product) {
    this.activeModalProduct = product;
    this.notify('modal:product', product);
  }

  closeProductModal() {
    this.activeModalProduct = null;
    this.notify('modal:product', null);
  }

  toggleCart(open = null) {
    this.isCartOpen = open !== null ? open : !this.isCartOpen;
    if (this.isCartOpen) this.isWishlistOpen = false;
    this.notify('drawer:cart', this.isCartOpen);
  }

  toggleWishlistDrawer(open = null) {
    this.isWishlistOpen = open !== null ? open : !this.isWishlistOpen;
    if (this.isWishlistOpen) this.isCartOpen = false;
    this.notify('drawer:wishlist', this.isWishlistOpen);
  }

  toggleCheckout(open = null) {
    this.isCheckoutOpen = open !== null ? open : !this.isCheckoutOpen;
    if (this.isCheckoutOpen) {
      trackInitiateCheckout(this.getCartTotal(), this.getCartCount());
    }
    this.notify('modal:checkout', this.isCheckoutOpen);
  }

  togglePlantDoctor(open = null) {
    this.isPlantDoctorOpen = open !== null ? open : !this.isPlantDoctorOpen;
    this.notify('modal:plant-doctor', this.isPlantDoctorOpen);
  }

  toggleQuiz(open = null) {
    this.isQuizModalOpen = open !== null ? open : !this.isQuizModalOpen;
    this.notify('modal:quiz', this.isQuizModalOpen);
  }

  showToast(title, message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `lyndra-toast toast-${type}`;
    toast.innerHTML = `
      <div class="toast-content">
        <strong class="toast-title">${title}</strong>
        <p class="toast-desc">${message}</p>
      </div>
      <button class="toast-close" aria-label="Close">&times;</button>
    `;

    toast.querySelector('.toast-close').addEventListener('click', () => {
      toast.remove();
    });

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast-fade');
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }
}

export const store = new Store();
