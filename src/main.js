import './styles/main.css';
import { observeReveals } from './utils/reveal.js';
import { initAnalytics } from './utils/analytics.js';
import { renderHeader } from './components/Header.js';
import { renderHero } from './components/Hero.js';
import { renderMoodCards } from './components/MoodCards.js';
import { renderProductCatalog } from './components/ProductCatalog.js';
import { renderComboPacks } from './components/ComboPacks.js';
import { renderWhyHouseplants } from './components/WhyHouseplants.js';
import { renderCareGuides } from './components/CareGuides.js';
import { renderReviewsSection } from './components/ReviewsSection.js';
import { renderInstagramGallery } from './components/InstagramGallery.js';
import { renderFooter } from './components/Footer.js';
import { renderPolicyModal } from './components/PolicyModal.js';
import { renderQuizModal } from './components/PlantQuiz.js';
import { renderProductModal } from './components/ProductModal.js';
import { renderCartDrawer } from './components/CartDrawer.js';
import { renderWishlistDrawer } from './components/WishlistDrawer.js';
import { renderCheckoutModal } from './components/CheckoutModal.js';
import { renderPlantDoctor } from './components/PlantDoctor.js';
import { renderWhatsAppButton } from './components/WhatsAppButton.js';

function renderAllSections() {
  renderHeader();
  renderHero();
  renderMoodCards();
  renderProductCatalog();
  renderComboPacks();
  renderWhyHouseplants();
  renderCareGuides();
  renderReviewsSection();
  renderInstagramGallery();
  renderFooter();
  renderPolicyModal();

  renderProductModal();
  renderCartDrawer();
  renderWishlistDrawer();
  renderCheckoutModal();
  renderPlantDoctor();
  renderQuizModal();
  renderWhatsAppButton();
  initAnalytics();

  observeReveals();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderAllSections);
} else {
  renderAllSections();
}
