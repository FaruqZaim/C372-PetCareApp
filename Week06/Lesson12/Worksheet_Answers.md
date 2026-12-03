# C372 Lesson 12 Worksheet Answers

## Section A – Getting Started with Kiro

### Exercise 1 – What the `.kiro/steering` folder is for

The `.kiro/steering` folder gives Kiro permanent background information about the project. Kiro reads these files automatically, so I do not need to repeat the application's purpose, users, architecture, technology stack and coding conventions in every prompt. In this project, `product.md` explains what PetCareApp does, its users, MVC structure and data model. `tech.md` explains the Node.js, Express, EJS and MySQL stack, how to run the application, and rules such as keeping SQL in models and using parameterised queries. Steering makes AI suggestions more relevant and consistent with the existing project, but I must still review and test its suggestions.

## Section B – FA Progress Check-in

### 1. Demonstrate the current application

**Business context:** The current prototype helps pet owners organise pet care and book payable services such as grooming, bathing, vaccination and daycare. The intended users are pet owners who want one place for pet records, journals and service bookings.

**Order/booking flow:** A logged-in user opens `/services`, selects one of their own pets, chooses an active service and selects a valid date. The page displays the official service price before submission. The form sends `POST /services/book`. After the booking is saved, the user is redirected to `/bookings`, which shows the booking reference, pet, service, saved amount and pending statuses.

**Saved record:** A test Full Grooming booking was created for Mira for S$55.00. The record is stored in `service_bookings`, and a related `payments` record is created with status `pending`. No payment was processed. The server retrieves the amount from `services.price` and copies it to `service_bookings.booked_price`; it does not trust a price supplied by the browser.

**Current implementation:**

- Route: `POST /services/book` in `routes/serviceRoutes.js`
- Controller: `createBooking` in `controllers/serviceController.js`
- Model: `createPendingBooking` in `models/serviceBookingModel.js`
- Selection view: `views/services.ejs`
- Summary/history view: `views/bookings.ejs`
- Access control: `isLoggedIn` in `middleware/auth.js`
- Database operations: parameterised INSERT...SELECT statements inside a transaction

The PetCare prototype flow is working. A separate FA application/report has not yet been created in this workspace, so the business idea must be confirmed with the lecturer before treating PetCare as the final FA concept.

### 2. Project documentation evidence

See `FA_Progress_Documentation.md` for the current requirements, business rules, acceptance criteria, ERD, wireframes, MVC route map, payment architecture plan, test evidence and known gaps.

### 3. Progress and next steps

| Progress area | Current status | Evidence / documentation reference | Next action and target date |
|---|---|---|---|
| Order/booking workflow | Working | `/services`, `POST /services/book`, `/bookings`; `serviceController.js`; `serviceBookingModel.js`; `Evidence_Pending_Booking.png` | Confirm whether this PetCare concept will be used for FA, then adapt the workflow to the confirmed business idea by 05/12/2026. |
| Database and ERD | In progress | `db.sql`; ERD in `FA_Progress_Documentation.md`; tables `users`, `pets`, `services`, `service_bookings`, `payments` | Convert the draft ERD into the FA report and check all keys/cardinalities by 07/12/2026. |
| Routes and MVC structure | Working | `routes/serviceRoutes.js`, `controllers/serviceController.js`, `models/serviceBookingModel.js`, `views/services.ejs`, `views/bookings.ejs` | Add a route/MVC diagram to the FA report by 07/12/2026. |
| Requirements, wireframes and payment plan | In progress | Draft requirements, rules, acceptance criteria, wireframes and test-mode payment plan in `FA_Progress_Documentation.md` | Confirm the FA scope/provider with the lecturer and replace draft wireframes with final diagrams by 10/12/2026. |
| Testing and version control | In progress | Successful booking test; saved pending booking evidence; weekly GitHub commits | Add a formal test table for valid, invalid and unauthorised booking cases and commit each meaningful FA milestone by 10/12/2026. |

### Blocker or question for the lecturer

Can I develop the PetCare service-booking concept as my FA business idea, or should I create a different business application? Which payment provider should I plan to use in test mode for the FA, and what exact Milestone 1 evidence must be uploaded?

### Agreed priority before the next check-in

Confirm the FA business idea and scope first. Then complete the FA requirements, ERD, wireframes and MVC route map before adding more features. Keep all bookings/orders unpaid until the later test-mode payment integration is implemented and verified.
