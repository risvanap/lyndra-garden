import { store } from '../state/store.js';

let activeReviewIdx = 0;

export function renderReviewsSection() {
  const section = document.getElementById('reviews-section');
  if (!section) return;

  const isMl = store.lang === 'ml';

  const reviews = [
    {
      name: 'Anna P.',
      image: '/images/monstera-albo.webp',
      quote: isMl
        ? 'എന്റെ എല്ലാ ഇൻഡോർ ചെടികൾക്കും ഞാൻ എപ്പോഴും Lyndra Garden ആണ് തിരഞ്ഞെടുക്കുന്നത്. അവരുടെ ശേഖരം വളരെ മികച്ചതാണ്, ഓരോ ചെടിയും ജീവസ്സുറ്റതും ആരോഗ്യമുള്ളതുമാണ്!'
        : 'LyndraGarden has been my go-to for all things plants! Their selection is fantastic, and the quality is always top-notch. My living room has never looked more vibrant and full of life.'
    },
    {
      name: 'Alexander C.',
      image: '/images/anthurium-clarinervium.webp',
      quote: isMl
        ? 'കരകൗശല സെറാമിക് പോട്ടുകളും മനോഹരമായ ചെടികളും ചേർന്നപ്പോൾ എന്റെ സ്വീകരണമുറി പൂർണ്ണമായും മാറി. പാക്കിംഗ് വളരെ സുരക്ഷിതമായിരുന്നു.'
        : 'The handcrafted ceramic planters paired with specimen-grade foliage make this boutique unmatched. Arrived safely with zero leaf creases.'
    },
    {
      name: 'Dr. Maya L.',
      image: '/images/juniper-bonsai.webp',
      quote: isMl
        ? 'പ്ലാന്റ് ഡോക്ടർ സേവനം വളരെ സഹായകരമാണ്. തുടക്കക്കാർക്ക് പോലും ചെടികൾ എളുപ്പത്തിൽ വളർത്താൻ ഇവിടെ നിന്നും നല്ല നിർദ്ദേശങ്ങൾ ലഭിക്കും.'
        : 'The Plant Doctor concierge guided me through acclimation effortlessly. Every corner of my home feels calmer and fresher now.'
    }
  ];

  const rev = reviews[activeReviewIdx % reviews.length];

  section.innerHTML = `
    <div class="container cozy-reviews-section">
      <div class="cozy-reviews-grid">
        <div class="cozy-review-photo reveal">
          <img src="${rev.image}" alt="${rev.name}'s plant sanctuary" loading="lazy" />
        </div>

        <div class="cozy-review-content reveal" style="--reveal-delay: 100ms;">
          <h2>
            ${isMl ? 'ഞങ്ങളുടെ' : 'What Our'}
            <span class="accent-caramel">${isMl ? 'സന്തുഷ്ടരായ' : 'Happy'}</span>
            <span class="sparkle-glyph" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/>
              </svg>
            </span>
            <br />
            ${isMl ? 'ഉപഭോക്താക്കൾ പറയുന്നത്' : 'Client Say'}
          </h2>

          <p class="cozy-review-quote">${rev.quote}</p>

          <div class="cozy-review-bar">
            <strong>${rev.name}</strong>
            <span class="cozy-review-stars">★★★★★</span>
          </div>

          <div class="cozy-review-nav">
            <button class="cozy-review-next" id="review-next-btn" aria-label="Next review">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  section.querySelector('#review-next-btn')?.addEventListener('click', () => {
    activeReviewIdx = (activeReviewIdx + 1) % reviews.length;
    renderReviewsSection();
  });
}
