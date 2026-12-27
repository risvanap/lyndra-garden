import { store } from '../state/store.js';
import { CATEGORIES } from '../data/plants.js';

export function renderProductCatalog() {
  const section = document.getElementById('catalog-section');
  if (!section) return;

  const products = store.getFilteredProducts();

  section.innerHTML = `
    <div class="container heroes-section">
      <div class="cozy-section-head reveal">
        <h2>Houseplant <span class="accent-caramel">Heroes</span></h2>
      </div>

      <!-- Subtle Category Pills -->
      <div class="heroes-filter-pills">
        ${CATEGORIES.map(cat => `
          <button class="hero-cat-pill ${store.selectedCategory === cat.id ? 'active' : ''}" data-cat="${cat.id}">
            ${cat.name}
          </button>
        `).join('')}
      </div>

      <!-- Minimal 4-Column Product Grid -->
      ${products.length === 0 ? `
        <div class="heroes-empty">
          <h3>No plants found</h3>
          <p>Try clearing your search or filters to browse all houseplants.</p>
          <button class="cozy-pill-btn" id="clear-all-filters-btn">Reset Filters</button>
        </div>
      ` : `
        <div class="heroes-grid">
          ${products.map((product, idx) => {
            const wishlisted = store.isWishlisted(product.id);
            return `
              <article class="hero-product-card reveal" style="--reveal-delay: ${(idx % 4) * 60}ms;" data-product-id="${product.id}">
                <div class="hero-product-media">
                  <img src="${product.image}" alt="${product.name}" loading="lazy" />

                  <button
                    class="hero-wishlist-btn ${wishlisted ? 'active' : ''}"
                    data-wishlist-id="${product.id}"
                    title="${wishlisted ? 'Remove from Wishlist' : 'Save to Wishlist'}"
                    aria-label="Toggle wishlist for ${product.name}"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="${wishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                  </button>

                  ${product.care?.petSafe ? `<span class="hero-card-tag">Pet Safe</span>` : ''}

                  <button class="hero-quick-add" data-quick-add="${product.id}" title="Add to Bag" aria-label="Add ${product.name} to bag">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                      <line x1="12" y1="5" x2="12" y2="19"></line>
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                  </button>
                  <span class="hero-vertical-label">${product.botanicalName.split(' ').slice(0, 2).join(' ')}</span>
                </div>
                <div class="hero-product-info">
                  <h3>${product.name}</h3>
                  <div class="hero-product-meta">
                    <span class="hero-product-price">${store.formatPrice(product.price)}</span>
                    <span class="hero-product-rating">★ ${product.rating.toFixed(1)}</span>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `}
    </div>
  `;

  section.querySelectorAll('.hero-cat-pill').forEach((chip) => {
    chip.addEventListener('click', () => {
      store.setCategory(chip.getAttribute('data-cat'));
    });
  });

  section.querySelector('#clear-all-filters-btn')?.addEventListener('click', () => {
    store.setCategory('all');
    store.setSearchQuery('');
    store.setFilters({ petSafe: false, difficulty: 'all', sortBy: 'featured' });
  });

  section.querySelectorAll('.hero-wishlist-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      store.toggleWishlist(btn.getAttribute('data-wishlist-id'));
    });
  });

  section.querySelectorAll('.hero-product-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.hero-quick-add') || e.target.closest('.hero-wishlist-btn')) return;
      const id = card.getAttribute('data-product-id');
      const prod = store.getFilteredProducts().find((p) => p.id === id);
      if (prod) store.openProductModal(prod);
    });
  });

  section.querySelectorAll('.hero-quick-add').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-quick-add');
      const prod = store.getFilteredProducts().find((p) => p.id === id);
      if (prod) {
        const defaultPot = prod.potOptions?.[0] || null;
        store.addToCart(prod, defaultPot, 1);
      }
    });
  });
}

store.subscribe('filter:change', () => renderProductCatalog());
store.subscribe('currency:change', () => renderProductCatalog());
store.subscribe('wishlist:change', () => renderProductCatalog());
