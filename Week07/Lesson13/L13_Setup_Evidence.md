# Lesson 13 Setup Evidence

## Local app and database

- Application URL: `http://localhost:3000`
- Database: `petcare_l13`
- Test booking: Full Grooming for Mira, pending payment
- Real payments/card data used: No

## Stripe integration evidence

- Configuration check detected non-placeholder test-key and webhook-secret formats without displaying the values.
- Checkout session creation returned HTTP `303` with a Stripe-hosted location.
- This verifies local application → Stripe test API connectivity.

## Webhook implementation evidence

| Check | Evidence |
|---|---|
| Route | `routes/paymentWebhookRoutes.js`: `POST /payments/webhook` |
| Raw body | Webhook router is mounted before `express.json()` in `app.js` |
| Signature verification | `stripe.webhooks.constructEvent(...)` |
| Supported outcomes | Checkout completed, asynchronous success/failure and expiration |
| Ownership/reference | Stripe metadata contains booking ID and owner ID |
| Amount verification | Stripe `amount_total` is compared with `booked_price × 100` |
| Duplicate safety | Existing state is checked while rows are locked |
| Atomic update | Payment and booking updates commit in one transaction |

## Remaining external evidence

The successful Stripe Event Delivery screenshot cannot be produced until the student's own ngrok account is authenticated and its current public HTTPS URL is registered in the Stripe sandbox. This evidence must show the actual Stripe Dashboard delivery with secrets hidden; it must not be fabricated.
