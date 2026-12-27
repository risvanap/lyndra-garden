import { store } from '../state/store.js';

let selectedPot = null;
let selectedQuantity = 1;

export function renderProductModal() {
  const container = document.getElementById('product-modal-container');
  if (!container) return;

  const product = store.activeModalProduct;
  const isOpen = Boolean(product);

  container.className = `modal-backdrop ${isOpen ? 'open' : ''}`;

  if (!product) {
    container.innerHTML = '';
    return;
  }

  // Initialize selected pot if not set or if product changed
  if (!selectedPot || !product.potOptions.find(p => p.id === selectedPot.id)) {
    selectedPot = product.potOptions ? product.potOptions[0] : null;
  }

  const effectivePrice = product.price + (selectedPot ? selectedPot.priceDiff : 0);
  const formattedPrice = store.formatPrice(effectivePrice);
  const isWishlisted = store.isWishlisted(product.id);

  container.innerHTML = `
    <div class="product-modal-card" id="modal-content-card">
      <button class="modal-close-btn" id="modal-close-btn" aria-label="Close Product Details">&times;</button>

      <!-- Left: Image Gallery & Badges -->
      <div class="modal-gallery-pane">
        <div style="position: relative; width: 100%; text-align: center;">
          <img 
            src="${product.image}" 
            alt="${product.name}" 
            class="modal-main-image"
          />
          <div style="margin-top: 14px; display: flex; justify-content: center; gap: 8px;">
            <span class="product-badge badge-${product.badgeType || 'bestseller'}">${product.badge || 'SANCTUARY'}</span>
            ${product.care.petSafe ? `<span class="product-badge badge-petsafe">🐾 Pet Safe</span>` : ''}
          </div>
        </div>
      </div>

      <!-- Right: Detailed Spec & Actions -->
      <div class="modal-info-pane">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">
          <span style="font-size: 0.8rem; font-weight: 700; text-transform: uppercase; color: var(--sage-500); letter-spacing: 0.08em;">
            ${product.categoryLabel}
          </span>
          <div class="product-rating">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            <strong>${product.rating}</strong>
            <span style="color: var(--text-muted); font-size: 0.8rem;">(${product.reviewCount} Reviews)</span>
          </div>
        </div>

        <h2 style="font-family: var(--font-serif); font-size: 1.85rem; font-weight: 700; line-height: 1.2; margin-bottom: 4px;">
          ${product.name}
        </h2>
        <p style="font-size: 0.9rem; font-style: italic; color: var(--text-muted); margin-bottom: 16px;">
          ${product.botanicalName}
        </p>

        <!-- Price Display -->
        <div style="margin-bottom: 14px;">
          <span style="font-size: 1.8rem; font-weight: 800; color: var(--forest-800); letter-spacing: -0.02em;">
            ${formattedPrice}
          </span>
          ${product.originalPrice ? `
            <span style="font-size: 1rem; text-decoration: line-through; color: var(--text-muted); margin-left: 10px;">
              ${store.formatPrice(product.originalPrice + (selectedPot ? selectedPot.priceDiff : 0))}
            </span>
          ` : ''}
        </div>

        <!-- Care Tags & Stock Status -->
        <div class="modal-care-tags">
          <span class="care-tag ${product.care?.petSafe ? 'tag-safe' : 'tag-warn'}">
            ${product.care?.petSafe ? '🐾 Pet Safe' : 'Keep Away from Pets'}
          </span>
          <span class="care-tag tag-neutral">
            ☀️ ${product.care?.light?.toLowerCase().includes('low') ? 'Low Light' : 'Bright Indirect'}
          </span>
          <span class="care-tag tag-neutral">
            🌱 ${product.care?.difficulty || 'Easy Care'}
          </span>
          <span class="care-tag tag-stock">
            ● ${product.badgeType === 'rare' ? 'Only 3 left in stock' : 'In Stock — Ready to Ship'}
          </span>
        </div>

        <p style="font-size: 0.92rem; line-height: 1.6; color: var(--text-secondary); margin-bottom: 22px;">
          ${product.description}
        </p>

        <!-- Ceramic Pot / Planter Finish Selector -->
        ${product.potOptions && product.potOptions.length > 0 ? `
          <div class="pot-selector-box">
            <label class="pot-selector-label">
              Ceramic Planter Finish: <strong>${selectedPot ? selectedPot.name : ''}</strong>
              ${selectedPot && selectedPot.priceDiff > 0 ? `(+${store.formatPrice(selectedPot.priceDiff)})` : ''}
            </label>
            <div class="pot-option-swatches">
              ${product.potOptions.map(pot => `
                <button 
                  class="pot-swatch-btn ${selectedPot && selectedPot.id === pot.id ? 'selected' : ''}" 
                  data-pot-id="${pot.id}"
                >
                  <span class="pot-color-dot" style="background-color: ${pot.hex || '#999'};"></span>
                  <span>${pot.name}</span>
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Horticultural Care Specifications Accordion -->
        <div class="care-accordion-box">
          <div style="font-size: 0.8125rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: var(--forest-700); margin-bottom: 8px;">
            🌿 Horticultural Care Profile
          </div>
          <div class="care-spec-row">
            <span class="care-spec-label">Sunlight</span>
            <span class="care-spec-value">${product.care.light}</span>
          </div>
          <div class="care-spec-row">
            <span class="care-spec-label">Watering Rhythm</span>
            <span class="care-spec-value">${product.care.water}</span>
          </div>
          <div class="care-spec-row">
            <span class="care-spec-label">Humidity</span>
            <span class="care-spec-value">${product.care.humidity}</span>
          </div>
          <div class="care-spec-row">
            <span class="care-spec-label">Pet Compatibility</span>
            <span class="care-spec-value">${product.care.petSafe ? '🐾 100% Non-Toxic & Pet Safe' : '⚠️ Toxic if ingested by pets'}</span>
          </div>
          <div class="care-spec-row">
            <span class="care-spec-label">Dimensions</span>
            <span class="care-spec-value">${product.dimensions.height} (Pot: ${product.dimensions.potDiameter})</span>
          </div>
        </div>

        <!-- Quantity & Add to Cart Controls -->
        <div style="display: flex; gap: 14px; align-items: center; margin-top: 10px;">
          <div class="qty-control-box" style="padding: 4px 8px;">
            <button class="qty-btn" id="modal-qty-minus">&minus;</button>
            <span class="qty-number" id="modal-qty-val" style="padding: 0 10px;">${selectedQuantity}</span>
            <button class="qty-btn" id="modal-qty-plus">&plus;</button>
          </div>

          <button class="btn-primary" id="modal-add-btn" style="flex: 1; padding: 14px 24px;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            <span>Add to Bag • ${store.formatPrice(effectivePrice * selectedQuantity)}</span>
          </button>

          <button class="action-btn ${isWishlisted ? 'active' : ''}" id="modal-wishlist-btn" title="Save to Wishlist" style="width: 48px; height: 48px; flex-shrink: 0;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="${isWishlisted ? '#E74C3C' : 'none'}" stroke="${isWishlisted ? '#E74C3C' : 'currentColor'}" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>

        <!-- Verified Reviews Preview -->
        <!-- PIN Code Delivery Checker -->
        <div class="pin-checker-box">
          <label class="pin-checker-label" for="modal-pin-input">Check Delivery &amp; COD Availability</label>
          <div class="pin-checker-row">
            <input type="text" id="modal-pin-input" class="pin-checker-input" placeholder="Enter 6-digit PIN (e.g. 682001)" maxlength="6" inputmode="numeric" />
            <button type="button" id="modal-pin-check-btn" class="pin-checker-btn">Check</button>
          </div>
          <div id="modal-pin-result" class="pin-checker-result"></div>
        </div>

        ${product.reviews && product.reviews.length > 0 ? `
          <div style="margin-top: 30px; border-top: 1px solid var(--border-subtle); padding-top: 20px;">
            <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
              <span>Collector Reviews</span>
              <span style="font-size: 0.75rem; color: var(--gold-500); background: var(--bg-secondary); padding: 2px 8px; border-radius: var(--radius-full);">Verified Orders</span>
            </h4>
            ${product.reviews.map(rev => `
              <div style="background: var(--bg-secondary); padding: 14px; border-radius: var(--radius-md); margin-bottom: 10px; font-size: 0.85rem;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                  <strong style="color: var(--text-primary);">${rev.author}</strong>
                  <span style="color: var(--text-muted); font-size: 0.75rem;">${rev.date}</span>
                </div>
                <div style="color: var(--gold-500); margin-bottom: 6px;">★★★★★</div>
                <p style="color: var(--text-secondary); line-height: 1.5;">${rev.comment}</p>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    </div>
  `;

  // Attach Modal Listeners
  const closeBtn = container.querySelector('#modal-close-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      store.closeProductModal();
    });
  }

  container.addEventListener('click', (e) => {
    if (e.target === container) {
      store.closeProductModal();
    }
  });

  // Pot Swatches
  container.querySelectorAll('.pot-swatch-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const potId = btn.getAttribute('data-pot-id');
      selectedPot = product.potOptions.find(p => p.id === potId);
      renderProductModal();
    });
  });

  // Quantity adjustments
  const minusBtn = container.querySelector('#modal-qty-minus');
  const plusBtn = container.querySelector('#modal-qty-plus');
  if (minusBtn && plusBtn) {
    minusBtn.addEventListener('click', () => {
      if (selectedQuantity > 1) {
        selectedQuantity--;
        renderProductModal();
      }
    });
    plusBtn.addEventListener('click', () => {
      selectedQuantity++;
      renderProductModal();
    });
  }

  // Add to Cart
  const addBtn = container.querySelector('#modal-add-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      store.addToCart(product, selectedPot, selectedQuantity);
      selectedQuantity = 1;
      store.closeProductModal();
      store.toggleCart(true);
    });
  }

  // Wishlist
  const wishBtn = container.querySelector('#modal-wishlist-btn');
  if (wishBtn) {
    wishBtn.addEventListener('click', () => {
      store.toggleWishlist(product.id);
      renderProductModal();
    });
  }

  // PIN Code Delivery Checker
  const pinInput = container.querySelector('#modal-pin-input');
  const pinBtn = container.querySelector('#modal-pin-check-btn');
  const pinResult = container.querySelector('#modal-pin-result');
  const checkPin = () => {
    const pin = (pinInput?.value || '').replace(/\D/g, '');
    if (!pinResult) return;
    if (pin.length !== 6) {
      pinResult.className = 'pin-checker-result pin-error';
      pinResult.textContent = 'Please enter a valid 6-digit Indian PIN code.';
      return;
    }
    const prefix = Number(pin.slice(0, 2));
    if (prefix >= 67 && prefix <= 69) {
      pinResult.className = 'pin-checker-result pin-ok';
      pinResult.textContent = `✓ Delivery to ${pin}: 1–2 business days (Kerala Express) • COD Available`;
    } else if (prefix >= 50 && prefix <= 66) {
      pinResult.className = 'pin-checker-result pin-ok';
      pinResult.textContent = `✓ Delivery to ${pin}: 2–4 business days (South India) • COD Available`;
    } else if (Number(pin[0]) >= 1 && Number(pin[0]) <= 8) {
      pinResult.className = 'pin-checker-result pin-ok';
      pinResult.textContent = `✓ Delivery to ${pin}: 3–5 business days • UPI / Prepaid Recommended`;
    } else {
      pinResult.className = 'pin-checker-result pin-error';
      pinResult.textContent = 'Sorry, we currently do not deliver to this PIN code.';
    }
  };
  pinBtn?.addEventListener('click', checkPin);
  pinInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      checkPin();
    }
  });
}

store.subscribe('modal:product', () => {
  renderProductModal();
});
store.subscribe('currency:change', () => {
  if (store.activeModalProduct) renderProductModal();
});
