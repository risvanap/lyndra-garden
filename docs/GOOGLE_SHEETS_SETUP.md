# Google Sheets Auto-Order Save (Free, 2-Minute Setup)

Every confirmed order on **LyndraGarden** can automatically appear as a new row in your Google Sheet — no paid server needed.

## Step 1: Create a Google Sheet
1. Go to https://sheets.new and name it **`LyndraGarden Orders`**.
2. Add these column headers in **Row 1**:
   `Timestamp | Order ID | Name | Phone | Email | Address | City | State | PIN | Items | Total (INR) | Payment Method | Payment ID | Notes`

## Step 2: Add Apps Script
1. In the sheet menu, click **Extensions → Apps Script**.
2. Delete any existing code and paste this script:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    new Date(),
    data.orderId || '',
    data.fullName || '',
    data.phone || '',
    data.email || '',
    data.address || '',
    data.city || '',
    data.state || '',
    data.pin || '',
    data.itemsSummary || '',
    data.total || '',
    data.paymentMethod || '',
    data.paymentId || '',
    data.deliveryNotes || ''
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

## Step 3: Deploy as Web App
1. Click **Deploy → New deployment**.
2. Select type: **Web app**.
3. Set **Execute as**: `Me` and **Who has access**: `Anyone`.
4. Click **Deploy** and copy the **`Web app URL`**.

## Step 4: Connect to LyndraGarden
1. Open `src/config/integrations.js`.
2. Paste your URL into `ORDER_WEBHOOK_URL`.
3. Also paste your Razorpay Key ID (`rzp_test_...` or `rzp_live_...`) into `RAZORPAY_KEY_ID` when ready.
4. Run `npm run build` and `npx vercel --prod`.

Done! Every new order will automatically show up in your Google Sheet and can also be confirmed on WhatsApp.
