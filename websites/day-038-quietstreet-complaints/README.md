# QuietStreet Complaints

## Overview
QuietStreet Complaints is a static, privacy‑first website that lets neighborhood residents log street‑noise incidents. Data is stored locally in the browser (localStorage) and visualized as a list and a simple heat‑map calendar.

## How to Use
1. Open `index.html` in a modern browser.
2. Fill the **Add Incident** form (type, severity, optional notes) and click **Log Incident**.
3. The incident appears in the **Logged Incidents** list and updates the calendar heat‑map.
4. Use **Export Data** to download all entries as a JSON file.
5. **Reset All** clears local storage.

All data stays on the user's device; no server or network calls are made.

## Business Hypothesis
- **Target**: Urban residents and community association boards.
- **Problem**: No easy way to capture and visualize local noise patterns.
- **Solution**: A free, offline‑first tool that provides personal insight and a potential paid admin view for aggregating community data.
- **Monetization**: Freemium – core logging remains free; a paid “Community Admin” feature would allow exporting aggregated statistics for a neighborhood association and embedding a public read‑only view.

## Technical Details
- **Hosting**: Works on GitHub Pages (no build step).
- **Tech Stack**: HTML5, CSS3, vanilla JavaScript (ES6).
- **Data Persistence**: `localStorage` (key `quietstreet_incidents`).
- **Responsive**: Mobile‑first layout, accessible form controls, focus states.
- **Accessibility**: Semantic elements, labels, keyboard‑navigable controls, sufficient color contrast.

## Tests (Manual)
- Add an incident → appears in list and calendar.
- Refresh page → data persists.
- Export → JSON file downloads with all entries.
- Reset → list and calendar clear.

## Limitations
- Data is only stored per browser/device; no cross‑device sync.
- No authentication; anyone using the same device can view/edit data.
- Calendar shows only the last 30 days.

## Launch Checklist
- [ ] Create GitHub repo `quietstreet-complaints`.
- [ ] Enable GitHub Pages on `main` branch.
- [ ] Publish URL and share with two local community groups for feedback.
- [ ] Gather feedback, iterate UI/UX.

## License
MIT – you are free to use, modify, and distribute.
