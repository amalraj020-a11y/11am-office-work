# Carpool Splitter

## What it does
Carpool Splitter is a tiny offline‑first web app that lets you log shared rides, record total fuel cost and automatically calculate how much each passenger owes. All data is stored locally in the browser (localStorage) and can be exported as a CSV file.

## How to use
1. Open `index.html` in a modern browser (desktop or mobile). No internet connection is required after the first load.
2. Fill the **Add Trip** form:
   - Date of the ride
   - Distance travelled (km) – informational only
   - Total fuel cost in dollars
   - Passengers (comma‑separated names)
3. Click **Add Trip** – the trip appears in the **Trip History** list with each person's share.
4. Use **Export CSV** to download all trips for bookkeeping or sharing.
5. **Reset All Data** removes everything from localStorage.

## Data & privacy
- All information stays in the browser’s `localStorage`; nothing is sent to a server.
- Exported CSV is generated client‑side.
- Users can clear all data with the Reset button.

## Technical notes
- Built with plain HTML, CSS and vanilla JavaScript – no build step.
- Responsive layout works on phones, tablets and desktops.
- Accessible markup: labels, `aria-live` for messages, focus‑visible styles via browser defaults.

## Business hypothesis
- **Target customers**: commuters in apartment complexes, co‑working spaces, university campuses.
- **Monetization**: free core features; a future Pro tier could offer multi‑device cloud sync via a low‑cost backend.
- **Revenue**: subscription at $2.99/month after validation of demand.

## Limitations
- No multi‑device sync in the prototype.
- Only simple split (equal share) – no custom percentages.
- Data is cleared if the user clears browser storage.

## Testing checklist
- Add a trip with two passengers, $12 total → each shows $6.00.
- Refresh page → trip persists.
- Export CSV → file contains header row and the trip data.
- Reset clears the list and localStorage.

## Development & deployment
1. Clone the repository.
2. Ensure `index.html`, `styles.css`, `app.js` are in the root.
3. Push to GitHub and enable GitHub Pages (root folder). The app will be publicly reachable at `https://<username>.github.io/<repo>/`.

---
*This is a prototype. Real‑world usage should be accompanied by additional testing for edge cases, accessibility audits, and optional backend integration for sync.*