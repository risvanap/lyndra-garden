import { store } from '../state/store.js';

const COMBO_PACKS = [
  {
    id: 'combo-beginner-desk',
    name: 'Beginner Desk Pack',
    botanicalName: 'Combo • 2 Easy-Care Plants + Ceramic Pots',
    category: 'low-light',
    categoryLabel: 'Starter Pack',
    price: 999,
    originalPrice: 1398,
    saveText: 'Save ₹399',
    rating: 4.9,
    reviewCount: 42,
    image: '/images/sansevieria-moonshine.webp',
    includes: ['Sansevieria Moonshine', 'Calathea Mini', '2 Matte Pots + Care Card'],
    potOptions: [{ id: 'bundle-std', name: 'Matching Minimal Pots Included', priceDiff: 0, hex: '#DFD5C6' }],
    care: { petSafe: false, light: 'Low to Medium Light', difficulty: 'Beginner Friendly' }
  },
  {
    id: 'combo-bedroom-calm',
    name: 'Bedroom Calm Trio',
    botanicalName: 'Combo • 3 Air-Purifying Night Plants',
    category: 'low-light',
    categoryLabel: 'Best Value Combo',
    price: 1499,
    originalPrice: 2097,
    saveText: 'Save ₹598',
    rating: 4.95,
    reviewCount: 68,
    image: '/images/calathea-orbifolia.webp',
    includes: ['Calathea Orbifolia', 'Sansevieria Silver', 'White Orchid Mini'],
    potOptions: [{ id: 'bundle-std', name: 'Sandstone & Clay Trio Included', priceDiff: 0, hex: '#C88E56' }],
    care: { petSafe: true, light: 'Low / Indirect Light', difficulty: 'Beginner Friendly' }
  },
  {
    id: 'combo-living-luxe',
    name: 'Air-Purifier Living Bundle',
    botanicalName: 'Combo • Statement Living Room Set',
    category: 'rare',
    categoryLabel: 'Collector Bundle',
    price: 2199,
    originalPrice: 2998,
    saveText: 'Save ₹799',
    rating: 4.9,
    reviewCount: 31,
    image: '/images/bird-of-paradise.webp',
    includes: ['Bird of Paradise', 'Fiddle Leaf Fig Mini', 'Organic Care Mist'],
    potOptions: [{ id: 'bundle-std', name: 'Artisan Fluted Pots Included', priceDiff: 0, hex: '#6C7667' }],
    care: { petSafe: false, light: 'Bright Indirect Light', difficulty: 'Moderate' }
  }
];

export function renderComboPacks() {
  const section = document.getElementById('combos-section');
  if (!section) return;

  section.innerHTML = `
    <div class="container combo-section">
      <div class="cozy-section-head reveal">
        <h2>Starter <span class="accent-caramel">Packs &amp; Combos</span></h2>
        <p>Curated indoor plant bundles — ready to style, save more, and ship free across India.</p>
      </div>

      <div class="combo-grid">
        ${COMBO_PACKS.map((pack, i) => `
          <article class="combo-card reveal" style="--reveal-delay: ${i * 80}ms;">
            <div class="combo-media">
              <img src="${pack.image}" alt="${pack.name}" loading="lazy" />
              <span class="combo-save-pill">${pack.saveText}</span>
            </div>
            <div class="combo-body">
              <h3>${pack.name}</h3>
              <ul class="combo-includes">
                ${pack.includes.map((inc) => `<li>${inc}</li>`).join('')}
              </ul>
              <div class="combo-price-row">
                <div>
                  <span class="combo-price">${store.formatPrice(pack.price)}</span>
                  <span class="combo-mrp">${store.formatPrice(pack.originalPrice)}</span>
                </div>
                <button class="combo-add-btn" data-combo-id="${pack.id}">
                  Add Pack
                </button>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    </div>
  `;

  section.querySelectorAll('.combo-add-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-combo-id');
      const pack = COMBO_PACKS.find((p) => p.id === id);
      if (pack) {
        store.addToCart(pack, pack.potOptions[0], 1);
      }
    });
  });
}
