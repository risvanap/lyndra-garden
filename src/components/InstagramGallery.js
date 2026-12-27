const GALLERY_ITEMS = [
  { src: '/images/monstera-albo.webp', alt: 'Monstera Albo leaf closeup' },
  { src: '/images/pink-princess.webp', alt: 'Philodendron Pink Princess' },
  { src: '/images/calathea-orbifolia.webp', alt: 'Calathea Orbifolia' },
  { src: '/images/anthurium-clarinervium.webp', alt: 'Anthurium Clarinervium' },
  { src: '/images/ceramic-planters.webp', alt: 'Handcrafted ceramic planters' },
  { src: '/images/juniper-bonsai.webp', alt: 'Japanese Juniper Bonsai' }
];

export function renderInstagramGallery() {
  const section = document.getElementById('instagram-section');
  if (!section) return;

  section.innerHTML = `
    <div class="container ig-gallery-section">
      <div class="cozy-section-head reveal">
        <h2>Follow <span class="accent-caramel">@lyndra_garden</span></h2>
        <p>Daily green inspiration, fresh nursery drops, and cozy homes from our community.</p>
      </div>

      <div class="ig-gallery-grid">
        ${GALLERY_ITEMS.map((item, idx) => `
          <a
            href="https://www.instagram.com/lyndra_garden/"
            target="_blank"
            rel="noopener noreferrer"
            class="ig-tile reveal"
            style="--reveal-delay: ${idx * 50}ms;"
            aria-label="View @lyndra_garden on Instagram: ${item.alt}"
          >
            <img src="${item.src}" alt="${item.alt}" loading="lazy" />
            <div class="ig-tile-overlay">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </div>
          </a>
        `).join('')}
      </div>

      <div style="text-align: center; margin-top: 24px;">
        <a
          href="https://www.instagram.com/lyndra_garden/"
          target="_blank"
          rel="noopener noreferrer"
          class="cozy-outline-btn"
          style="display: inline-flex; align-items: center; gap: 8px;"
        >
          Follow on Instagram &rarr;
        </a>
      </div>
    </div>
  `;
}
