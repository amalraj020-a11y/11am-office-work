# ToolCare Tracker
A static, offline‑first web app for community tool‑share groups to log check‑outs, record maintenance, and export data.

## How to use
1. Open `index.html` in a modern browser (Chrome, Firefox, Edge, Safari). No internet connection is required after the first load.
2. **Add a tool** using the form at the top – give it a name and optional description.
3. The tool appears in the *My Tools* grid. Use the action buttons:
   - **Check‑out** – enter the borrower's name; status updates.
   - **Check‑in** – marks the tool as available.
   - **Maintain** – add a free‑text note about repairs or cleaning; the note is stored as the last action.
   - **Edit** – modifies name/description.
   - **Delete** – removes the tool after confirmation.
4. **Export CSV** – click the button at the bottom to download a CSV file of all stored data (useful for backup or printing).

All data is saved in the browser’s `localStorage` under the key `toolcare-data`. Clearing browser data will erase the records.

## Business hypothesis
- **Target customers** are neighborhood tool‑library coordinators and small makerspaces.
- **Freemium model**: free tier allows up to 20 distinct tools. A paid subscription ($2.99 / month) would unlock unlimited tools and an optional cloud‑backup feature (not implemented in this prototype).
- **Revenue validation**: Conduct short surveys with 5‑10 tool‑share groups; if >60 % would consider paying for unlimited tools, the model is viable.

## Known limitations
- No authentication – data is only as secure as the device.
- No synchronization across devices; each browser instance has its own copy.
- Reminders are only visual when the app is opened; no push or email notifications.
- CSV export does not include images (none are stored).

## Testing checklist
- [ ] Add a new tool → appears in list.
- [ ] Check‑out a tool → status changes to `Checked out to …`.
- [ ] Check‑in → status returns to `Available`.
- [ ] Record maintenance → last action shows the note.
- [ ] Export CSV → file downloads and opens with correct rows.
- [ ] Reload page → data persists.

## Development notes
- All files are plain HTML/CSS/JS, suitable for GitHub Pages.
- No external libraries or trackers are used.
- The app uses `crypto.randomUUID()` for unique IDs (supported in modern browsers).

## Portfolio navigation
- **Previous project**: [Neighbourhood Repair Board](/applications/day-011-neighbourhood-repair-board)
- **Next project**: none (this is the latest entry).

---
*Prototype built by Amala on 2026‑12‑26.*