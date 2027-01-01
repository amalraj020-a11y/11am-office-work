# Library Seat Reserve

## Overview
A tiny static website that lets patrons of a small neighborhood library see how many seats are free and claim a seat for 30 minutes. All data lives in the browser’s **localStorage**, so no server or sign‑up is required. The page is fully responsive and works on phones, tablets, and desktops.

## How to Use
1. Open `index.html` (or the GitHub Pages URL). The dashboard shows **Total Seats**, **Occupied**, and **Available**.
2. Click **Reserve a Seat** to claim one. A success toast appears and the counts update.
3. The reservation automatically expires after 30 minutes, freeing the seat again.
4. If all seats are taken the button disables and an error message is shown.

## Technical Details
- **HTML5** with semantic elements (`header`, `main`, `section`).
- **CSS** provides a clean type scale, spacing rhythm, responsive breakpoints, and accessible focus/hover states.
- **Vanilla JavaScript** handles state persistence, expiration logic, and UI updates.
- Data model stored under `seatState` in `localStorage`:
  ```json
  {
    "occupied": 2,
    "reservations": [{"timestamp": 1700000000000}, ...]
  }
  ```
- No external libraries, trackers, or remote scripts – works offline and on GitHub Pages.

## Business Hypothesis
- **Target customers**: local library patrons and administrators.
- **Monetization**: a optional “Premium Admin” mode (not implemented yet) that allows librarians to export reservation logs or set a custom total‑seat count for a modest monthly fee.
- **Free tier**: all patron‑facing features remain free forever.

## Testing Checklist
- **Reserve flow**: click the button, see count decrement, message appears.
- **Expiration**: wait >30 min (or change `RESERVE_DURATION_MS` for quick test) and verify the seat auto‑releases.
- **Full capacity**: reserve until no seats remain; button disables and error shown.
- **Responsive**: resize browser or open on a mobile device; layout adapts.
- **Accessibility**: focus states visible, `aria-live` regions announce status changes.

## Limitations
- Data is stored per‑browser; different users do not see each other’s reservations. This is intentional for a prototype without a backend.
- No authentication or admin interface yet.
- Seat count is hard‑coded (`TOTAL_SEATS = 10`). Changing it requires editing `app.js`.

## Launch Steps
1. Fork this repo and enable **GitHub Pages** on the `main` branch.
2. Share the generated URL with a local library for a pilot.
3. Collect feedback, then consider adding the premium admin panel.

---
*This is a prototype built by Amala. It is not production‑ready for multi‑user environments.*