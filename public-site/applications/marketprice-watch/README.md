# MarketPrice Watch

## Overview
MarketPrice Watch is an **offline‑first web application** that lets neighborhood residents share the price they paid for common grocery items at local stores. By logging prices, users can see recent trends, discover cheaper options nearby, and avoid duplicate trips.

## How to Use
1. Open `index.html` in any modern browser (desktop or mobile).
2. **Add a price entry** – fill Store, Item, and Price, then click *Save*.
3. Entries appear in the list below. Use the search box to filter by store or item.
4. Click *History* on any entry to view a simple line chart of that item's price over time.
5. **Export** your data via the *Export Data* button (JSON file). Import a previously exported file using the file input.

All data is stored locally in `localStorage`; no network connection is required.

## Business Hypothesis
- **Target customers**: Urban renters, bulk‑buy groups, budget‑conscious shoppers.
- **Problem**: Lack of a hyper‑local price‑sharing tool leads to missed savings.
- **Solution**: Provide a free, privacy‑first app that aggregates user‑submitted prices.
- **Monetization**: Freemium model – free core features; premium tier adds optional cloud sync and email alerts for price drops.
- **Revenue hypothesis**: 5‑10% of active users may subscribe at $2.99/month for cross‑device sync.

## Technical Details
- **Static site** – works on GitHub Pages, no build step.
- Uses **semantic HTML**, **modern CSS**, and **vanilla JavaScript**.
- Data persistence via **localStorage**; export/import for backup.
- Simple canvas chart draws price history without external libraries.

## Testing Checklist
- Add a new entry → appears in list and persists after reload.
- Search filters list correctly.
- History button shows a line chart with correct dates/prices.
- Export creates a downloadable JSON file; importing restores entries.
- Form validation prevents empty or negative prices.

## Limitations
- Data is only stored locally; clearing browser storage removes all entries.
- No user authentication; entries are not shared across devices unless premium sync is added later.
- Charting is basic and may not scale well with many points.

## Next Steps
- Implement optional cloud sync (e.g., Firebase) for premium users.
- Add push/email notifications for price drops.
- Allow rating of store reliability.

## Portfolio Navigation
- **Previous project**: [Workshop Hub](/applications/workshop-hub/)
- **Next project**: [BulkBuy Buddy](/applications/bulkbuy-buddy/)
- **Back to portfolio**: [/applications/](/applications/)
