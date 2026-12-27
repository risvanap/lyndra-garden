import { store } from '../state/store.js';

export function renderWhyHouseplants() {
  const section = document.getElementById('why-section');
  if (!section) return;

  const isMl = store.lang === 'ml';

  const leftBenefits = isMl
    ? [
        'വായുവിന്റെ ഗുണമേന്മ സ്വാഭാവികമായി വർദ്ധിപ്പിക്കുന്നു',
        'വീടിന് ഊഷ്മളതയും പ്രകൃതിഭംഗിയും നൽകുന്നു',
        'ഏകാഗ്രതയും ജോലിയിലെ ഉൽപാദനക്ഷമതയും കൂട്ടുന്നു'
      ]
    : [
        'Improves indoor air quality and reduces toxins',
        'Adds natural warmth, texture, and cozy style',
        'Boosts focus, creativity, and daily productivity'
      ];

  const rightBenefits = isMl
    ? [
        'സമ്മർദ്ദം കുറയ്ക്കാനും മനസ്സിനെ ശാന്തമാക്കാനും സഹായിക്കുന്നു',
        'നല്ല ഉറക്കവും ശാന്തമായ അന്തരീക്ഷവും ഒരുക്കുന്നു',
        'വീടിന്റെ ഈർപ്പം സന്തുലിതമായി നിലനിർത്തുന്നു'
      ]
    : [
        'Reduces stress by soothing the nervous system',
        'Promotes restful sleep and peaceful evenings',
        'Naturally balances indoor humidity levels'
      ];

  section.innerHTML = `
    <div class="why-band">
      <div class="container">
        <div class="why-band-head reveal">
          <h2>${isMl ? 'എന്തുകൊണ്ടാണ് ഇൻഡോർ ചെടികൾ വേണ്ടത്' : 'Why You Need Houseplants'}</h2>
          <p>${isMl ? 'മനോഹരമായ ഇൻഡോർ ചെടികളിലൂടെ നിങ്ങളുടെ മുറി സമാധാനത്തിന്റെ ഒരു ഇടമാക്കി മാറ്റൂ.' : 'Transform your room into a sanctuary of peace and coziness with our beautiful houseplants.'}</p>
        </div>

        <div class="why-showcase-card reveal" style="--reveal-delay: 100ms;">
          <blockquote class="why-quote">
            ${isMl
              ? '“ജീവനുള്ള ചെടികൾ ഉണ്ടായിരിക്കുമ്പോഴാണ് ഒരു വീട് യഥാർത്ഥത്തിൽ ഒരു ഭവനമാകുന്നത്.”'
              : '“Having living things in a house is what makes it a home.”'}
          </blockquote>

          <div class="why-diagram-grid">
            <div class="why-benefit-col">
              ${leftBenefits.map((text, i) => `
                <div class="why-benefit-pill">
                  <span class="why-dot">${i + 1}</span>
                  <span>${text}</span>
                </div>
              `).join('')}
            </div>

            <div class="why-center-image">
              <img src="/images/hero-sanctuary.webp" alt="Houseplants living room sanctuary" loading="lazy" />
            </div>

            <div class="why-benefit-col">
              ${rightBenefits.map((text, i) => `
                <div class="why-benefit-pill">
                  <span class="why-dot">${i + 4}</span>
                  <span>${text}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
