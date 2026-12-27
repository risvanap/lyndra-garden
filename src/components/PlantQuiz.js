import { store } from '../state/store.js';
import { QUIZ_QUESTIONS, PRODUCTS } from '../data/plants.js';

let currentQuestionIndex = 0;
let userAnswers = {};

export function renderQuizBanner() {
  const section = document.getElementById('quiz-section');
  if (!section) return;

  section.innerHTML = `
    <div class="container">
      <div class="quiz-teaser-banner">
        <div class="quiz-teaser-content">
          <div class="quiz-badge">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            Interactive Plant Matcher
          </div>
          <h3>Not sure which plant will thrive in your space?</h3>
          <p>Answer 3 simple questions about your natural lighting, watering rhythm, and lifestyle to unlock your personalized botanical recommendation.</p>
        </div>

        <button class="btn-primary" id="open-quiz-trigger-btn">
          <span>Start Plant Matcher</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>
    </div>
  `;

  const btn = section.querySelector('#open-quiz-trigger-btn');
  if (btn) {
    btn.addEventListener('click', () => {
      currentQuestionIndex = 0;
      userAnswers = {};
      store.toggleQuiz(true);
    });
  }
}

export function renderQuizModal() {
  const container = document.getElementById('plant-doctor-container');
  // We will mount quiz modal in product-modal-container or dynamic wrapper
  let modalWrapper = document.getElementById('quiz-modal-wrapper');
  if (!modalWrapper) {
    modalWrapper = document.createElement('div');
    modalWrapper.id = 'quiz-modal-wrapper';
    document.body.appendChild(modalWrapper);
  }

  const isOpen = store.isQuizModalOpen;
  modalWrapper.className = `quiz-modal-backdrop ${isOpen ? 'open' : ''}`;

  if (!isOpen) {
    modalWrapper.innerHTML = '';
    return;
  }

  const isCompleted = currentQuestionIndex >= QUIZ_QUESTIONS.length;
  let matchProduct = null;
  if (isCompleted) {
    matchProduct = determineQuizMatch(userAnswers);
  }

  modalWrapper.innerHTML = `
    <div class="quiz-card">
      <button class="modal-close-btn" id="quiz-close-btn" aria-label="Close Quiz">&times;</button>

      ${!isCompleted ? `
        <!-- Progress -->
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <span style="font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: var(--gold-500);">
            Botanical Diagnosis Step ${currentQuestionIndex + 1} of ${QUIZ_QUESTIONS.length}
          </span>
          <span style="font-size: 0.8rem; color: var(--text-muted);">
            ${Math.round(((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100)}%
          </span>
        </div>

        <div class="quiz-progress-bar-wrap">
          <div class="quiz-progress-fill" style="width: ${((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100}%"></div>
        </div>

        <h3 style="font-family: var(--font-serif); font-size: 1.5rem; margin-bottom: 6px;">
          ${QUIZ_QUESTIONS[currentQuestionIndex].question}
        </h3>
        <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 20px;">
          Choose the condition that best matches your living sanctuary:
        </p>

        <div class="quiz-options-list">
          ${QUIZ_QUESTIONS[currentQuestionIndex].options.map(opt => `
            <button class="quiz-option-btn" data-val="${opt.value}">
              <div>
                <strong style="display: block; font-size: 0.95rem; color: var(--text-primary); margin-bottom: 2px;">
                  ${opt.label}
                </strong>
                <span style="font-size: 0.8rem; color: var(--text-muted);">${opt.note}</span>
              </div>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--sage-400);">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          `).join('')}
        </div>
      ` : `
        <!-- Result Presentation -->
        <div style="text-align: center; padding: 10px 0;">
          <div style="display: inline-flex; align-items: center; gap: 6px; background: rgba(216, 183, 117, 0.2); color: var(--gold-500); padding: 4px 14px; border-radius: var(--radius-full); font-size: 0.78rem; font-weight: 700; text-transform: uppercase; margin-bottom: 12px;">
            ✨ Perfect Sanctuary Match Found
          </div>
          <h2 style="font-family: var(--font-serif); font-size: 1.8rem; margin-bottom: 10px;">
            We Recommend: ${matchProduct.name}
          </h2>
          <p style="font-size: 0.9rem; color: var(--text-secondary); max-width: 480px; margin: 0 auto 20px;">
            Based on your lighting (${userAnswers.light}), care habit (${userAnswers.care}), and living preference, this botanical species is engineered to flourish in your home.
          </p>

          <div style="display: flex; gap: 20px; align-items: center; background: var(--bg-secondary); padding: 16px; border-radius: var(--radius-md); text-align: left; margin-bottom: 24px;">
            <img src="${matchProduct.image}" alt="${matchProduct.name}" style="width: 100px; height: 100px; border-radius: var(--radius-md); object-fit: cover;" />
            <div style="flex: 1;">
              <span style="font-size: 0.75rem; font-weight: 700; color: var(--sage-500); text-transform: uppercase;">${matchProduct.categoryLabel}</span>
              <h4 style="font-size: 1.1rem; font-weight: 700; margin: 2px 0;">${matchProduct.name}</h4>
              <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 6px;">${matchProduct.dimensions.height} • ${matchProduct.care.light}</p>
              <span style="font-size: 1.2rem; font-weight: 800; color: var(--forest-800);">${store.formatPrice(matchProduct.price)}</span>
            </div>
          </div>

          <div style="display: flex; gap: 12px; justify-content: center;">
            <button class="btn-primary" id="quiz-add-match-btn" style="flex: 1;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              <span>Add Match to Bag (${store.formatPrice(matchProduct.price)})</span>
            </button>
            <button class="btn-secondary" id="quiz-view-details-btn" style="color: var(--text-primary); border-color: var(--border-strong);">
              <span>View Profile</span>
            </button>
          </div>
        </div>
      `}
    </div>
  `;

  // Attach handlers
  const closeBtn = modalWrapper.querySelector('#quiz-close-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      store.toggleQuiz(false);
    });
  }

  modalWrapper.addEventListener('click', (e) => {
    if (e.target === modalWrapper) {
      store.toggleQuiz(false);
    }
  });

  const optionBtns = modalWrapper.querySelectorAll('.quiz-option-btn');
  optionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const qKey = QUIZ_QUESTIONS[currentQuestionIndex].id;
      userAnswers[qKey] = btn.getAttribute('data-val');
      currentQuestionIndex++;
      renderQuizModal();
    });
  });

  if (isCompleted && matchProduct) {
    const addBtn = modalWrapper.querySelector('#quiz-add-match-btn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        store.addToCart(matchProduct);
        store.toggleQuiz(false);
        store.toggleCart(true);
      });
    }

    const viewBtn = modalWrapper.querySelector('#quiz-view-details-btn');
    if (viewBtn) {
      viewBtn.addEventListener('click', () => {
        store.toggleQuiz(false);
        store.openProductModal(matchProduct);
      });
    }
  }
}

function determineQuizMatch(answers) {
  if (answers.priority === 'pets') {
    return PRODUCTS.find(p => p.id === 'calathea-orbifolia') || PRODUCTS[0];
  }
  if (answers.light === 'low' || answers.care === 'easy') {
    return PRODUCTS.find(p => p.id === 'sansevieria-moonshine') || PRODUCTS[0];
  }
  if (answers.priority === 'statement') {
    return PRODUCTS.find(p => p.id === 'fiddle-leaf-fig') || PRODUCTS.find(p => p.id === 'monstera-albo');
  }
  if (answers.care === 'expert') {
    return PRODUCTS.find(p => p.id === 'juniper-bonsai') || PRODUCTS.find(p => p.id === 'monstera-albo');
  }
  return PRODUCTS.find(p => p.id === 'pink-princess') || PRODUCTS[0];
}

store.subscribe('modal:quiz', () => {
  renderQuizModal();
});
