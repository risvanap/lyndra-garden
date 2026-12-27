import { store } from '../state/store.js';
import { INTEGRATIONS } from '../config/integrations.js';
import { trackPurchase } from '../utils/analytics.js';

const INDIAN_STATES = [
  'Kerala', 'Karnataka', 'Tamil Nadu', 'Maharashtra', 'Delhi',
  'Telangana', 'Andhra Pradesh', 'Gujarat', 'Rajasthan', 'West Bengal',
  'Uttar Pradesh', 'Goa', 'Punjab', 'Madhya Pradesh', 'Other State / UT'
];

// Replace with your live business WhatsApp number (country code + number, no + or spaces)
const WHATSAPP_NUMBER = '918086380373';

let checkoutStep = 1; // 1: Shipping, 2: Payment, 3: Confirmation
let generatedOrderId = null;
let generatedPaymentId = '';

async function persistOrder(orderPayload) {
  // Always keep a local copy for order history
  try {
    const existing = JSON.parse(localStorage.getItem('lyndra_orders') || '[]');
    existing.unshift(orderPayload);
    localStorage.setItem('lyndra_orders', JSON.stringify(existing.slice(0, 50)));
  } catch (err) {
    console.warn('Local order save failed:', err);
  }

  // Forward to Google Sheets / Webhook if configured
  if (INTEGRATIONS.ORDER_WEBHOOK_URL) {
    try {
      await fetch(INTEGRATIONS.ORDER_WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });
    } catch (err) {
      console.warn('Order webhook failed:', err);
    }
  }
}

function createEmptyOrderData() {
  return {
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: 'Kerala',
    pin: '',
    deliveryNotes: '',
    paymentMethod: 'upi',
    upiId: ''
  };
}

let orderData = createEmptyOrderData();

function buildWhatsAppOrderUrl(orderId, items, subtotal, discount, shipping, total) {
  const itemLines = items
    .map((item, idx) => {
      const unit = store.getItemUnitPrice(item);
      const potText = item.potOption ? ` (${item.potOption.name})` : '';
      return `${idx + 1}. ${item.product.name}${potText} × ${item.quantity} — ${store.formatPrice(unit * item.quantity)}`;
    })
    .join('\n');

  const lines = [
    `*New Order — LyndraGarden*`,
    orderId ? `Order ID: #${orderId}` : '',
    '',
    '*Items:*',
    itemLines,
    '',
    `Subtotal: ${store.formatPrice(subtotal)}`,
    discount > 0 ? `Discount (${store.promoCode}): -${store.formatPrice(discount)}` : '',
    `Shipping: ${shipping === 0 ? 'FREE' : store.formatPrice(shipping)}`,
    `*Total: ${store.formatPrice(total)}*`,
    '',
    '*Delivery Address:*',
    `${orderData.fullName}`,
    `Phone: +91 ${orderData.phone}`,
    orderData.address,
    `${orderData.city}, ${orderData.state} — ${orderData.pin}`,
    orderData.deliveryNotes ? `Note: ${orderData.deliveryNotes}` : '',
    '',
    `Payment Preference: ${orderData.paymentMethod.toUpperCase()}`
  ].filter(Boolean);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function renderCheckoutModal() {
  const container = document.getElementById('checkout-modal-container');
  if (!container) return;

  const isOpen = store.isCheckoutOpen;
  container.className = `modal-backdrop ${isOpen ? 'open' : ''}`;

  if (!isOpen) {
    container.innerHTML = '';
    return;
  }

  const items = store.cart;
  const subtotal = store.getCartSubtotal();
  const discount = store.getCartDiscount();
  const shipping = store.getShippingCost();
  const total = store.getCartTotal();

  container.innerHTML = `
    <div class="checkout-modal-card">
      <button class="modal-close-btn" id="checkout-close-btn" aria-label="Close Checkout">&times;</button>

      <!-- Step Indicator -->
      <div class="checkout-step-indicator">
        <div class="checkout-step-bubble ${checkoutStep >= 1 ? 'active' : ''}">
          <div class="checkout-step-number">1</div>
          <span>Delivery Address</span>
        </div>
        <div style="flex: 1; height: 2px; background: var(--border-subtle); margin: 0 10px;"></div>
        <div class="checkout-step-bubble ${checkoutStep >= 2 ? 'active' : ''}">
          <div class="checkout-step-number">2</div>
          <span>Payment</span>
        </div>
        <div style="flex: 1; height: 2px; background: var(--border-subtle); margin: 0 10px;"></div>
        <div class="checkout-step-bubble ${checkoutStep === 3 ? 'active' : ''}">
          <div class="checkout-step-number">3</div>
          <span>Confirmation</span>
        </div>
      </div>

      <!-- Step 1: Indian Delivery Address -->
      ${checkoutStep === 1 ? `
        <div>
          <h3 style="font-size: 1.55rem; font-weight: 800; margin-bottom: 6px;">
            Delivery Details (India)
          </h3>
          <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 22px;">
            Enter your delivery address for safe, insulated doorstep delivery across India.
          </p>

          <form id="shipping-form" class="checkout-form-grid">
            <div class="form-group">
              <label class="form-label">Full Name *</label>
              <input type="text" class="form-input" id="cust-name" value="${orderData.fullName}" placeholder="Enter your full name" required />
            </div>

            <div class="form-group">
              <label class="form-label">Mobile Number (+91) *</label>
              <input type="tel" class="form-input" id="cust-phone" value="${orderData.phone}" placeholder="10-digit mobile number" maxlength="10" inputmode="numeric" required />
            </div>

            <div class="form-group full">
              <label class="form-label">Email Address (Optional)</label>
              <input type="email" class="form-input" id="cust-email" value="${orderData.email}" placeholder="you@example.com" />
            </div>

            <div class="form-group full">
              <label class="form-label">House / Flat No., Street & Landmark *</label>
              <input type="text" class="form-input" id="cust-address" value="${orderData.address}" placeholder="e.g. Flat 4B, Green Residency, Near MG Road" required />
            </div>

            <div class="form-group">
              <label class="form-label">City / Town *</label>
              <input type="text" class="form-input" id="cust-city" value="${orderData.city}" placeholder="e.g. Kochi, Bengaluru, Mumbai" required />
            </div>

            <div class="form-group">
              <label class="form-label">State *</label>
              <select class="form-input" id="cust-state" required>
                ${INDIAN_STATES.map((st) => `<option value="${st}" ${orderData.state === st ? 'selected' : ''}>${st}</option>`).join('')}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">PIN Code *</label>
              <input type="text" class="form-input" id="cust-pin" value="${orderData.pin}" placeholder="6-digit PIN (e.g. 682001)" maxlength="6" inputmode="numeric" required />
            </div>

            <div class="form-group">
              <label class="form-label">Delivery Instructions (Optional)</label>
              <input type="text" class="form-input" id="cust-notes" value="${orderData.deliveryNotes}" placeholder="e.g. Leave in shaded porch" />
            </div>
          </form>

          <div style="margin-top: 24px; display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;">
            <span style="font-size: 0.92rem; color: var(--text-muted);">
              Total: <strong class="cart-total-amount">${store.formatPrice(total)}</strong>
            </span>
            <button class="cozy-pill-btn" style="margin-top: 0; padding: 12px 28px;" id="go-to-payment-btn">
              Continue to Payment &rarr;
            </button>
          </div>
        </div>
      ` : ''}

      <!-- Step 2: Indian Payment Options & WhatsApp Order -->
      ${checkoutStep === 2 ? `
        <div>
          <h3 style="font-size: 1.55rem; font-weight: 800; margin-bottom: 6px;">
            Choose Payment Method
          </h3>
          <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 20px;">
            Pay securely via UPI, Cash on Delivery, Card/Razorpay, or place your order directly on WhatsApp.
          </p>

          <div class="payment-method-selector">
            <div class="payment-method-card ${orderData.paymentMethod === 'upi' ? 'selected' : ''}" data-method="upi">
              <div style="font-size: 1.2rem; margin-bottom: 4px;">📲</div>
              <strong style="font-size: 0.85rem; display: block;">UPI / GPay</strong>
              <span style="font-size: 0.72rem; color: var(--text-muted);">GPay, PhonePe, Paytm</span>
            </div>

            <div class="payment-method-card ${orderData.paymentMethod === 'cod' ? 'selected' : ''}" data-method="cod">
              <div style="font-size: 1.2rem; margin-bottom: 4px;">💵</div>
              <strong style="font-size: 0.85rem; display: block;">Cash on Delivery</strong>
              <span style="font-size: 0.72rem; color: var(--text-muted);">Pay at your doorstep</span>
            </div>

            <div class="payment-method-card ${orderData.paymentMethod === 'razorpay' ? 'selected' : ''}" data-method="razorpay">
              <div style="font-size: 1.2rem; margin-bottom: 4px;">💳</div>
              <strong style="font-size: 0.85rem; display: block;">Card / Netbanking</strong>
              <span style="font-size: 0.72rem; color: var(--text-muted);">Via Razorpay</span>
            </div>
          </div>

          ${orderData.paymentMethod === 'upi' ? `
            <div style="margin-top: 16px;">
              <div class="form-group full">
                <label class="form-label">UPI ID (Optional for request)</label>
                <input type="text" class="form-input" id="cust-upi" value="${orderData.upiId}" placeholder="yourname@okaxis / yourname@ybl" />
              </div>
              <p style="font-size: 0.78rem; color: var(--text-muted); margin-top: 6px;">
                Supports Google Pay, PhonePe, Paytm &amp; BHIM. Live payment verification can be connected to Razorpay anytime.
              </p>
            </div>
          ` : ''}

          ${orderData.paymentMethod === 'cod' ? `
            <div style="background: var(--bg-secondary); padding: 16px; border-radius: 12px; margin-top: 16px; font-size: 0.86rem; color: var(--text-secondary);">
              Pay <strong>${store.formatPrice(total)}</strong> via cash or UPI when our courier delivers your plants safely to <strong>${orderData.city}, ${orderData.state}</strong>.
            </div>
          ` : ''}

          ${orderData.paymentMethod === 'razorpay' ? `
            <div style="background: var(--bg-secondary); padding: 16px; border-radius: 12px; margin-top: 16px; font-size: 0.86rem; color: var(--text-secondary);">
              Card &amp; Netbanking checkout placeholder ready for live <strong>Razorpay</strong> key integration.
            </div>
          ` : ''}

          <!-- Order Summary -->
          <div style="background: var(--bg-secondary); border-radius: 12px; padding: 16px; margin: 20px 0;">
            <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 6px;">
              <span>Subtotal (${items.length} item${items.length === 1 ? '' : 's'})</span>
              <span>${store.formatPrice(subtotal)}</span>
            </div>
            ${discount > 0 ? `
              <div style="display: flex; justify-content: space-between; font-size: 0.85rem; color: #2E7D32; margin-bottom: 6px;">
                <span>Discount (${store.promoCode})</span>
                <span>-${store.formatPrice(discount)}</span>
              </div>
            ` : ''}
            <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 6px;">
              <span>Insulated Shipping</span>
              <span>${shipping === 0 ? '<strong style="color:#2E7D32;">FREE</strong>' : store.formatPrice(shipping)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 1.08rem; font-weight: 800; border-top: 1px solid var(--border-subtle); padding-top: 8px; margin-top: 8px;">
              <span>Total to Pay</span>
              <span class="cart-total-amount">${store.formatPrice(total)}</span>
            </div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 10px;">
            <a
              href="${buildWhatsAppOrderUrl(null, items, subtotal, discount, shipping, total)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-whatsapp-order"
              id="whatsapp-order-btn"
            >
              <span>Order on WhatsApp (${store.formatPrice(total)})</span>
            </a>

            <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px;">
              <button class="cozy-outline-btn" id="back-to-address-btn">&larr; Back</button>
              <button class="cozy-pill-btn" style="margin-top: 0; padding: 12px 26px;" id="complete-order-btn">
                Confirm Order (${store.formatPrice(total)})
              </button>
            </div>
          </div>
        </div>
      ` : ''}

      <!-- Step 3: Confirmation -->
      ${checkoutStep === 3 ? `
        <div class="order-success-box">
          <div class="success-check-icon">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>

          <span style="font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: var(--cozy-caramel);">
            Order Placed
          </span>

          <h2 style="font-size: 2rem; font-weight: 800; margin: 6px 0 8px;">
            Thank you, ${orderData.fullName.split(' ')[0]}!
          </h2>

          <p style="font-size: 0.92rem; color: var(--text-secondary); max-width: 440px; margin: 0 auto 16px;">
            Your plants are being carefully inspected, hydrated, and packed in eco-friendly insulated boxes for safe delivery.
          </p>

          <div class="order-id-badge">
            ORDER #${generatedOrderId}
          </div>

          <div style="background: var(--bg-secondary); border-radius: 12px; padding: 18px; text-align: left; max-width: 480px; margin: 0 auto 24px; font-size: 0.85rem;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px; gap: 12px;">
              <span style="color: var(--text-muted);">Deliver To:</span>
              <strong style="text-align: right;">${orderData.city}, ${orderData.state} — ${orderData.pin}</strong>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
              <span style="color: var(--text-muted);">Mobile:</span>
              <strong>+91 ${orderData.phone}</strong>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
              <span style="color: var(--text-muted);">Payment:</span>
              <strong style="text-transform: uppercase;">${orderData.paymentMethod}${generatedPaymentId ? ` (${generatedPaymentId})` : ''}</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: var(--text-muted);">Estimated Delivery:</span>
              <strong style="color: #2E7D32;">3–5 Business Days</strong>
            </div>
          </div>

          <button class="cozy-pill-btn" style="margin-top: 0; padding: 12px 30px;" id="finish-continue-btn">
            Return to LyndraGarden
          </button>
        </div>
      ` : ''}
    </div>
  `;

  container.querySelector('#checkout-close-btn')?.addEventListener('click', () => {
    store.toggleCheckout(false);
  });

  container.addEventListener('click', (e) => {
    if (e.target === container && checkoutStep !== 3) {
      store.toggleCheckout(false);
    }
  });

  // Step 1 -> 2 validation
  container.querySelector('#go-to-payment-btn')?.addEventListener('click', (e) => {
    e.preventDefault();
    const name = container.querySelector('#cust-name').value.trim();
    const phone = container.querySelector('#cust-phone').value.replace(/\D/g, '');
    const email = container.querySelector('#cust-email').value.trim();
    const address = container.querySelector('#cust-address').value.trim();
    const city = container.querySelector('#cust-city').value.trim();
    const state = container.querySelector('#cust-state').value;
    const pin = container.querySelector('#cust-pin').value.replace(/\D/g, '');
    const notes = container.querySelector('#cust-notes').value.trim();

    if (!name || !address || !city) {
      store.showToast('Details Required', 'Please fill your name, address, and city.', 'info');
      return;
    }
    if (phone.length !== 10) {
      store.showToast('Invalid Mobile Number', 'Please enter a valid 10-digit Indian mobile number.', 'info');
      return;
    }
    if (pin.length !== 6) {
      store.showToast('Invalid PIN Code', 'Please enter a valid 6-digit Indian PIN code.', 'info');
      return;
    }

    orderData = { ...orderData, fullName: name, phone, email, address, city, state, pin, deliveryNotes: notes };
    checkoutStep = 2;
    renderCheckoutModal();
  });

  // Step 2 handlers
  container.querySelectorAll('.payment-method-card').forEach((card) => {
    card.addEventListener('click', () => {
      const upiEl = container.querySelector('#cust-upi');
      if (upiEl) orderData.upiId = upiEl.value.trim();
      orderData.paymentMethod = card.getAttribute('data-method');
      renderCheckoutModal();
    });
  });

  container.querySelector('#back-to-address-btn')?.addEventListener('click', () => {
    checkoutStep = 1;
    renderCheckoutModal();
  });

  container.querySelector('#complete-order-btn')?.addEventListener('click', () => {
    const upiEl = container.querySelector('#cust-upi');
    if (upiEl) orderData.upiId = upiEl.value.trim();

    const finalizeOrder = async (paymentId = '') => {
      generatedOrderId = `LG-${Math.floor(10000 + Math.random() * 90000)}`;
      generatedPaymentId = paymentId;

      const itemsSummary = items
        .map((it) => `${it.product.name}${it.potOption ? ` (${it.potOption.name})` : ''} x${it.quantity}`)
        .join('; ');

      await persistOrder({
        orderId: generatedOrderId,
        paymentId,
        createdAt: new Date().toISOString(),
        fullName: orderData.fullName,
        phone: orderData.phone,
        email: orderData.email,
        address: orderData.address,
        city: orderData.city,
        state: orderData.state,
        pin: orderData.pin,
        deliveryNotes: orderData.deliveryNotes,
        paymentMethod: orderData.paymentMethod,
        itemsSummary,
        subtotal,
        discount,
        shipping,
        total
      });

      checkoutStep = 3;
      trackPurchase(generatedOrderId, total, items.length);
      store.cart = [];
      store.saveLocalStorage('lyndra_cart_v2', []);
      store.notify('cart:change', []);
      renderCheckoutModal();
      store.showToast('Order Confirmed!', `Order #${generatedOrderId} placed successfully.`, 'success');
    };

    const usesOnlineGateway = orderData.paymentMethod === 'razorpay' || orderData.paymentMethod === 'upi';
    if (usesOnlineGateway && INTEGRATIONS.RAZORPAY_KEY_ID && typeof window.Razorpay === 'function') {
      const rzp = new window.Razorpay({
        key: INTEGRATIONS.RAZORPAY_KEY_ID,
        amount: Math.round(total * 100),
        currency: 'INR',
        name: INTEGRATIONS.BRAND_NAME,
        description: `Indoor Plant Order (${items.length} item${items.length === 1 ? '' : 's'})`,
        prefill: {
          name: orderData.fullName,
          email: orderData.email,
          contact: `+91${orderData.phone}`
        },
        notes: {
          address: `${orderData.address}, ${orderData.city}, ${orderData.state} - ${orderData.pin}`
        },
        theme: { color: INTEGRATIONS.BRAND_THEME_COLOR },
        handler: (response) => {
          finalizeOrder(response.razorpay_payment_id || '');
        }
      });
      rzp.open();
      return;
    }

    finalizeOrder('');
  });

  container.querySelector('#finish-continue-btn')?.addEventListener('click', () => {
    checkoutStep = 1;
    orderData = createEmptyOrderData();
    store.toggleCheckout(false);
  });
}

store.subscribe('modal:checkout', () => {
  checkoutStep = 1;
  renderCheckoutModal();
});
