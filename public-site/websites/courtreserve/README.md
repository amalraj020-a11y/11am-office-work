# CourtReserve

## Overview
CourtReserve is a static, offline‑first web app that lets neighbourhoods, apartment complexes, and small parks manage shared sports court bookings. All data is stored locally in the browser, so there is no server, no login, and no cost.

## Features
- View weekly schedule for Basketball, Tennis, and Badminton courts
- Add, edit (via delete‑and‑re‑add), and delete reservations
- Responsive layout works on phones and desktops
- Keyboard‑accessible form fields and buttons
- Data persisted with `localStorage`

## Usage
1. Open `index.html` in any modern browser.
2. Use the **New Reservation** form to select a court, date, time, and your name.
3. The reservation appears in the schedule below. It remains after page reloads.
4. Click the ✕ button on a reservation to remove it.

## Testing
- **Persistence test**: Add a reservation, refresh the page – the entry should still be visible.
- **Validation test**: Submit the form with an empty name – an error message appears and the reservation is not saved.
- **Responsive test**: Resize the browser window; the layout should adapt to a single column on narrow screens.

## Business Hypothesis
- **Target customers**: HOAs, property managers, municipal park departments.
- **Problem**: Double‑bookings and unclear availability cause conflicts and under‑use of courts.
- **Differentiator**: Free, no‑login, runs entirely on GitHub Pages.
- **Monetization**: Offer a premium version with optional cloud sync and custom branding for a small monthly fee after validating demand.

## Limitations
- Data is stored only on the device; switching browsers or devices loses reservations.
- No conflict detection – users must manually avoid overlapping times.
- No authentication; anyone with access to the page can modify the schedule.

## Deployment
1. Create a new GitHub repository.
2. Add the four files (`index.html`, `styles.css`, `app.js`, `README.md`).
3. Enable GitHub Pages from the repository settings (source: `main` branch, `/` root).
4. Share the generated URL with your community.
