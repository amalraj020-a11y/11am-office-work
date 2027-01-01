# Pet Waste Patrol Scheduler

## Overview
Pet Waste Patrol Scheduler is a lightweight, offline‑first web app that helps neighbourhoods organize volunteer routes for picking up pet waste. All data is stored locally in the browser (via `localStorage`) and can be exported/imported as JSON for sharing with community groups.

## Features
- **Create routes** – give each route a name and a day of the week.
- **Schedule a reminder** – uses the Web Notification API (demo schedules 5 seconds later; replace with real scheduling logic in production).
- **Log completed pickups** – records timestamps for each completed run.
- **Export / Import** – backup your routes or share them with an HOA board.
- **Responsive design** – works on phones, tablets, and desktops.

## Getting Started
1. Clone the repository or download the files.
2. Open `index.html` in any modern browser.
3. Click **Add Route** to create your first patrol.
4. Use **Start** to test the notification (you will be asked for permission).
5. Click **Log Done** after a pickup to record the date.
6. Export your data with **Export JSON** or import a previously saved file.

## Data & Privacy
- All data stays in the user's browser; nothing is sent to a server.
- Exported JSON contains only route names, days, and timestamps.
- Users can clear all data by clearing browser storage.

## Limitations
- Notification scheduling is a simple demo (5 seconds delay). Real recurring reminders would require a service worker or external scheduler.
- No multi‑user sync; sharing requires manual export/import.
- No authentication – anyone with access to the device can edit routes.

## Business Hypothesis
- **Target customers**: neighbourhood associations, pet‑owner clubs, community volunteers.
- **Monetization**: free core features; premium sync/branding for HOA groups (freemium model).
- **Operating costs**: zero for the prototype (GitHub Pages).

## Testing Checklist
- [ ] Adding a route shows it in the list.
- [ ] Starting a route triggers a browser notification after permission.
- [ ] Logging a pickup records a timestamp and persists after reload.
- [ ] Export creates a downloadable JSON file.
- [ ] Import restores previously exported routes.

## Launch Plan
1. Push the repo to GitHub and enable GitHub Pages.
2. Share the URL on local community WhatsApp groups and HOA newsletters.
3. Collect feedback and iterate on scheduling and sync features.

---

© 2027 Amala Labs – Prototype. Not a production‑ready service.
