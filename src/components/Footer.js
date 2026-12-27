import { store } from '../state/store.js';
import { openPolicyModal } from './PolicyModal.js';

export function renderFooter() {
  const footer = document.getElementById('site-footer');
  if (!footer) return;

  footer.innerHTML = `
    <div class="cozy-footer">
      <div class="container cozy-footer-grid">
        <!-- Brand -->
        <div class="cozy-footer-brand">
          <div class="cozy-footer-logo">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
              <path d="M12 7v10"/>
              <path d="M8.5 11.5C9.5 13 11 13.5 12 13.5s2.5-.5 3.5-2"/>
            </svg>
            <span>LyndraGarden</span>
          </div>
          <p>Handpicked indoor plants and artisan ceramic vessels crafted for calm, cozy living sanctuaries across India.</p>
          <p class="cozy-delivery-note">🚚 Kerala: 1–2 days &bull; All India: 3–5 business days</p>
        </div>

        <!-- Company -->
        <div class="cozy-footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#why-section">About Us</a></li>
            <li><a href="#catalog-section">Our Plants</a></li>
            <li><a href="#combos-section">Starter Packs</a></li>
            <li><a href="#guides-section">Our Blog</a></li>
          </ul>
        </div>

        <!-- Contact & Support -->
        <div class="cozy-footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="tel:+918086380373">+91 80863 80373</a></li>
            <li><a href="mailto:risvanap28@gmail.com">risvanap28@gmail.com</a></li>
            <li><a href="https://www.instagram.com/lyndra_garden/" target="_blank" rel="noopener noreferrer">@lyndra_garden</a></li>
            <li><a href="#" id="footer-doctor-link">Plant Doctor Support</a></li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div class="cozy-footer-col cozy-footer-newsletter">
          <h4>Get In Touch</h4>
          <form id="newsletter-form" class="cozy-newsletter-pill">
            <input type="email" id="newsletter-email-input" placeholder="Your email" required />
            <button type="submit">Subscribe</button>
          </form>
          <span class="cozy-footer-promo-hint">Use code <strong>LYNDRA15</strong> for 15% off your first order.</span>
        </div>
      </div>
    </div>

    <div class="cozy-footer-bottom">
      <div class="container cozy-footer-bottom-inner">
        <div class="cozy-legal-links">
          <button type="button" class="cozy-legal-btn" data-policy="terms">Terms and Conditions</button>
          <button type="button" class="cozy-legal-btn" data-policy="privacy">Privacy Policy</button>
          <button type="button" class="cozy-legal-btn" data-policy="shipping">Shipping Policy</button>
        </div>
        <div class="cozy-footer-copy">© 2026 LyndraGarden India. All Rights Reserved. &bull; <span class="dev-credit">Developed by <strong>Rishvan A P</strong></span></div>
      </div>
    </div>
  `;

  footer.querySelectorAll('[data-policy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openPolicyModal(btn.getAttribute('data-policy'));
    });
  });

  footer.querySelector('#footer-doctor-link')?.addEventListener('click', (e) => {
    e.preventDefault();
    store.togglePlantDoctor(true);
  });

  footer.querySelector('#newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = footer.querySelector('#newsletter-email-input');
    if (input?.value) {
      store.showToast('Welcome!', 'Use promo code LYNDRA15 for 15% off your order.', 'success');
      input.value = '';
    }
  });
}
