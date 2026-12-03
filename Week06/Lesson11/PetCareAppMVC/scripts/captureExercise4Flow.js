const path = require('path');
const puppeteer = require('puppeteer-core');

const steps = [
  ['1', 'START: PAYMENT FORM', 'views/bookings.ejs', 'POST /payments/mock/:bookingId with testStatus=APPROVED.'],
  ['2', 'ROUTE + LOGIN GUARD', 'routes/paymentRoutes.js → middleware/auth.js', 'isLoggedIn confirms a user session before the controller runs.'],
  ['3', 'CONTROLLER', 'controllers/paymentController.js', 'Validates booking ID and outcome; loads by owner; checks pending; uses saved booked_price.'],
  ['4', 'MOCK PROVIDER', 'services/mockPaymentProvider.js', 'Returns APPROVED and a generated mock payment reference. No real money moves.'],
  ['5', 'MODEL + DATABASE', 'models/serviceBookingModel.js', 'Transaction locks and rechecks the row, saves payment APPROVED and booking CONFIRMED, then commits.'],
  ['6', 'RESULT VIEW', 'views/paymentResult.ejs → /bookings', 'Shows the saved outcome; booking history displays CONFIRMED and APPROVED.']
];

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox']
  });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1500, height: 1000, deviceScaleFactor: 1 });
    const cards = steps.map(([number, title, file, note], index) => `
      <div class="step">
        <span class="number">${number}</span>
        <div><h2>${title}</h2><code>${file}</code><p>${note}</p></div>
      </div>${index < steps.length - 1 ? '<div class="arrow">↓</div>' : ''}
    `).join('');
    await page.setContent(`<!doctype html><html><head><style>
      *{box-sizing:border-box} body{margin:0;padding:34px;font-family:Arial,sans-serif;color:#173f3b;background:linear-gradient(135deg,#eefaf6,#dcefe9)}
      header{text-align:center;margin-bottom:22px} h1{margin:0;font-size:34px} header p{margin:8px 0;color:#55706c}
      main{display:grid;grid-template-columns:1fr;max-width:1160px;margin:auto}.step{display:grid;grid-template-columns:58px 1fr;gap:18px;align-items:start;padding:18px 22px;border:1px solid #bcded6;border-left:7px solid #187d72;border-radius:16px;background:#fff;box-shadow:0 8px 20px rgba(23,63,59,.08)}
      .number{display:grid;width:48px;height:48px;place-items:center;border-radius:50%;color:#fff;font-size:22px;font-weight:800;background:#187d72}.step h2{margin:0 0 5px;font-size:20px}.step code{color:#9a4f13;font-size:14px}.step p{margin:7px 0 0;font-size:16px;line-height:1.35}.arrow{text-align:center;color:#187d72;font-size:30px;font-weight:900;line-height:32px}
      footer{margin-top:18px;text-align:center;color:#55706c;font-weight:700}
    </style></head><body><header><h1>Exercise 4 — Trace One APPROVED Payment</h1><p>PetCareApp mock-payment flow</p></header><main>${cards}</main><footer>APPROVED payment → CONFIRMED booking • Local simulation only</footer></body></html>`);
    await page.screenshot({
      path: path.join(__dirname, '..', '..', '..', 'Exercise4-approved-payment-flow-reference.png'),
      fullPage: true
    });
    console.log('Exercise 4 reference flow created.');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
