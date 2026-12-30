# Garden Plot Booking

## What it is
A static, mobile‑responsive website that lets a community garden manager list individual garden plots and allows residents to reserve a plot for a specific date range. All data is stored locally in the browser (localStorage) so the site can be hosted for free on GitHub Pages and works offline.

## How to use
1. Open `index.html` in a browser (or visit the GitHub Pages URL).
2. Click **Add Plot** and fill the prompts – the new plot appears in the list.
3. Click **Book** on a plot, select start and end dates, and save. Overlapping bookings are blocked.
4. Refresh the page – plots and bookings persist.
5. To delete a plot, click the ✕ button; this also removes its bookings.
6. Use the browser console to export data if needed:
   ```js
   console.log(JSON.stringify({plots, bookings}));
   ```
   To import, replace the stored JSON in `localStorage` keys `gardenPlots` and `gardenBookings`.

## Business hypothesis
- **Target customers**: Small community gardens, urban co‑ops, neighborhood associations.
- **Problem**: No free, easy‑to‑use tool for visual plot availability and simple booking.
- **Differentiator**: Offline‑first, no sign‑up, zero hosting cost.
- **Monetization**: Free tier for a single garden. A future premium tier could add multi‑garden support, PDF/CSV export, and optional password protection for plot management.

## Competitors (partial)
| Name | URL | Difference |
|------|-----|------------|
| Plotly Garden | (unverified) | Full SaaS with payments; our tool is free and offline. |
| Google Sheets Booking | (unverified) | Manual spreadsheet sharing; our UI validates dates automatically. |

## Technical details
- **Tech stack**: HTML5, CSS3 (flex/grid), vanilla JavaScript (ES6).
- **Persistence**: `localStorage` keys `gardenPlots` and `gardenBookings`.
- **Responsive**: Mobile‑first layout, grid cards adapt to screen width.
- **Accessibility**: Buttons are focusable, contrast meets WCAG AA, error messages are announced via visible text.

## Limitations
- Data is only stored per browser/device; no cross‑device sync.
- No authentication – anyone with access to the page can add/remove plots.
- Conflict detection works only for date ranges (no time‑of‑day granularity).

## Testing checklist
- Add a plot → appears in list.
- Book the plot → saved and persists after reload.
- Attempt overlapping booking → error message shown.
- Delete a plot → removed from UI and storage.
- Resize window → layout adjusts.

## Launch plan
1. Create a GitHub repository `garden-plot-booking`.
2. Push the four files.
3. Enable GitHub Pages (source: `main` branch, `/` root).
4. Share the URL on local garden mailing lists and community‑center bulletin boards.

## Known issues
- Date inputs rely on the browser’s native picker; older browsers may show a plain text field.
- Export/Import is manual via console; future versions could add a UI button.

---
*Prototype – not production‑ready. No security guarantees beyond basic client‑side validation.*