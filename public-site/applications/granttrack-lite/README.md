# GrantTrack Lite

## Overview
GrantTrack Lite is a **static, offline‑first web application** that helps small community organisations keep track of grant opportunities, deadlines, attached documents, and application status. All data lives in the browser's `localStorage`; users can export/import a JSON file for backup or migration.

## How to Use
1. Open `index.html` in a browser (hosted on GitHub Pages or opened locally).
2. Fill the **Add Grant Opportunity** form and press **Add Grant**.
   * Title (required, min 3 chars)
   * Deadline (date picker)
   * Status (Idea, Applied, Awarded, Rejected)
   * Optional notes and a single attachment (PDF/DOC). The file is stored as a base64 string.
3. The grant appears in **My Grants** list. Overdue items are highlighted in red.
4. Use **Edit** to load a grant back into the form, or **Delete** to remove it.
5. Visit **Settings** (via the navigation) to:
   * **Export Data** – downloads a `granttrack-data.json` file.
   * **Import Data** – replaces current data with a previously exported file.
   * **Reset All Data** – clears everything from the browser.

## Technical Details
- **HTML5**, **CSS3**, **Vanilla JavaScript** – no external libraries.
- Responsive layout works on phones, tablets, and desktops.
- Accessibility: all form controls have associated `<label>` elements, focus styles are visible, and button actions are keyboard‑navigable.
- Data validation occurs on the client side (required fields, file type restrictions).
- Attachments are stored as Data URLs; this keeps the app completely static.

## Business Hypothesis
| Aspect | Detail |
|---|---|
| **Target customers** | Small NGOs, community clubs, volunteer groups that need a free way to manage grants. |
| **Problem** | Missed deadlines and scattered paperwork due to lack of a simple tracking tool. |
| **Solution** | A free, offline‑first web app with export/import capability. |
| **Monetization** | Freemium – core features stay free. A future paid "Pro" version could add encrypted cloud sync for teams. |
| **Operating costs** | Zero – hosted on GitHub Pages, no server side. |
| **Launch plan** | Publish on GitHub Pages, announce in local NGO newsletters and community Slack/Discord channels, collect feedback via a short Google Form linked from Settings. |

## Known Limitations
- Data is stored only in the browser; clearing site data will lose information unless exported.
- Only one attachment per grant and limited to common document types.
- No multi‑user collaboration – each user works on their own copy.
- No automated grant discovery; users must add opportunities manually.

## Testing Checklist
- **Add grant** with future deadline → green badge.
- **Add grant** with past deadline → red "Overdue" badge.
- **Attach file** → download link works and reproduces original file.
- **Export → Import** cycle restores all entries.
- **Delete** and **Edit** actions work without page reload.
- Responsive layout adapts below 600 px width.

## Development
The project consists of four files:
- `index.html` – main UI
- `styles.css` – visual design
- `app.js` – application logic
- `settings.html` – data export/import UI
- `README.md` – this documentation

All files are plain text and can be edited directly. To modify the colour palette or typography, edit `styles.css`.

---
*This is a prototype. No guarantee of production‑grade security or cross‑browser compatibility beyond modern evergreen browsers.*