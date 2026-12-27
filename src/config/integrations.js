/**
 * LyndraGarden Live Integrations Config
 * Fill in your keys below and redeploy with `npx vercel --prod`.
 */
export const INTEGRATIONS = {
  // Razorpay Key ID (Dashboard -> Settings -> API Keys)
  // Example: 'rzp_live_XXXXXXXXXXXXXX' or 'rzp_test_XXXXXXXXXXXXXX'
  RAZORPAY_KEY_ID: '',

  // Google Apps Script Web App URL (auto-saves every confirmed order to Google Sheets)
  // See docs/GOOGLE_SHEETS_SETUP.md for 2-minute setup instructions.
  ORDER_WEBHOOK_URL: '',

  // Google Analytics 4 Measurement ID (e.g. 'G-XXXXXXXXXX')
  GA_MEASUREMENT_ID: '',

  // Meta (Facebook/Instagram) Pixel ID (e.g. '123456789012345')
  META_PIXEL_ID: '',

  // Brand details shown inside Razorpay popup
  BRAND_NAME: 'LyndraGarden',
  BRAND_THEME_COLOR: '#C88E56'
};
