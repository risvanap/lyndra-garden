import { store } from '../state/store.js';

export function renderHero() {
  const section = document.getElementById('hero-section');
  if (!section) return;

  const isMl = store.lang === 'ml';

  section.innerHTML = `
    <div class="cozy-hero">
      <div class="container cozy-hero-grid">
        <!-- Left Copy -->
        <div class="cozy-hero-left hero-anim" style="--hero-delay: 0ms;">
          <p class="cozy-hero-kicker">
            ${isMl ? 'നിങ്ങളുടെ വീടിനായി പ്രകൃതിയുടെ സ്പർശം' : "Nature's Touch For Your"}
            <span class="sparkle-glyph" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/>
                <path d="M19 3l.8 2.2L22 6l-2.2.8L19 9l-.8-2.2L16 6l2.2-.8L19 3z"/>
              </svg>
            </span>
          </p>

          <h1 class="cozy-hero-title">
            <span class="accent-caramel">${isMl ? 'മനോഹരമായ' : 'Cozy'}</span>
            <span>${isMl ? 'ഹരിത ഇടം' : 'Space'}</span>
          </h1>

          <p class="cozy-hero-sub">
            ${isMl
              ? 'കൈകൊണ്ട് തിരഞ്ഞെടുത്ത ആരോഗ്യമുള്ള ഇൻഡോർ ചെടികളിലൂടെ നിങ്ങളുടെ വീടിനെ ഒരു പച്ചപ്പുള്ള സ്വർഗ്ഗമാക്കി മാറ്റൂ.'
              : 'Transform your cozy space into a green sanctuary with our handpicked, lush plants.'}
          </p>
        </div>

        <!-- Right Visual Composition -->
        <div class="cozy-hero-right hero-anim" style="--hero-delay: 140ms;">
          <!-- Background Cozy Room Frame -->
          <div class="cozy-room-backdrop">
            <img src="/images/hero-sanctuary.webp" alt="Cozy green living room sanctuary" />
          </div>

          <!-- Center Vertical Arch Featured Plant -->
          <div class="cozy-arch-plant">
            <img src="/images/calathea-orbifolia.webp" alt="Calathea Orbifolia" />
            <span class="cozy-arch-label">Calathea Orbifolia</span>
          </div>

          <!-- Top-Right Callout -->
          <div class="hero-stat-chip chip-top">
            <strong>25%</strong>
            <span>${isMl ? 'മുറിയിൽ കൂടുതൽ ഓക്സിജൻ' : 'increased oxygen levels in your room'}</span>
          </div>

          <!-- Bottom-Left Callout -->
          <div class="hero-stat-chip chip-bottom">
            <strong>70%</strong>
            <span>${isMl ? 'വായുവിലെ മാലിന്യങ്ങൾ നീക്കം ചെയ്യുന്നു' : 'effective in removing toxic chemicals in air'}</span>
          </div>
        </div>
      </div>

      <!-- Left-Edge Caramel Pill Button -->
      <div class="cozy-hero-cta-row">
        <button class="cozy-pill-cta" id="hero-shop-btn">
          ${isMl ? 'ഇപ്പോൾ വാങ്ങൂ' : 'Shop now'}
        </button>
      </div>
    </div>

    <!-- Trust Strip: From Our Garden To Your Door -->
    <div class="container garden-door-strip reveal">
      <div class="garden-door-visual">
        <img src="/images/fiddle-leaf-fig.webp" alt="Plant prepared for delivery" />
      </div>

      <div class="garden-door-content">
        <h2>${isMl ? 'ഞങ്ങളുടെ തോട്ടത്തിൽ നിന്ന് നിങ്ങളുടെ വാതിൽക്കൽ' : 'From Our Garden To Your Door'}</h2>
        <div class="garden-door-perks">
          <div class="door-perk">
            <span class="door-perk-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="1" y="3" width="15" height="13"></rect>
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                <circle cx="5.5" cy="18.5" r="2.5"></circle>
                <circle cx="18.5" cy="18.5" r="2.5"></circle>
              </svg>
            </span>
            <span>${isMl ? 'വേഗമേറിയതും സുരക്ഷിതവുമായ ഡെലിവറി' : 'Fast and reliable shipping'}</span>
          </div>

          <div class="door-perk">
            <span class="door-perk-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <polyline points="9 12 11 14 15 10"></polyline>
              </svg>
            </span>
            <span>${isMl ? '100% സംതൃപ്തി ഗ്യാരണ്ടി' : '100% Satisfaction Guarantee'}</span>
          </div>

          <div class="door-perk">
            <span class="door-perk-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="1 4 1 10 7 10"></polyline>
                <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
              </svg>
            </span>
            <span>${isMl ? 'എളുപ്പമുള്ള റിട്ടേൺ പോളിസി' : 'Easy Returns Policy'}</span>
          </div>
        </div>
      </div>
    </div>
  `;

  section.querySelector('#hero-shop-btn')?.addEventListener('click', () => {
    document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
  });
}
