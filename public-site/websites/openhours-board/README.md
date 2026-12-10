# OpenHours Board

A simple static website for neighborhoods to publish up‑to‑date opening hours of local businesses.

## Features
- Responsive list of businesses with current hours
- Search by name and filter by category
- Owner edit form that generates a JSON snippet for manual copy‑paste updates (no backend required)
- Data persisted in `localStorage` for offline use

## How to Use
1. Open `index.html` in a browser.
2. Browse the list, use the search box or category dropdown.
3. For owners: click **Owner Edit**, fill the form, and press **Generate JSON**. The JSON appears below – copy it and replace the entry in `localStorage` (or simply keep it; the site saves automatically).
4. The site works fully offline after the first load.

## Development & Testing
- No build step – just serve the folder (e.g., `npx serve`).
- Manual test cases are listed in the `tests` section of the project JSON.
- To reset data, clear browser `localStorage` for the site.

## Business Hypothesis
- **Target**: Residents who need reliable business hours and small independent shop owners.
- **Problem**: Out‑of‑date hours cause missed visits and lost revenue.
- **Solution**: A lightweight, no‑login board that anyone can view and owners can update instantly.
- **Monetization**: Free basic listings; premium highlighted spots for a small monthly fee after a 30‑day free trial.

## Limitations
- Currently data is stored locally; updates are not shared across users.
- No map integration; only text listings.
- No authentication – anyone can edit if they have access to the form.

## Future Improvements
- Remote JSON source for shared updates.
- Map view with OpenStreetMap.
- Simple admin dashboard with password protection.

## License
MIT – free to use and modify.
