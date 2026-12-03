# C372 Lesson 13 Worksheet Answers and Status

## Section A – Setting up ngrok

### Exercise 1 – ngrok checklist

#### Sections 1–3: account, installation and authtoken

- [ ] Account created and verified — requires the student's personal ngrok account.
- [ ] ngrok installed from Microsoft Store — global command is not currently installed.
- [x] ngrok help displays successfully — verified using the supplied npm package's `ngrok.exe` version 3.39.13.
- [ ] Own authtoken saved in ngrok configuration — must be completed locally using the student's private token.

Safe helper command after `npm install`:

```powershell
.\scripts\configureNgrok.ps1
```

The script prompts locally and does not save the token in the project or Git.

#### Sections 4–5: public URL and APP_BASE_URL

- [x] App opens locally on port 3000.
- [ ] ngrok forwards to port 3000 — blocked until the personal authtoken is configured.
- [ ] Public HTTPS URL opens on a second device.
- [ ] `APP_BASE_URL` updated to the student's current ngrok HTTPS URL.
- [ ] App restarted and public URL retested.

After configuration, start ngrok in a second terminal:

```powershell
.\scripts\startNgrok.ps1
```

Copy the Forwarding HTTPS URL into local `.env`, restart the app and test it from a phone. Do not paste the authtoken into the worksheet or GitHub.

## Section B – Setting up Stripe

### Exercise 2 – Stripe checklist: test environment

#### Sections 1–2: sandbox and test API key

- [ ] Signed in to the existing sandbox — must be confirmed in the student's Stripe Dashboard.
- [ ] Using the test environment only — must be visually confirmed in Stripe.
- [x] A non-placeholder `sk_test_` key is present in the supplied local `.env`; the app successfully created a Stripe Checkout redirect.
- [x] `.env` is excluded from source control.

The local test produced HTTP 303 with a Stripe Checkout location, confirming the application can communicate with Stripe's test API. The secret value was not displayed or uploaded.

#### Section 3: webhook destination and signing secret

- [ ] Destination confirmed to use the same sandbox as the test API key.
- [ ] Only Checkout events selected in Stripe.
- [ ] Endpoint updated to the current student ngrok URL plus `/payments/webhook`.
- [x] A non-placeholder `whsec_` value is present only in the supplied local `.env`.
- [ ] App restarted after confirming the current endpoint and signing secret.

The webhook route is implemented as:

```text
POST /payments/webhook
```

It uses `express.raw({ type: 'application/json' })` before the general JSON parser, verifies the `stripe-signature`, checks booking metadata and amount, and saves payment/booking status changes in a database transaction.

### Exercise 3 – Setup completion checklist

- [ ] Test payment completed using Stripe test-card details.
- [ ] Stripe event shows Delivered with a successful 2xx response.
- [ ] Correct payment or booking status updated in PetCareApp.
- [ ] Ready to show the lecturer results with secrets hidden.

These items require the student's ngrok authtoken, current public URL and Stripe Dashboard access. They must not be marked complete until a real sandbox delivery is visible.

### Exercise 4 – Stripe Event Delivery

After completing the remaining account steps:

1. Keep PetCareApp and ngrok running.
2. In Stripe, ensure the destination endpoint is `https://<current-ngrok-domain>/payments/webhook`.
3. Start Checkout from the pending booking.
4. Use Stripe's test card `4242 4242 4242 4242`, a future expiry date and any three-digit CVC.
5. Open Workbench → Webhooks → destination → Event deliveries.
6. Open the relevant `checkout.session.completed` event.
7. Confirm the response is a successful 2xx result.
8. Confirm PetCareApp shows payment `APPROVED` and booking `CONFIRMED`.
9. Hide all secrets and capture the successful delivery for the worksheet.

## Local verification already completed

- Separate `petcare_l13` database created.
- PetCareApp launches locally on port 3000.
- A pending test booking was created safely.
- Stripe Checkout request reached Stripe and returned a 303 redirect.
- `.env` is ignored and is not included in weekly GitHub files.
- Webhook raw-body middleware is registered before `express.json()`.
- Payment amount is rebuilt from `booked_price` on the server.
- Webhook updates are protected by row locks, status checks and a transaction.
