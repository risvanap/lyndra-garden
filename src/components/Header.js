import { store } from '../state/store.js';

let isSearchOpen = false;

export function renderHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const cartCount = store.getCartCount();
  const wishlistCount = store.wishlist.size;

  header.innerHTML = `
    <div class="cozy-header-wrap">
      <div class="container cozy-header">
        <!-- Brand -->
        <a href="#" class="cozy-brand" id="brand-home-link">
          <span class="cozy-brand-mark" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
              <path d="M12 7v10"/>
              <path d="M8.5 11.5C9.5 13 11 13.5 12 13.5s2.5-.5 3.5-2"/>
            </svg>
          </span>
          <span class="cozy-brand-name">LyndraGarden</span>
        </a>

        <!-- Center Navigation -->
        <nav class="cozy-nav" aria-label="Main navigation">
          <button class="cozy-nav-link" data-scroll="catalog-section">Our Plants</button>
          <button class="cozy-nav-link" data-scroll="guides-section">Blog</button>
          <button class="cozy-nav-link" data-scroll="why-section">About</button>
          <button class="cozy-nav-link" id="nav-contact-btn">Contact</button>
        </nav>

        <!-- Right Actions -->
        <div class="cozy-header-actions">
          <button class="cozy-icon-btn" id="search-toggle-btn" title="Search" aria-label="Search plants">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>

          <button class="cozy-icon-btn" id="wishlist-trigger-btn" title="Saved Plants" aria-label="Wishlist">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            ${wishlistCount > 0 ? `<span class="cozy-cart-badge" id="wishlist-badge">${wishlistCount}</span>` : ''}
          </button>

          <button class="cozy-icon-btn cozy-cart-btn" id="cart-trigger-btn" title="Shopping Bag" aria-label="Cart">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            ${cartCount > 0 ? `<span class="cozy-cart-badge" id="cart-badge">${cartCount}</span>` : ''}
          </button>
        </div>
      </div>

      ${isSearchOpen ? `
        <div class="cozy-search-drawer">
          <div class="container">
            <div class="cozy-search-bar">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input type="text" id="global-search-input" placeholder="Search rare monsteras, philodendrons, planters..." value="${store.searchQuery}" autofocus />
              ${store.searchQuery ? '<button id="search-clear-btn" aria-label="Clear search">&times;</button>' : ''}
            </div>
          </div>
        </div>
      ` : ''}
    </div>
  `;

  header.querySelector('#brand-home-link')?.addEventListener('click', (e) => {
    e.preventDefault();
    store.setCategory('all');
    store.setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  header.querySelectorAll('[data-scroll]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.getAttribute('data-scroll'))?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  header.querySelector('#nav-contact-btn')?.addEventListener('click', () => {
    store.togglePlantDoctor(true);
  });

  header.querySelector('#search-toggle-btn')?.addEventListener('click', () => {
    isSearchOpen = !isSearchOpen;
    renderHeader();
    if (isSearchOpen) header.querySelector('#global-search-input')?.focus();
  });

  const searchInput = header.querySelector('#global-search-input');
  searchInput?.addEventListener('input', (e) => {
    store.setSearchQuery(e.target.value);
    if (e.target.value.trim().length > 0) {
      document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  header.querySelector('#search-clear-btn')?.addEventListener('click', () => {
    store.setSearchQuery('');
    renderHeader();
  });

  header.querySelector('#wishlist-trigger-btn')?.addEventListener('click', () => {
    store.toggleWishlistDrawer(true);
  });

  header.querySelector('#cart-trigger-btn')?.addEventListener('click', () => {
    store.toggleCart(true);
  });
}

store.subscribe('cart:change', () => {
  const badge = document.getElementById('cart-badge');
  const cartCount = store.getCartCount();
  if (badge) {
    badge.textContent = cartCount;
    if (cartCount === 0) badge.remove();
  } else if (cartCount > 0) {
    renderHeader();
  }
});

store.subscribe('wishlist:change', () => renderHeader());
store.subscribe('currency:change', () => renderHeader());
