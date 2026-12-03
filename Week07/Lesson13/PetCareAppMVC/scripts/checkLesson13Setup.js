require('dotenv').config();
const fs = require('fs');
const path = require('path');

const checks = [
  ['APP_BASE_URL', /^https:\/\/.+/],
  ['STRIPE_SECRET_KEY', /^sk_test_/],
  ['STRIPE_WEBHOOK_SECRET', /^whsec_/]
];

let ready = true;
for (const [name, pattern] of checks) {
  const value = process.env[name] || '';
  const valid = pattern.test(value) && !value.includes('your_');
  console.log(`${name}: ${valid ? 'configured' : 'missing or invalid'}`);
  ready = ready && valid;
}

const gitignore = fs.readFileSync(path.join(__dirname, '..', '.gitignore'), 'utf8');
const envIgnored = gitignore.split(/\r?\n/).some(line => line.trim() === '.env');
console.log(`.env excluded from Git: ${envIgnored ? 'yes' : 'no'}`);
ready = ready && envIgnored;

if (!ready) {
  console.log('Lesson 13 external setup is not complete. Add only your own test credentials to local .env.');
  process.exitCode = 1;
} else {
  console.log('Lesson 13 local configuration is ready for Stripe test-mode verification.');
}
