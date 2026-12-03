const path = require('path');
const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox']
  });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
    await page.goto('http://localhost:3000/login', { waitUntil: 'networkidle0' });
    await page.type('#username', 'clara');
    await page.type('#password', 'user123');
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle0' }),
      page.click('button[type="submit"]')
    ]);
    await page.goto('http://localhost:3000/bookings', { waitUntil: 'networkidle0' });
    await page.addStyleTag({ content: `
      body{margin:0;color:#173f3b;font-family:Arial,sans-serif;background:#f2faf7}nav{padding:14px 28px;color:#fff;background:#173f3b}nav a,nav span{color:#fff}nav ul{display:flex;gap:20px;align-items:center;margin:10px 0 0;padding:0;list-style:none}
      main{max-width:1180px;margin:34px auto;padding:30px;border-radius:20px;background:#fff;box-shadow:0 12px 30px rgba(23,63,59,.12)}h1{margin-top:0;font-size:34px}a{color:#126c62;font-weight:700}table{width:100%;margin-top:22px;border-collapse:collapse}th{padding:13px 10px;color:#fff;text-align:left;background:#173f3b}td{padding:13px 10px;border-bottom:1px solid #d8e9e5}.badge{display:inline-block;padding:6px 10px;border-radius:999px;font-size:12px;font-weight:700;background:#fff0c7}.form-select{padding:6px;border:1px solid #aacbc4;border-radius:7px}.btn{padding:7px 10px;border:0;border-radius:999px;color:#fff;background:#187d72}.text-secondary{color:#5d716e}
    ` });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: path.join(__dirname, '..', '..', '..', 'Evidence_Pending_Booking.png'),
      fullPage: true
    });
    console.log('Lesson 12 pending-booking evidence created.');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
