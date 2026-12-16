# Senior Companion Matcher

## Overview
Senior Companion Matcher is a lightweight, offline‑first web app that helps seniors living independently find nearby volunteers for regular friendly visits. Users create simple profiles with preferred weekly time slots, and the app automatically matches compatible pairs. All data is stored locally in the browser (localStorage) and can be exported/imported as JSON.

## How to Use
1. **Open `index.html`** in a modern browser (Chrome, Firefox, Edge, Safari). No server is required.
2. **Add a Senior** – fill in name and preferred slots (e.g., `Mon 10-12, Wed 14-16`). Click **Add / Update**.
3. **Add a Volunteer** – similar process with available slots.
4. The **Matches** section will list every senior‑volunteer pair that shares at least one slot.
5. Use **Export Schedule** to download the current data as a JSON file.
6. Use **Import Schedule** to load a previously exported file (replaces current data).
7. **Reset All Data** clears everything from localStorage.

## Data & Privacy
- All information stays in the browser’s `localStorage`; nothing is sent to a server.
- Exported JSON contains plain text names and time slots – treat it as sensitive personal data.
- Users should keep backup copies of the exported file if they rely on the schedule.

## Manual Tests
- Add senior **Alice** with slots `Mon 10-12, Wed 14-16`.
- Add volunteer **Bob** with slots `Mon 10-12, Thu 15-17`.
- Verify a match appears: `Alice ⇄ Bob @ Mon 10-12`.
- Refresh the page – the match and profiles should persist.
- Export, then Reset, then Import the saved JSON – the match list should re‑appear.

## Business Hypothesis
- **Target customers**: senior centers, local NGOs, faith‑based groups.
- **Monetization**: free core matching; premium tier adds PDF export, multi‑senior family management, and custom branding.
- **Revenue hypothesis**: at least 5% of active community groups will upgrade after a 30‑day trial.

## Limitations
- Matching is simple first‑fit; no conflict resolution or capacity limits.
- No authentication – data is per‑browser; sharing across devices requires manual export/import.
- No real‑time sync; suitable for small neighborhoods where a single device is used for coordination.

## Development & Deployment
1. Clone the repository.
2. Ensure the files `index.html`, `styles.css`, `app.js` are in the root.
3. Enable GitHub Pages on the `main` branch (or `gh-pages`).
4. The site will be available at `https://<username>.github.io/<repo>/`.

## Next Improvements
- Email or SMS reminder links (mailto: or SMS gateway).
- Admin dashboard for families managing multiple seniors.
- Printable PDF schedule (premium feature).

---
*This prototype is provided as‑is for community use. No warranty is expressed or implied.*