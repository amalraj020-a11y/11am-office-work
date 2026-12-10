# SeatScout Library

## What it is
SeatScout Library is a tiny, mobile‑responsive static website that lets patrons of a small community library see which seats are free and reserve one for a specific date and time range. All data is stored locally in the browser (`localStorage`), so the site works offline and can be hosted for free on GitHub Pages.

## Core user flow
1. **Open the page** – the seat map shows green tiles for available seats and red for already reserved today.
2. **Pick a seat** – click an available seat; it becomes highlighted.
3. **Fill the form** – choose a date, start time and end time, then press **Confirm**.
4. **Confirmation** – an alert confirms the reservation and the seat turns red.
5. **Persistence** – reload the page; the reservation is still shown.
6. **Settings** – clear all reservations or export the JSON data for backup.

## Setup & usage
1. Clone or download the repository.
2. Open `index.html` in a browser – no server required.
3. To publish, push the repo to GitHub and enable **GitHub Pages** (root folder). The site will be reachable at `https://<username>.github.io/<repo>/`.

## Data handling & privacy
- All reservation data lives in the browser’s `localStorage` under the key `seatReservations`.
- No network calls are made; the site never sends data anywhere.
- Users can export the JSON via the **Export Data** button and can clear everything with **Clear All Reservations**.

## Business hypothesis
- **Target customers**: Small neighbourhood libraries, community centre reading rooms, school libraries.
- **Problem**: Patrons waste time walking into fully‑booked spaces; libraries have no cheap way to show real‑time seat availability.
- **Differentiator**: No backend, zero cost, instant deployment on GitHub Pages.
- **Monetization**: Free core features for all. A paid “Premium” add‑on (custom branding, PDF export, usage analytics) could be sold to larger institutions for $5 / month.

## Competitors (quick glance)
| Name | URL | Difference |
|------|-----|------------|
| Libby | (unverified) | Ebook app; does not manage physical seats. |
| SeatGeek | (unverified) | Handles large venues with server integration; not suited for tiny community spaces. |

## Known limitations
- Only one reservation per seat per day (suitable for low‑traffic libraries; can be extended).
- No admin interface – seat count is hard‑coded.
- Data is per‑browser; different users do not see each other's reservations (acceptable for a prototype, but a real deployment would need a shared backend).

## Future improvements
- Admin mode with a simple password to edit total seats and block dates.
- Multi‑library selector on the same page.
- Calendar (.ics) export for easy import into personal calendars.
- Sync via a lightweight backend (e.g., Firebase) for shared reservations across devices.

## Testing checklist
- **Reservation flow** – select seat, fill form, confirm, reload page – seat stays reserved.
- **Validation** – start time after end time shows alert.
- **Clear data** – click *Clear All Reservations*, confirm, map returns to all green.
- **Export** – click *Export Data* and verify JSON appears.
- **Responsive** – shrink browser width; seat tiles shrink and remain tappable.
- **Keyboard accessibility** – Tab to a seat, press Enter to select, navigate form fields, submit with Enter.

---
*This is a prototype. Real‑world deployment would require a shared backend for cross‑device reservations and stronger accessibility testing.*