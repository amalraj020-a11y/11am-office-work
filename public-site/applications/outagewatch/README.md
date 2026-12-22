# OutageWatch – Neighborhood Power‑Outage Tracker

## What it does
OutageWatch is a tiny offline‑first web app that lets anyone in a building or block:
- Log a power‑outage event (location, start time, optional notes)
- See a live list of recent reports sorted newest‑first
- Filter reports by date range
- Export the full data set as a JSON file (useful for HOAs or utility outreach)

All data is stored locally in the browser’s `localStorage`; no sign‑up, no server, and it works without an internet connection.

## How to use
1. Open `index.html` in a browser (GitHub Pages URL works the same).
2. Fill the **Report an Outage** form and hit **Add Report**.
3. The new entry appears at the top of the **Recent Reports** table.
4. Use the **From / To** date fields to narrow the list, then click **Filter**.
5. Click **Export JSON** to download all stored reports.

### Validation & feedback
- Required fields are enforced; missing data shows a red message.
- Successful addition shows a green confirmation.
- The table updates automatically after any change.

## Technical details
- **HTML5**, **CSS3**, **Vanilla JavaScript** – no external libraries.
- Responsive layout: single‑column on phones, two‑column on wider screens.
- Accessibility: proper labels, `aria-live` for form messages, focus styles on interactive elements.
- Data persistence via `localStorage`; data survives page reloads and offline sessions.
- Export uses the Blob API to generate a downloadable `outage_reports.json` file.

## Business hypothesis
| Aspect | Hypothesis |
|--------|------------|
| Target market | Neighborhood associations and apartment complexes looking for a free way to crowdsource outage info. |
| Monetization | Offer a paid **Community Admin** add‑on (monthly $2 per block) that enables: bulk export, custom branding, and email‑style alerts. |
| Validation | Track conversion from free users to admin upgrade after a 30‑day beta. |

## Known limitations
- Data is only stored on the device that created it; there is no synchronization across users.
- No map integration – location is free‑text.
- Export is manual; no automatic sharing with utilities.
- Large numbers of reports may affect performance (unlikely for a single block).

## Development & deployment
1. Clone the repo.
2. `git add . && git commit -m "initial" && git push`
3. Enable GitHub Pages on the repository (root folder).
4. The site will be live at `https://<username>.github.io/outagewatch/`.

## Tests (manual)
- **Add report** → appears instantly and persists after reload.
- **Offline**: disconnect network, reload page → previously saved reports still show.
- **Filter**: set a date range that excludes some entries → table updates accordingly.
- **Export**: click Export, open the downloaded file, verify JSON structure.

---
*This is a prototype created by Amala. Real‑world production would need security review, data‑privacy policy, and possibly server‑side sync.*