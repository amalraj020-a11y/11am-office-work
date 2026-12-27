# EventSplit – Simple Event Expense Splitter

## Overview
EventSplit is a lightweight, offline‑first web application that helps small neighborhood groups, clubs, or families split shared expenses for a single event. All data lives in the browser’s **localStorage**; there is no sign‑up, no server, and no ads. Users can export their data as JSON for backup or share it with others.

## How to Use
1. **Open the app** – simply open `index.html` in any modern browser (mobile or desktop).
2. **Create an event** – enter a title and date, then click **Create Event**.
3. **Add participants** – type a name and press **Add**. Participants appear in the list and become selectable as payers.
4. **Log expenses** – fill in description, amount, and select who paid. Press **Add Expense**.
5. **View balances** – the *Balances* card shows how much each person owes (`-`) or is owed (`+`).
6. **Export / Import** – use the **Export JSON** button to download a file. To restore, click **Import JSON** and select a previously exported file.
7. **Reset** – the **Reset All Data** button clears everything from localStorage.

## Business Hypothesis
- **Target customers**: Neighborhood associations, parent‑teacher groups, hobby clubs that organize occasional events.
- **Problem**: Manual cash handling after events leads to confusion and friction.
- **Solution**: Provide a free, privacy‑first tool that works without internet.
- **Monetization**: A future **Pro** tier could add optional cloud sync (e.g., Firebase) for users who need cross‑device access. The free tier remains fully functional.

## Technical Details
- **Stack**: Plain HTML5, CSS3, and vanilla JavaScript (no build step). Works on GitHub Pages.
- **Data storage**: `localStorage` under the key `eventsplit-data`.
- **Export format**: JSON containing `{event, participants, expenses}`.
- **Responsive design**: Uses CSS Grid; works on phones, tablets, and desktops.
- **Accessibility**: All interactive elements are keyboard‑focusable, have visible focus styles (via browser default), and use semantic HTML.

## Testing Checklist
- Create an event with three participants and two expenses. Verify balances match the expected calculation.
- Refresh the page; data should persist.
- Export the JSON, then Reset, then Import the file. All data should be restored.
- Test on a mobile device (or narrow viewport) – layout should adapt gracefully.

## Limitations
- Single‑event only; creating a new event clears previous data.
- No multi‑user collaboration – each browser instance works independently.
- Export/Import is manual; no automatic cloud backup in the free version.

## Development & Deployment
1. Clone the repository.
2. Ensure the files `index.html`, `styles.css`, `app.js`, and `README.md` are in the root.
3. Push to GitHub; enable GitHub Pages (root folder).
4. The app will be available at `https://<username>.github.io/<repo>/`.

## Future Improvements
- Support multiple concurrent events.
- Add optional cloud sync (Pro tier).
- Currency selection and locale‑aware formatting.
- Better visual cues for positive/negative balances (colors, icons).

---
*This is a prototype created by Amala. No real‑world testing, security audits, or performance benchmarking have been performed.*
