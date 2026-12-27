import { INTEGRATIONS } from '../config/integrations.js';

let initialized = false;

export function initAnalytics() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  // Google Analytics 4
  if (INTEGRATIONS.GA_MEASUREMENT_ID) {
    const id = INTEGRATIONS.GA_MEASUREMENT_ID;
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', id);
  }

  // Meta (Instagram / Facebook) Pixel
  if (INTEGRATIONS.META_PIXEL_ID) {
    const pid = INTEGRATIONS.META_PIXEL_ID;
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', pid);
    window.fbq('track', 'PageView');
  }
}

export function trackAddToCart(product, value) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'add_to_cart', {
      currency: 'INR',
      value,
      items: [{ item_id: product.id, item_name: product.name, price: value }]
    });
  }
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'AddToCart', {
      content_ids: [product.id],
      content_name: product.name,
      content_type: 'product',
      value,
      currency: 'INR'
    });
  }
}

export function trackInitiateCheckout(total, itemCount) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'begin_checkout', { currency: 'INR', value: total });
  }
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'InitiateCheckout', { value: total, currency: 'INR', num_items: itemCount });
  }
}

export function trackPurchase(orderId, total, itemCount) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'purchase', {
      transaction_id: orderId,
      value: total,
      currency: 'INR'
    });
  }
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Purchase', {
      value: total,
      currency: 'INR',
      num_items: itemCount
    });
  }
}
