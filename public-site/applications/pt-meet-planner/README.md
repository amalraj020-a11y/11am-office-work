# PT Meet Planner
A simple offline‑first web app for scheduling parent‑teacher meetings.

## Features
- Teachers create 15‑30 minute slots.
- Parents claim a slot by entering their name.
- Automatic conflict handling – claimed slots disappear from the list.
- Data persisted in `localStorage` for offline use.
- Export confirmed meetings as CSV.

## How to Use
1. Open `index.html` in a browser.
2. **Teacher section**: select date, time, duration and click *Add Slot*.
3. **Parent section**: enter your name, pick an available slot, and click *Claim Slot*.
4. Confirmed meetings appear in the table below.
5. Click *Export CSV* to download a spreadsheet of all meetings.

## Development & Testing
- No build step – just static files hosted on GitHub Pages.
- Manual test scenarios are listed in the `tests` field of the project JSON.
- To reset data, clear the browser’s local storage for the site.

## Business Hypothesis
- **Target**: K‑12 schools and PTAs.
- **Monetization**: Freemium – free core features, paid branding & email reminders.
- **Pricing**: $5/teacher/month (hypothetical).

## Limitations
- No user authentication – data is per‑browser.
- Email reminders are not implemented in the prototype.
- Works best on modern browsers with `localStorage` support.

## License
MIT – feel free to fork and adapt for your school.
