# GatherSplit – Simple Event Expense Splitter

## What it is
GatherSplit is a **static, offline‑first web application** that helps small community groups, neighborhood clubs, or friends split shared expenses for one‑off events (potlucks, garage sales, meet‑ups, etc.). All data is stored locally in the browser (`localStorage`) and can be exported/imported as JSON for backup.

## How to use (local testing / GitHub Pages)
1. Open `index.html` in a modern browser.
2. **Create an event** – give it a name and date.
3. **Add participants** – type a name and press *Add*.
4. **Log expenses** – description, amount, and who paid.
5. The **Balances** column shows who owes or is owed money (equal split).
6. Use **Export JSON** to download a backup file.
7. Use **Import JSON** to restore a previously saved event.
8. Click **Reset Event** to delete everything for the current event.

## Business hypothesis
- **Target customers**: Neighborhood associations, hobby clubs, small volunteer groups.
- **Problem**: Manual cash handling after events leads to awkward conversations and mistakes.
- **Solution**: A free, no‑login tool that instantly calculates who owes what.
- **Monetization**: Freemium – core features stay free. A paid “Pro” tier could add:
  - Cloud sync across devices (via a cheap Firebase free tier).
  - Custom split ratios (e.g., one person ate more).
  - Multiple‑event dashboards.
- **Revenue hypothesis**: Even a 5 % conversion of power users to a $2/month Pro plan would cover hosting costs and modest development time.

## Technical details
- **Stack**: Pure HTML, CSS, and vanilla JavaScript – no build step, works on GitHub Pages.
- **Data storage**: `localStorage` under the key `gatherSplitData`.
- **Export/Import**: JSON file, no external services.
- **Responsive**: Mobile‑first layout; cards stack on narrow screens.
- **Accessibility**: Semantic markup, focus outlines, sufficient colour contrast.

## Known limitations
- Data is only stored in the browser; clearing site data will lose everything unless exported.
- Only equal‑share splitting is implemented in the free version.
- No authentication – the app is intended for single‑device use or manual import/export.

## Testing checklist (manual)
- [ ] Create an event, add participants, add expenses – balances update correctly.
- [ ] Export data, clear browser storage, import the file – all information restores.
- [ ] Remove a participant – related expenses disappear and balances recalculate.
- [ ] Use on a phone (portrait) – layout remains usable.
- [ ] Keyboard navigation: Tab through inputs and buttons, ensure focus styles are visible.

## Launch plan
1. Push the repository to GitHub and enable GitHub Pages (`/` root). 
2. Announce in local community Facebook groups and neighborhood mailing lists with the provided social post copy. 
3. Collect early‑user feedback via a short Google Form (link can be added later). 
4. Iterate based on feedback; consider building the Pro features if demand appears.

---
*This prototype is provided as‑is. No guarantees of security, performance, or compliance are made beyond the scope of the static implementation.*