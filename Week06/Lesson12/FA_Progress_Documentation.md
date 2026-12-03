# FA Progress Documentation – Current PetCare Prototype

> Status: Draft for lecturer check-in. PetCare is the available working prototype; confirm whether it will be used as the final FA business concept.

## 1. Business need and intended users

Pet owners need a simple way to organise pet information and book care services without calling each provider. The current prototype lets an authenticated pet owner register pets, maintain journals and create bookings for priced pet-care services.

## 2. Baseline requirements

1. A user must sign up or log in before accessing protected features.
2. A user can register one or more pets.
3. A user can view active services and their server-provided prices.
4. A user can select only a pet that belongs to their account.
5. A user can choose a real booking date that is today or later.
6. The server creates a booking using the official service price.
7. A new booking begins with booking status `pending`.
8. A related payment record begins with payment status `pending`.
9. Booking history shows the reference, pet, service, date, amount and statuses.
10. No booking is presented as paid until a later payment integration returns and saves a verified result.

## 3. Business rules and acceptance criteria

| Rule | Acceptance criterion |
|---|---|
| Authentication | An unauthenticated request to `/services` or `/bookings` redirects to login. |
| Ownership | Changing `petId` to another user's pet does not create a booking. |
| Active service | A booking is created only when `services.is_active = 1`. |
| Valid date | Missing, malformed or past dates are rejected with a friendly error. |
| Trusted price | `booked_price` equals the selected service's database price, not a browser-supplied amount. |
| Initial status | A successful booking saves booking `pending` and payment `pending`. |
| Atomic save | The booking and its initial payment record are committed together or rolled back together. |

## 4. Data model / ERD

```mermaid
erDiagram
    USERS ||--o{ PETS : owns
    PETS ||--o{ SERVICE_BOOKINGS : receives
    SERVICES ||--o{ SERVICE_BOOKINGS : selected_for
    SERVICE_BOOKINGS ||--|| PAYMENTS : has
    PETS ||--o{ JOURNAL : has

    USERS {
      int id PK
      varchar username UK
      varchar name
      enum role
    }
    PETS {
      int id PK
      int owner_id FK
      varchar name
    }
    SERVICES {
      int id PK
      varchar name
      decimal price
      boolean is_active
    }
    SERVICE_BOOKINGS {
      int id PK
      int pet_id FK
      int service_id FK
      decimal booked_price
      date booking_date
      varchar booking_status
    }
    PAYMENTS {
      int id PK
      int booking_id FK
      decimal amount
      varchar payment_status
      varchar payment_reference
    }
```

The future payment remains linked through `payments.booking_id`. The unique booking/payment relationship prevents multiple local payment rows for the same booking.

## 5. Draft wireframes

### Service selection – implemented

```text
+------------------------------------------------------+
| Book a Pet Service                                   |
| Pet [Mira ▼]       Booking date [04/12/2026]         |
|                                                      |
| ( ) Basic Bath S$25     (•) Full Grooming S$55       |
| ( ) Nail Trim S$15      ( ) Health Check S$40        |
|                                                      |
|                     [Create booking]                 |
+------------------------------------------------------+
```

### Booking summary/history – implemented

```text
+------------------------------------------------------+
| Booking # | Pet | Service       | Amount | Status     |
| 1         | Mira| Full Grooming | S$55   | pending    |
| Payment status: pending                              |
+------------------------------------------------------+
```

### Payment step – planned for FA

```text
+------------------------------------------------------+
| Review Order                                         |
| Service: Full Grooming                 Amount: S$55  |
| [Continue to test-mode payment provider]             |
| Result: APPROVED / PENDING / DECLINED                |
+------------------------------------------------------+
```

## 6. Routes and MVC responsibilities

| Step | Route | Controller | Model | View |
|---|---|---|---|---|
| Display services | `GET /services` | `listServices` | `getPetsByOwner`, `getActiveServices` | `services.ejs` |
| Create booking | `POST /services/book` | `createBooking` | `createPendingBooking` | Redirects to `/bookings` |
| Show summary/history | `GET /bookings` | `listBookings` | `getBookingsByOwner` | `bookings.ejs` |
| Planned payment | `POST /payments/...` | Payment controller | Payment model | Payment result view |

## 7. Payment architecture plan

- Use a provider's test/sandbox mode only; do not collect real card details in PetCareApp.
- The server loads the booking by both booking ID and logged-in owner.
- The server checks that the booking is still payable and rebuilds the amount from `booked_price`.
- The provider request uses a merchant reference and an idempotency key where supported.
- Provider results map to business states:
  - `APPROVED` → booking `CONFIRMED`
  - `PENDING` → booking `AWAITING_PAYMENT`
  - `DECLINED` → booking `PAYMENT_FAILED`
- The final state should be verified using a signed provider notification or status query, not only a browser redirect.
- Save payment and booking updates inside one database transaction.

## 8. Current test evidence

| Test | Expected | Actual | Result |
|---|---|---|---|
| Valid booking for Mira / Full Grooming | Booking saved at S$55 with pending statuses | Booking saved and displayed with service, amount and pending status | Pass |
| Server price source | Amount copied from `services.price` | `INSERT...SELECT` stores `s.price` as `booked_price` | Pass |
| Ownership check | Only the logged-in owner's pet can be booked | SQL includes `p.owner_id = ?` | Pass by code inspection |
| Date validation | Invalid or past dates rejected | Controller validates format, real date and minimum date | Pass by code inspection |

Evidence image: `Evidence_Pending_Booking.png`.

## 9. Known gaps and next steps

- Confirm whether PetCare is the approved FA business concept.
- Move these drafts into the official FA report template.
- Create final visual ERD and wireframes.
- Add formal tests for invalid input and unauthorised pet IDs.
- Select the required test-mode payment provider with lecturer guidance.
- Replace learning-only security shortcuts before treating the design as production-ready.
