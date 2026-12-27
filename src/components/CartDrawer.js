import { store } from '../state/store.js';

export function renderCartDrawer() {
  const container = document.getElementById('cart-drawer-container');
  if (!container) return;

  const isOpen = store.isCartOpen;
  const items = store.cart;
  const cartCount = store.getCartCount();
  const subtotal = store.getCartSubtotal();
  const discount = store.getCartDiscount();
  const shipping = store.getShippingCost();
  const total = store.getCartTotal();
  const freeShippingDiff = store.getFreeShippingRemaining();
  const freeShippingPct = store.getFreeShippingPercent();

  container.className = `drawer-backdrop ${isOpen ? 'open' : ''}`;

  container.innerHTML = `
    <aside class="cart-drawer-panel ${isOpen ? 'open' : ''}" id="cart-panel" aria-label="Shopping Bag">
      <!-- Header -->
      <div class="cart-drawer-header">
        <div style="display: flex; align-items: center; gap: 8px;">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          <h3>Sanctuary Bag (${cartCount})</h3>
        </div>
        <button class="modal-close-btn" id="cart-close-btn" aria-label="Close Bag">&times;</button>
      </div>

      <!-- Free Shipping Progress -->
      <div class="free-shipping-bar-box">
        <div class="shipping-progress-text">
          <span>
            ${freeShippingDiff === 0 
              ? `🎉 <strong>Free Climate Delivery Unlocked!</strong>` 
              : `Add <strong>${store.formatPrice(freeShippingDiff)}</strong> for Free Climate Delivery`
            }
          </span>
          <span>${freeShippingPct}%</span>
        </div>
        <div class="shipping-progress-track">
          <div class="shipping-progress-bar shimmer" style="width: ${freeShippingPct}%;"></div>
        </div>
      </div>

      <!-- Cart Items List -->
      <div class="cart-drawer-items">
        ${items.length === 0 ? `
          <div style="text-align: center; margin: auto; padding: 40px 20px;">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--sage-300)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 16px;">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            <h4 style="font-family: var(--font-serif); font-size: 1.3rem; margin-bottom: 8px;">Your bag is empty</h4>
            <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 24px;">Your cozy space awaits its first green companion.</p>
            <button class="btn-primary" id="cart-start-shopping-btn">Explore Plants</button>
          </div>
        ` : `
          ${items.map(item => {
            const unitPrice = store.getItemUnitPrice(item);
            return `
              <div class="cart-item-row" data-cart-id="${item.cartId}">
                <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-thumb" />
                <div class="cart-item-details">
                  <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                    <h4 class="cart-item-name">${item.product.name}</h4>
                    <span class="cart-item-price" style="font-size: 0.95rem; font-weight: 800; margin-left: 8px;">
                      ${store.formatPrice(unitPrice * item.quantity)}
                    </span>
                  </div>

                  ${item.potOption ? `
                    <div class="cart-item-pot">Vessel: ${item.potOption.name}</div>
                  ` : ''}

                  <div class="cart-item-controls">
                    <div class="qty-control-box">
                      <button class="qty-btn" data-action="dec" data-cart-id="${item.cartId}">&minus;</button>
                      <span class="qty-number">${item.quantity}</span>
                      <button class="qty-btn" data-action="inc" data-cart-id="${item.cartId}">&plus;</button>
                    </div>

                    <button class="cart-item-remove-btn" data-action="remove" data-cart-id="${item.cartId}">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        `}
      </div>

      <!-- Footer & Calculations -->
      ${items.length > 0 ? `
        <div class="cart-drawer-footer">
          <!-- Coupon Input -->
          <div class="cart-promo-box">
            <input 
              type="text" 
              class="cart-promo-input" 
              id="cart-promo-input" 
              placeholder="Promo code (e.g. LYNDRA15)" 
              value="${store.promoCode || ''}"
            />
            <button class="cart-promo-btn" id="cart-promo-btn">Apply</button>
          </div>
          ${discount > 0 ? `<div class="promo-applied-pill">✓ <strong>${store.promoCode}</strong> (${store.promoDiscountPercent}%) applied</div>` : ''}

          <div class="cart-summary-line">
            <span>Subtotal</span>
            <span>${store.formatPrice(subtotal)}</span>
          </div>

          ${discount > 0 ? `
            <div class="cart-summary-line" style="color: #2E7D32;">
              <span>Promo Discount (${store.promoCode} - ${store.promoDiscountPercent}%)</span>
              <span>-${store.formatPrice(discount)}</span>
            </div>
          ` : ''}

          <div class="cart-summary-line">
            <span>Insulated Shipping</span>
            <span>${shipping === 0 ? `<strong style="color: #2E7D32;">FREE</strong>` : store.formatPrice(shipping)}</span>
          </div>

          <div class="cart-summary-line cart-summary-total">
            <span>Estimated Total</span>
            <span class="cart-total-amount">${store.formatPrice(total)}</span>
          </div>

          <button class="btn-checkout-submit" id="cart-checkout-btn">
            <span>Proceed to Checkout</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>

          <p style="text-align: center; font-size: 0.75rem; color: var(--text-muted); margin-top: 10px;">
            🔒 Guaranteed Safe &amp; Insulated Plant Delivery
          </p>
        </div>
      ` : ''}
    </aside>
  `;

  // Attach handlers
  const closeBtn = container.querySelector('#cart-close-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      store.toggleCart(false);
    });
  }

  container.addEventListener('click', (e) => {
    if (e.target === container) {
      store.toggleCart(false);
    }
  });

  const shopBtn = container.querySelector('#cart-start-shopping-btn');
  if (shopBtn) {
    shopBtn.addEventListener('click', () => {
      store.toggleCart(false);
      const catEl = document.getElementById('catalog-section');
      if (catEl) catEl.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Inc / Dec / Remove handlers
  container.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-action');
      const cartId = btn.getAttribute('data-cart-id');
      store.updateCartQuantity(cartId, action === 'inc' ? 1 : -1);
    });
  });

  container.querySelectorAll('.cart-item-remove-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cartId = btn.getAttribute('data-cart-id');
      store.removeFromCart(cartId);
    });
  });

  // Promo Code
  const promoBtn = container.querySelector('#cart-promo-btn');
  const promoInput = container.querySelector('#cart-promo-input');
  if (promoBtn && promoInput) {
    promoBtn.addEventListener('click', () => {
      const res = store.applyPromo(promoInput.value);
      if (!res.success) {
        store.showToast('Promo Notice', res.message, 'info');
      }
    });
  }

  // Checkout trigger
  const checkoutBtn = container.querySelector('#cart-checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      store.toggleCart(false);
      store.toggleCheckout(true);
    });
  }
}

store.subscribe('drawer:cart', () => {
  renderCartDrawer();
});

store.subscribe('cart:change', () => {
  if (store.isCartOpen) renderCartDrawer();
});

store.subscribe('currency:change', () => {
  if (store.isCartOpen) renderCartDrawer();
});
