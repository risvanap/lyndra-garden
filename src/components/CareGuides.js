import { CARE_GUIDES } from '../data/plants.js';
import { store } from '../state/store.js';

const BLOG_IMAGES = [
  '/images/plant-care-set.webp',
  '/images/ceramic-planters.webp',
  '/images/white-orchid.webp'
];

const BLOG_CONTENT = [
  {
    paragraphs: [
      'Rare variegated indoor plants rely on a careful balance of bright, filtered sunlight to keep their white and cream foliage crisp. Without enough light, plants naturally revert toward solid green leaves to maximize photosynthesis.',
      'Place your variegated Monstera or Philodendron 2–4 feet from an east- or south-facing window with a sheer curtain. Rotate the pot a quarter-turn every week so growth stays upright and balanced.'
    ],
    tips: [
      'Keep indoor humidity between 55% and 70% to prevent crispy white edges.',
      'Use chunky aroid soil (bark, perlite, and coco peat) for airy root drainage.',
      'Feed gently with a diluted organic liquid fertilizer every 3–4 weeks in warm months.'
    ]
  },
  {
    paragraphs: [
      'Healthy roots are the secret behind every thriving houseplant. Choosing the right vessel — terracotta for faster evaporation or glazed stoneware for moisture-loving tropicals — directly shapes how often you need to water.',
      'Always check that your planter includes a proper drainage hole and saucer. Repot only when roots begin circling the bottom or poking through drainage slots, moving up just 1–2 inches in pot diameter.'
    ],
    tips: [
      'Test the top 2 inches of soil with your finger before reaching for the watering can.',
      'Use room-temperature filtered or rested tap water to avoid leaf-tip browning.',
      'Refresh the top layer of potting mix every spring to replenish nutrients.'
    ]
  },
  {
    paragraphs: [
      'Most common indoor pests — including spider mites, mealybugs, and fungus gnats — thrive in dry, stagnant air or overly damp topsoil. A simple weekly leaf inspection catches early signs long before they spread.',
      'Wipe broad leaves gently with a soft damp cloth every two weeks. Clean foliage not only keeps your plants glowing, it also improves light absorption and deters sap-sucking insects.'
    ],
    tips: [
      'Quarantine newly arrived plants for 7–10 days before placing them near your collection.',
      'Allow the topsoil to dry slightly between waterings to prevent fungus gnats.',
      'Mist lightly with a diluted cold-pressed neem oil solution at dusk if pests appear.'
    ]
  }
];

let activeGuideIndex = null;

function renderBlogModal() {
  let modalRoot = document.getElementById('blog-modal-container');
  if (!modalRoot) {
    modalRoot = document.createElement('div');
    modalRoot.id = 'blog-modal-container';
    document.body.appendChild(modalRoot);
  }

  if (activeGuideIndex === null) {
    modalRoot.className = 'modal-backdrop';
    modalRoot.innerHTML = '';
    return;
  }

  const guide = CARE_GUIDES[activeGuideIndex];
  const img = BLOG_IMAGES[activeGuideIndex % BLOG_IMAGES.length];
  const body = BLOG_CONTENT[activeGuideIndex % BLOG_CONTENT.length];

  modalRoot.className = 'modal-backdrop open';
  modalRoot.innerHTML = `
    <article class="blog-modal-card" role="dialog" aria-modal="true" aria-label="${guide.title}">
      <button class="modal-close-btn" id="blog-modal-close" aria-label="Close Article">&times;</button>

      <div class="blog-modal-hero">
        <img src="${img}" alt="${guide.title}" />
      </div>

      <div class="blog-modal-body">
        <div class="blog-modal-meta">
          <span class="blog-meta-pill">${guide.category}</span>
          <span>${guide.readTime}</span>
        </div>

        <h2>${guide.title}</h2>
        <p class="blog-modal-lead">${guide.excerpt}</p>

        ${body.paragraphs.map((p) => `<p class="blog-modal-para">${p}</p>`).join('')}

        <div class="blog-modal-tips">
          <h4>Quick Care Takeaways</h4>
          <ul>
            ${body.tips.map((t) => `<li>${t}</li>`).join('')}
          </ul>
        </div>

        <div class="blog-modal-footer">
          <button class="cozy-pill-btn" style="margin-top:0; padding:11px 24px;" id="blog-shop-btn">
            Explore Matching Plants
          </button>
          <button class="cozy-outline-btn" id="blog-done-btn">Close Article</button>
        </div>
      </div>
    </article>
  `;

  const closeModal = () => {
    activeGuideIndex = null;
    renderBlogModal();
  };

  modalRoot.querySelector('#blog-modal-close')?.addEventListener('click', closeModal);
  modalRoot.querySelector('#blog-done-btn')?.addEventListener('click', closeModal);
  modalRoot.querySelector('#blog-shop-btn')?.addEventListener('click', () => {
    closeModal();
    document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
  });
  modalRoot.addEventListener('click', (e) => {
    if (e.target === modalRoot) closeModal();
  });
}

export function renderCareGuides() {
  const section = document.getElementById('guides-section');
  if (!section) return;

  section.innerHTML = `
    <div class="container cozy-blog-section">
      <div class="cozy-section-head reveal">
        <h2>From Our <span class="accent-caramel">Blog</span></h2>
        <p>Transform your cozy space into a green sanctuary.</p>
      </div>

      <div class="cozy-blog-grid">
        ${CARE_GUIDES.map((guide, i) => `
          <article class="cozy-blog-card reveal" style="--reveal-delay: ${i * 90}ms;">
            <div class="cozy-blog-img">
              <img src="${BLOG_IMAGES[i % BLOG_IMAGES.length]}" alt="${guide.title}" loading="lazy" />
            </div>
            <div class="cozy-blog-body">
              <h3>${guide.title}</h3>
              <p>${guide.excerpt}</p>
              <button class="cozy-blog-btn" data-guide-index="${i}">
                Read Blog
              </button>
            </div>
          </article>
        `).join('')}
      </div>
    </div>
  `;

  section.querySelectorAll('.cozy-blog-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeGuideIndex = Number(btn.getAttribute('data-guide-index'));
      renderBlogModal();
    });
  });

  renderBlogModal();
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && activeGuideIndex !== null) {
    activeGuideIndex = null;
    renderBlogModal();
  }
});
