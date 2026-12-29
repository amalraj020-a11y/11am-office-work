# WalkBuddy Planner

## Overview
WalkBuddy Planner is a simple offline‑first web application that helps urban pet owners create and share recurring walk routes with trusted neighbors. All data is stored locally in the browser (localStorage) with optional JSON export/import for backup.

## How to Use
1. Open `index.html` in a modern browser (Chrome, Edge, Firefox, Safari). No server is required.
2. Fill in the **Create New Route** form and click **Add Route**.
3. The route appears in **Your Routes**. You can:
   - **Mark Done** – records completion and lets you add a short note.
   - **Delete** – removes the route.
4. Use **Export Data** to download a `walkbuddy-data.json` file.
5. Use **Import Data** to restore a previously exported file (overwrites current data).

## Data Persistence
- All routes are saved in `localStorage` under the key `walkbuddy_routes`.
- Export/Import provides a manual backup mechanism.
- No external servers or APIs are used; the app works fully offline.

## Tested Scenarios
- Adding, completing, and deleting routes persists across page reloads.
- Exported JSON can be re‑imported to restore the exact state.
- Responsive layout works on phones (≤600px) and desktops.

## Business Hypothesis
- **Target customers**: Apartment‑complex residents and neighborhood pet‑owner groups.
- **Problem**: Coordinating walks with neighbors is currently done via ad‑hoc chats.
- **Solution**: A free, privacy‑first tool that lives in the browser.
- **Monetization**: Offer an optional premium add‑on for automatic cloud backup and custom route colors at $2.99/month.
- **Competitors**: Rover, Wag! – both charge per walk and require external accounts.

## Limitations
- No real authentication; trust is based on sharing a simple code manually.
- No map integration (future improvement). 
- Data is only as safe as the browser’s localStorage; clearing browser data will erase it.

## Launch Checklist
- [x] Repository created on GitHub.
- [x] GitHub Pages enabled (root folder). 
- [ ] Share link in local pet‑owner community groups.
- [ ] Collect feedback for premium feature interest.

## Next Improvements
- Add static map thumbnails using OpenStreetMap tiles (offline fallback).
- Implement email reminders via `mailto:` links.
- Provide a simple QR‑code generator for sharing route codes.

---

**Portfolio navigation**: This project sits between `applications/day-030-toolcare-tracker` (previous) and `applications/day-032-eventsplit` (next).