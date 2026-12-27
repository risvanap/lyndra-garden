import { store } from '../state/store.js';

export function renderMoodCards() {
  const section = document.getElementById('mood-section');
  if (!section) return;

  const isMl = store.lang === 'ml';

  section.innerHTML = `
    <div class="container mood-cards-section">
      <div class="mood-cards-grid">
        <!-- Calm & Relax -->
        <div class="mood-card reveal">
          <div class="mood-card-copy">
            <span>${isMl ? 'ചെടികൾ' : 'Plants to'}</span>
            <h3>${isMl ? 'ശാന്തതയ്ക്കും വിശ്രമത്തിനും' : 'Calm and Relax'}</h3>
            <button class="mood-shop-btn" data-mood-cat="low-light">
              ${isMl ? 'ഇപ്പോൾ വാങ്ങൂ' : 'Shop now'}
            </button>
          </div>
          <div class="mood-card-img">
            <img src="/images/sansevieria-moonshine.webp" alt="Calming indoor plant" />
          </div>
        </div>

        <!-- Energize & Enthuse -->
        <div class="mood-card reveal" style="--reveal-delay: 100ms;">
          <div class="mood-card-copy">
            <span>${isMl ? 'ചെടികൾ' : 'Plants to'}</span>
            <h3>${isMl ? 'ഉന്മേഷത്തിനും ഊർജ്ജത്തിനും' : 'Energize and Enthuse'}</h3>
            <button class="mood-shop-btn" data-mood-cat="rare">
              ${isMl ? 'ഇപ്പോൾ വാങ്ങൂ' : 'Shop now'}
            </button>
          </div>
          <div class="mood-card-img">
            <img src="/images/bird-of-paradise.webp" alt="Energizing indoor plant" />
          </div>
        </div>
      </div>
    </div>
  `;

  section.querySelectorAll('.mood-shop-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.setCategory(btn.getAttribute('data-mood-cat'));
      document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}
