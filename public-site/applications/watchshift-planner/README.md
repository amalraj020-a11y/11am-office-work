# WatchShift Planner

## Overview
WatchShift Planner is a simple offline‑first web app that lets neighbourhoods create, claim, and track safety‑patrol shifts. All data is stored locally in the browser (localStorage), so the app works without an internet connection and requires no backend.

## Features
- Create a shift with date, time, and location.
- Claim a shift – once claimed it is marked as completed.
- Calendar‑style list of upcoming shifts, sorted chronologically.
- Badge system that awards a badge for 5, 10, and 20 completed shifts.
- Data persists across page reloads and works offline.

## Getting Started
1. Clone or download the repository.
2. Open `index.html` in any modern browser.
3. Use the **Create Shift** form to add a shift.
4. Click **Claim** to mark a shift as done; badges appear automatically.

## Testing Manual Scenarios
- **Add Shift**: Fill all fields and submit. The new shift appears in the list.
- **Validation**: Submit with an empty field – an error message is shown and the shift is not added.
- **Persistence**: Refresh the page; added shifts and earned badges remain.
- **Badge Unlock**: Claim 5 shifts; the "5 Shifts Completed" badge appears.

## Business Hypothesis
- **Target customers**: Small neighbourhoods, HOAs, apartment complexes that organise informal safety patrols.
- **Problem**: Lack of a dedicated, easy‑to‑use tool for scheduling and tracking volunteer patrols.
- **Solution**: A free, zero‑install web app that runs on any device and stores data locally.
- **Monetization**: Free core functionality; optional one‑time purchase of premium badge designs and a CSV export of participation data.
- **Competitors**: Nextdoor Safety Groups, VolunteerMatch – both are broader platforms without focused shift management.

## Limitations
- Data is stored only in the user’s browser; switching devices or clearing storage will lose data.
- No authentication – anyone with access to the page can edit shifts.
- No server‑side notifications or email reminders.

## Future Improvements
- Add optional email reminders (via `mailto:` links).
- Support multiple neighbourhood profiles.
- Enable CSV export for community reports.
- Add a lightweight service worker for true offline caching.

## License
MIT – free for personal and community use.
