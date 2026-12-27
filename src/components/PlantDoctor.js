import { store } from '../state/store.js';
import { PLANT_DOCTOR_FAQ } from '../data/plants.js';

let activeDiagnosis = null;
let chatMessages = [
  {
    sender: 'doctor',
    text: 'Welcome to Lyndra Garden Concierge. I am Dr. Julian, Head of Horticulture. How may I assist your botanical sanctuary today?'
  }
];

export function renderPlantDoctor() {
  let floaterWrap = document.getElementById('plant-doctor-floater-wrap');
  if (!floaterWrap) {
    floaterWrap = document.createElement('div');
    floaterWrap.id = 'plant-doctor-floater-wrap';
    document.body.appendChild(floaterWrap);
  }

  const isOpen = store.isPlantDoctorOpen;

  floaterWrap.innerHTML = `
    <!-- Floating Trigger -->
    <div class="plant-doctor-floater">
      <button class="doctor-trigger-btn" id="doctor-toggle-btn" aria-label="Open Plant Doctor Concierge">
        <span class="doctor-pulse-dot"></span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
        <span>Plant Doctor</span>
      </button>
    </div>

    <!-- Concierge Drawer / Window -->
    <div class="doctor-chat-modal ${isOpen ? 'open' : ''}" id="doctor-modal-window">
      <div class="doctor-chat-header">
        <div style="display: flex; align-items: center; gap: 10px;">
          <div style="width: 32px; height: 32px; border-radius: 50%; background: rgba(255,255,255,0.2); display: flex; align-items: center; justify-content: center; font-size: 1.1rem;">
            🌱
          </div>
          <div>
            <h4 style="font-size: 0.92rem; font-weight: 700; line-height: 1.2;">Plant Doctor Concierge</h4>
            <span style="font-size: 0.72rem; color: #D5E8DC;">Active • Master Horticulturalist</span>
          </div>
        </div>
        <button id="doctor-close-btn" style="color: #FFFFFF; font-size: 1.2rem;">&times;</button>
      </div>

      <div class="doctor-chat-body" id="doctor-messages-container">
        ${chatMessages.map(msg => `
          <div class="doctor-reply-box" style="border-left-color: ${msg.sender === 'doctor' ? 'var(--gold-500)' : 'var(--forest-600)'};">
            <p style="font-size: 0.85rem; line-height: 1.5; color: var(--text-primary);">
              ${msg.text}
            </p>
          </div>
        `).join('')}

        <!-- Quick Diagnosis Buttons -->
        <div style="margin-top: 10px;">
          <span style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: var(--text-muted); display: block; margin-bottom: 8px;">
            Common Plant Diagnostics
          </span>
          <div style="display: flex; flex-direction: column; gap: 6px;">
            ${PLANT_DOCTOR_FAQ.map((faq, idx) => `
              <button class="faq-quick-pill" data-faq-index="${idx}">
                ${faq.query}
              </button>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Quick Question Input -->
      <div style="padding: 12px 16px; border-top: 1px solid var(--border-subtle); display: flex; gap: 8px; background: var(--bg-card);">
        <input 
          type="text" 
          id="doctor-custom-input" 
          placeholder="Ask a care or leaf question..." 
          style="flex: 1; font-size: 0.84rem; padding: 8px 12px; background: var(--bg-secondary); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm);" 
        />
        <button id="doctor-send-btn" class="btn-primary" style="padding: 8px 14px; font-size: 0.8125rem;">
          Ask
        </button>
      </div>
    </div>
  `;

  // Attach handlers
  const toggleBtn = floaterWrap.querySelector('#doctor-toggle-btn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      store.togglePlantDoctor();
    });
  }

  const closeBtn = floaterWrap.querySelector('#doctor-close-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      store.togglePlantDoctor(false);
    });
  }

  // FAQ Quick Pills
  floaterWrap.querySelectorAll('.faq-quick-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const idx = parseInt(pill.getAttribute('data-faq-index'), 10);
      const faq = PLANT_DOCTOR_FAQ[idx];
      chatMessages.push({ sender: 'user', text: faq.query });
      chatMessages.push({
        sender: 'doctor',
        text: `🔎 <strong>Horticultural Diagnosis:</strong> ${faq.diagnosis}<br><br>💡 <strong>Prescription:</strong> ${faq.prescription}`
      });
      renderPlantDoctor();
      scrollChatToBottom();
    });
  });

  // Custom Input
  const sendBtn = floaterWrap.querySelector('#doctor-send-btn');
  const input = floaterWrap.querySelector('#doctor-custom-input');
  if (sendBtn && input) {
    const handleSend = () => {
      const val = input.value.trim();
      if (!val) return;
      chatMessages.push({ sender: 'user', text: val });
      chatMessages.push({
        sender: 'doctor',
        text: `🌿 Thank you for reaching out regarding "${val}". For optimal vigor, ensure bright indirect light, allow the substrate to dry partially between waterings, and treat with our Botanical Elixir spray. If you notice persistent wilting, inspect the root zone for aeration!`
      });
      renderPlantDoctor();
      scrollChatToBottom();
    };

    sendBtn.addEventListener('click', handleSend);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleSend();
    });
  }
}

function scrollChatToBottom() {
  const body = document.getElementById('doctor-messages-container');
  if (body) {
    body.scrollTop = body.scrollHeight;
  }
}

store.subscribe('modal:plant-doctor', () => {
  renderPlantDoctor();
});
