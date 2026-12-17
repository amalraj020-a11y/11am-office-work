# BulkBuy Buddy

## What it is
BulkBuy Buddy is a lightweight, offline‑first web app that helps neighbourhoods or co‑ops organise shared bulk purchases. Users can create an order, list items, let participants claim quantities, see each person’s cost, and export a CSV summary for payment collection.

## How to use (local testing)
1. Open `index.html` in a modern browser (Chrome, Edge, Firefox, Safari). No server is required.
2. **Create a new order** – give it a title and a deadline date.
3. **Add items** – name, unit price and total quantity needed.
4. **Join as a participant** – enter your name.
5. **Allocate items** – click *Allocate* on an item, then type allocations in the format `Name:qty` separated by commas (e.g., `Alice:2, Bob:1`).
6. The app updates each participant’s total cost in real time.
7. When everyone has claimed their share, click **Export Summary CSV** to download a spreadsheet you can use for collecting payments.
8. Use **Reset All Data** to clear the current order (data is stored in `localStorage`).

## Data & privacy
- All data is stored locally in the browser’s `localStorage`. Nothing is sent to a server.
- Users can manually back‑up the order by exporting the CSV or by copying the `localStorage` entry via the browser console.
- No personal data is collected beyond the names participants enter.

## Business hypothesis
- **Target customers**: Apartment associations, housing co‑ops, neighbourhood Facebook groups.
- **Monetization**: Free core features for unlimited orders. A future paid “Pro” tier could add PDF invoice generation and multi‑order history syncing via a low‑cost cloud backend.
- **Revenue hypothesis**: 5 % of active groups will upgrade to Pro at $2 USD/month after a 30‑day free trial.

## Known limitations
- No real‑time sync – each participant must open the same page on the same device or manually share the URL and refresh to see updates.
- Allocation UI is a simple prompt; not ideal for large orders.
- No authentication – anyone with the page can edit the order.

## Tests you can run
1. Create an order, add two items, join as *Alice* and *Bob* (in separate tabs). Allocate quantities and verify totals.
2. Export CSV and open it in a spreadsheet program – confirm rows match allocations.
3. Refresh the page – data should persist.
4. Click **Reset All Data** – the app returns to the welcome screen.

## Development notes
- Built with pure HTML, CSS and vanilla JavaScript – works on GitHub Pages without a build step.
- Responsive layout adapts to phones and desktops.
- Accessibility: all controls have visible focus styles, labels are associated with inputs, and color contrast meets WCAG AA.

## Portfolio navigation
- **Previous project**: [ChallengeBoard](/applications/day-022-challengeboard)
- **Next project**: (none – this is the latest entry)
