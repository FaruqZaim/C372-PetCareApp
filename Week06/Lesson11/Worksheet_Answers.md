# C372 Lesson 11 Worksheet Answers

## Section A – Payments Processing

### Exercise 1 – Payment Processing

Select:

- It includes collecting and securely sending payment details.
- It includes the bank's decision to approve or decline the payment.
- It includes clearing transaction records and settling funds.

Do not select the other two statements. Seeing “Approved” is only an authorisation result; clearing and settlement still happen later. The merchant also depends on external parties such as the acquirer, card network and issuer.

### Exercise 2 – Hotel payment scenario

Select:

- The issuer's approval reserves funds at check-in.
- The capture request asks to finalise the approved payment.
- The hotel should verify status via a provider notification or status query.

Do not select the other two statements. Approval does not mean the funds are already settled, and a closed browser does not prove that capture failed.

### Exercise 3 – Bookings and simulated payments

Three bookings were created for Mira:

| Booking | Service | Payment result | Booking result |
|---|---|---|---|
| 3 | Nail Trimming | APPROVED | CONFIRMED |
| 2 | Full Grooming | PENDING | AWAITING_PAYMENT |
| 1 | Basic Bath | DECLINED | PAYMENT_FAILED |

Paste `Exercise3-booking-history.png` into the Exercise 3 answer box.

## Section B – Tracing Payments

### Exercise 4 – Trace one APPROVED payment

Use this order for the six Padlet boxes:

1. **START: PAYMENT FORM – `views/bookings.ejs`**  
   The form sends `POST /payments/mock/:bookingId`. The booking ID is placed in the URL and the selected simulated outcome is sent as `testStatus=APPROVED`.

2. **ROUTE – `routes/paymentRoutes.js` and `middleware/auth.js`**  
   The route calls `isLoggedIn` before `createMockPayment`. This ensures only a user with a valid session can attempt a payment.

3. **CONTROLLER – `controllers/paymentController.js`**  
   The controller validates the booking ID and test outcome. It gets `ownerId` from the session, loads the booking by both booking ID and owner, checks that the state is `pending`, and uses the saved `booked_price`.

4. **MOCK PROVIDER – `services/mockPaymentProvider.js`**  
   The provider returns `APPROVED` and generates a mock payment reference such as `mock_<timestamp>`. No real money moves.

5. **MODEL – `models/serviceBookingModel.js`**  
   `recordPaymentResult` starts a transaction, locks the booking using `SELECT ... FOR UPDATE`, and checks the status again. It saves payment status `APPROVED`, changes the booking status to `CONFIRMED`, and commits both updates together.

6. **VIEW – `views/paymentResult.ejs` and booking history**  
   The result page displays the saved payment reference and statuses. The booking-history row then shows `CONFIRMED` and `APPROVED`, matching the saved database values.

Use `Exercise4-approved-payment-flow-reference.png` as the layout reference. The worksheet specifically asks for a screenshot of your team's copied Padlet, so recreate this order and these notes in Padlet before pasting its screenshot.

### Exercise 5 – Mock Provider request

| Category | Response |
|---|---|
| INPUT | The booking ID comes from `req.params.bookingId`, which is the `:bookingId` part of the POST URL. `testStatus` comes from `req.body.testStatus`, submitted by the payment form's outcome dropdown. |
| OWNER | `ownerId` comes from `req.session.user.id`. `getBookingForPayment` uses `WHERE sb.id = ? AND p.owner_id = ?`, so the query only returns the booking when its pet belongs to the logged-in user. |
| STATE | Only a booking whose `booking_status` is exactly `pending` may continue to payment. Otherwise, the controller returns HTTP 409 because it has already been processed. |
| PRICE | The amount comes from `booking.booked_price`, retrieved from the database. The server must use this saved price because browser values can be edited by a user; trusting a browser amount could allow price tampering. |

## Section C – Saving Payments Safely

### Exercise 6 – Two requests, one booking

Select:

- After getting the lock, B must check the booking status again.
- B should keep A's saved result and return HTTP 409 (already processed).
- A's commit permanently saves both the payment and booking changes.

Do not select:

- B should save another payment because its mock result is APPROVED.
- Two mock APPROVED results mean that real money moved twice.

Explanation: the controller's earlier pending check may become stale while another request is saving. After A commits, B obtains the row lock and sees that the booking is no longer pending, so it must not overwrite or duplicate A's result. The mock provider does not move real money.
