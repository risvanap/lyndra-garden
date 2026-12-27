const POLICIES = {
  terms: {
    title: 'Terms and Conditions',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: 'Orders & Plant Variations',
        body: 'Every living plant is unique. Minor natural variations in leaf count, variegation, and height from reference photos are normal and celebrate real botanical character.'
      },
      {
        heading: 'Pricing & Payments',
        body: 'All prices are listed in Indian Rupees (INR). Orders may be placed via UPI/GPay, Cash on Delivery, Card/Netbanking, or directly via WhatsApp (+91 80863 80373).'
      },
      {
        heading: '30-Day Health Guarantee',
        body: 'If your plant arrives damaged or shows significant transit stress, share photos on WhatsApp within 48 hours of delivery for a free replacement or store credit.'
      }
    ]
  },
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'We only collect your name, phone number, email (optional), and delivery address solely to fulfill your indoor plant orders and provide care support.'
      },
      {
        heading: 'How We Use Your Data',
        body: 'Your details are never sold to third parties. Contact details are used strictly for order confirmation, courier tracking, and optional newsletter updates.'
      },
      {
        heading: 'Contact for Privacy Requests',
        body: 'To update or delete your details, email us anytime at risvanap28@gmail.com or message us on WhatsApp at +91 80863 80373.'
      }
    ]
  },
  shipping: {
    title: 'Shipping & Returns Policy',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: 'Delivery Timelines',
        body: 'Kerala: 1–2 business days. South India: 2–4 business days. Rest of India: 3–5 business days. Free insulated shipping on all orders above ₹999 (₹149 flat fee below ₹999).'
      },
      {
        heading: 'Protective Eco Packaging',
        body: 'Every plant is hydrated, root-wrapped with biodegradable protection, and cushioned inside breathable honeycomb cartons so foliage arrives fresh and upright.'
      },
      {
        heading: 'Returns & Replacements',
        body: 'Because plants are living goods, returns are not accepted for change of mind after dispatch. Transit damage is covered 100% — simply send an unboxing photo within 48 hours.'
      }
    ]
  }
};

let activePolicy = null;

export function openPolicyModal(policyKey) {
  if (!POLICIES[policyKey]) return;
  activePolicy = policyKey;
  renderPolicyModal();
}

export function renderPolicyModal() {
  let root = document.getElementById('policy-modal-container');
  if (!root) {
    root = document.createElement('div');
    root.id = 'policy-modal-container';
    document.body.appendChild(root);
  }

  if (!activePolicy) {
    root.className = 'modal-backdrop';
    root.innerHTML = '';
    return;
  }

  const policy = POLICIES[activePolicy];
  root.className = 'modal-backdrop open';
  root.innerHTML = `
    <div class="policy-modal-card" role="dialog" aria-modal="true" aria-label="${policy.title}">
      <button class="modal-close-btn" id="policy-modal-close" aria-label="Close Policy">&times;</button>
      <span class="blog-meta-pill" style="display:inline-block; margin-bottom:10px;">LyndraGarden Policy</span>
      <h2>${policy.title}</h2>
      <p class="policy-updated">${policy.updated}</p>

      <div class="policy-sections">
        ${policy.sections.map((s) => `
          <div class="policy-block">
            <h4>${s.heading}</h4>
            <p>${s.body}</p>
          </div>
        `).join('')}
      </div>

      <button class="cozy-pill-btn" style="margin-top:8px; padding:10px 26px;" id="policy-done-btn">Got It</button>
    </div>
  `;

  const close = () => {
    activePolicy = null;
    renderPolicyModal();
  };

  root.querySelector('#policy-modal-close')?.addEventListener('click', close);
  root.querySelector('#policy-done-btn')?.addEventListener('click', close);
  root.addEventListener('click', (e) => {
    if (e.target === root) close();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && activePolicy) {
    activePolicy = null;
    renderPolicyModal();
  }
});
