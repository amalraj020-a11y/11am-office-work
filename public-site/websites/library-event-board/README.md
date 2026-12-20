# Library Event Board

## What it is
A tiny static website that lets a neighborhood library publish upcoming events (workshops, reading clubs, talks) and lets visitors RSVP. All data lives in the browser’s `localStorage`; no backend is required, so the site can be hosted for free on GitHub Pages.

## How to use
1. Open `index.html` in a browser (or visit the GitHub Pages URL).
2. Click **Add Event** to create a new event. Fill the title, date & time, and optional description.
3. The event appears in the list. Click **RSVP** to increment the attendee count.
4. Click **Delete** to remove an event.
5. Use **Export Data** (top‑right) to download the current events as a JSON file for backup.

All changes are saved automatically in `localStorage`. Reloading the page restores the list.

## Technical details
- **HTML** – Semantic structure with a header, main content, and an accessible modal dialog.
- **CSS** – Custom design system using CSS variables, responsive grid, and focus‑visible states. No external libraries.
- **JavaScript** – Vanilla ES6. Handles CRUD operations, localStorage persistence, date formatting, and basic HTML escaping for safety.
- **Responsive** – Grid layout adapts from one column on phones to multiple columns on wider screens.
- **Accessibility** – Buttons are keyboard‑focusable, modal has `role="dialog"` and `aria-modal`, and color contrast meets WCAG AA.

## Business hypothesis
- **Target customers** – Small public libraries or community centers that cannot afford commercial event platforms.
- **Monetization** – Free core product. Offer a paid optional service: custom domain setup, removal of the “Export Data” button branding, and a simple PDF flyer generator.
- **Revenue model** – One‑time $15‑$30 setup fee per library.

## Limitations
- Data is only stored per browser; different devices do not share the same event list.
- No authentication – anyone with access to the page can add or delete events.
- No email notifications; RSVP counts are visual only.
- Export/Import is manual; a future version could add an import button.

## Testing checklist
- [ ] Add an event → appears in list.
- [ ] RSVP button increments count and persists after reload.
- [ ] Delete button removes the event.
- [ ] Empty state message shows when no events exist.
- [ ] Export button downloads a valid JSON file.
- [ ] Layout looks good on mobile (max‑width 400px) and desktop (grid).
- [ ] Keyboard navigation works (Tab to buttons, Enter to activate).

## Launch steps
1. Fork this repo and enable GitHub Pages on the `main` branch.
2. Share the URL with a local library for a pilot test.
3. Collect feedback, iterate on UI and add optional branding removal service.

---
*Prototype built by Amala on 2026‑12‑20. Not production‑ready; further security and multi‑device sync would be needed for real deployments.*