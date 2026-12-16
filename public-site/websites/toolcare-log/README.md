# ToolCare Log – Prototype

## What it is
A static, offline‑first web app that lets a neighbourhood or shared‑space manager keep a **maintenance log** for each tool in a community tool library. All data lives in the browser’s `localStorage`; you can export it as JSON and re‑import after a reset.

## Core user flow
1. **Open the site** – you see a list of tools (or a message that none exist).
2. **Add a new tool** – click *Add New Tool* and fill the prompts (name, location, optional service interval).
3. **View a tool** – click a tool card; the app shows its maintenance history.
4. **Log maintenance** – click *Log Maintenance*, fill description and optional cost.
5. **Service reminder** – if a service interval was set, the tool card shows a red *Service Due* badge when the next due date passes.
6. **Export / Reset** – open the browser console and use `ToolCare.exportData()` to copy JSON, `ToolCare.importData(jsonString)` to restore.

## Setup / Usage
1. Clone or download the repository.
2. Ensure the three files (`index.html`, `styles.css`, `app.js`) are in the same folder.
3. Open `index.html` in any modern browser (Chrome, Firefox, Edge, Safari).
4. No build step is required; the site works on GitHub Pages directly.

## Testing checklist
- **Add tool** → appears in list with *OK* badge.
- **Log maintenance** → entry appears, badge updates if interval set.
- **Refresh page** → data persists.
- **Export / Import** → after `localStorage.clear()`, import JSON restores all tools and records.
- **Responsive** → layout collapses to a single column on phones, grid on wider screens.
- **Keyboard accessibility** – tool cards are focusable (`tab`) and open with `Enter`.

## Business hypothesis
- **Target customers**: neighbourhood HOA tool sheds, community gardens, co‑living spaces.
- **Monetization**: free tier provides all local‑storage features. A paid tier (≈$4/month) would add optional cloud backup and multi‑household sharing via a simple Firebase sync.
- **Revenue**: test by offering the premium sync to 5 pilot groups; if >60% convert, scale.

## Limitations
- Data is stored only in the browser; clearing cache loses everything unless exported.
- No authentication – each household gets its own isolated data set.
- No server‑side validation; suitable only for low‑risk community use.

## Known issues
- Reminder calculation runs only when a maintenance record is added; if you open the app after the due date without adding a record, the badge may not update until the next interaction.
- Export/Import is manual via the console; future UI could add buttons.

## Attribution
All code is original and released under the MIT License.
