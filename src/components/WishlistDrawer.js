import { store } from '../state/store.js';
import { PRODUCTS } from '../data/plants.js';

export function renderWishlistDrawer() {
  const container = document.getElementById('wishlist-drawer-container');
  if (!container) return;

  const isOpen = store.isWishlistOpen;
  const wishlistIds = Array.from(store.wishlist);
  const wishlistedProducts = PRODUCTS.filter(p => wishlistIds.includes(p.id));

  container.className = `drawer-backdrop ${isOpen ? 'open' : ''}`;

  container.innerHTML = `
    <aside class="cart-drawer-panel ${isOpen ? 'open' : ''}" id="wishlist-panel" aria-label="Saved Botanicals">
      <!-- Header -->
      <div class="cart-drawer-header">
        <div style="display: flex; align-items: center; gap: 8px;">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#E74C3C" stroke="#E74C3C" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
          <h3>Saved Sanctuary Botanicals (${wishlistedProducts.length})</h3>
        </div>
        <button class="modal-close-btn" id="wishlist-close-btn" aria-label="Close Wishlist">&times;</button>
      </div>

      <!-- Items List -->
      <div class="cart-drawer-items">
        ${wishlistedProducts.length === 0 ? `
          <div style="text-align: center; margin: auto; padding: 40px 20px;">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--sage-300)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 16px;">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            <h4 style="font-family: var(--font-serif); font-size: 1.3rem; margin-bottom: 8px;">No saved plants yet</h4>
            <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 24px;">Tap the heart icon on any rare botanical to save it to your sanctuary curation.</p>
            <button class="btn-primary" id="wishlist-browse-btn">Browse Collection</button>
          </div>
        ` : `
          ${wishlistedProducts.map(product => `
            <div class="cart-item-row" data-product-id="${product.id}">
              <img src="${product.image}" alt="${product.name}" class="cart-item-thumb" />
              <div class="cart-item-details">
                <div style="display: flex; justify-content: space-between;">
                  <h4 class="cart-item-name">${product.name}</h4>
                  <span style="font-size: 0.95rem; font-weight: 800; color: var(--forest-800);">
                    ${store.formatPrice(product.price)}
                  </span>
                </div>
                <div class="cart-item-pot">${product.categoryLabel} • ${product.care.difficulty}</div>

                <div style="display: flex; gap: 8px; margin-top: 12px;">
                  <button class="btn-primary wishlist-move-to-bag-btn" data-id="${product.id}" style="padding: 6px 14px; font-size: 0.78rem;">
                    Move to Bag
                  </button>
                  <button class="cart-item-remove-btn wishlist-remove-btn" data-id="${product.id}">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          `).join('')}
        `}
      </div>
    </aside>
  `;

  // Attach handlers
  const closeBtn = container.querySelector('#wishlist-close-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      store.toggleWishlistDrawer(false);
    });
  }

  container.addEventListener('click', (e) => {
    if (e.target === container) {
      store.toggleWishlistDrawer(false);
    }
  });

  const browseBtn = container.querySelector('#wishlist-browse-btn');
  if (browseBtn) {
    browseBtn.addEventListener('click', () => {
      store.toggleWishlistDrawer(false);
      const catEl = document.getElementById('catalog-section');
      if (catEl) catEl.scrollIntoView({ behavior: 'smooth' });
    });
  }

  container.querySelectorAll('.wishlist-move-to-bag-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const prod = PRODUCTS.find(p => p.id === id);
      if (prod) {
        store.addToCart(prod);
        store.toggleWishlist(id);
        store.toggleWishlistDrawer(false);
        store.toggleCart(true);
      }
    });
  });

  container.querySelectorAll('.wishlist-remove-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      store.toggleWishlist(id);
    });
  });
}

store.subscribe('drawer:wishlist', () => {
  renderWishlistDrawer();
});

store.subscribe('wishlist:change', () => {
  if (store.isWishlistOpen) renderWishlistDrawer();
});
store.subscribe('currency:change', () => {
  if (store.isWishlistOpen) renderWishlistDrawer();
});
