# CompostDrop Scheduler

## Overview
CompostDrop Scheduler is a simple static web app that helps neighbourhoods organise **community compost drop points**. Residents can view upcoming drop events, reserve a slot (capacity‑limited), and organizers can add events, delete them, and export/import data. All data is stored in the browser’s `localStorage`, making the app offline‑first and free to host on GitHub Pages.

## Features
- Calendar‑like list of upcoming compost drops
- Capacity‑based reservation system
- Organizer mode for creating and deleting events
- Export / Import JSON data for backup or sharing with other organisers
- Responsive design – works on mobile phones and desktops
- No external dependencies, no trackers, no backend.

## Installation / Usage
1. Fork or clone the repository.
2. Ensure the four files (`index.html`, `styles.css`, `app.js`, `README.md`) are in the root.
3. Push to a GitHub repository and enable GitHub Pages (source: `main` branch, root folder).
4. Visit the published URL.
5. Click **Organizer Mode** to add a drop event (date, time, capacity).
6. Residents can reserve a slot by clicking **Reserve Slot** and entering their name.
7. Organisers can export the data file and later import it to restore the schedule.

## Testing (Manual)
- **Add Event**: In Organizer Mode, fill the form and submit. The event appears in the list.
- **Reserve Slot**: As a resident, click *Reserve Slot*, enter a name, and see the reserved count increase.
- **Capacity Limit**: After reaching capacity, the button changes to *Full*.
- **Persistence**: Reload the page; events and reservations persist.
- **Export/Import**: Export data, clear browser storage (`localStorage.clear()`), then import the file. All events should re‑appear.

## Business Hypothesis
- **Target customers**: Eco‑conscious households, community garden groups, municipal waste programs.
- **Problem**: Lack of easy scheduling leads to waste overflow and low participation.
- **Differentiator**: Offline‑first, no sign‑up required, simple slot reservation.
- **Monetization**: Free basic version for a single location. Offer a premium organizer dashboard (multiple locations, branding, email reminders) on a modest subscription.
- **Operating costs**: Zero while hosted on GitHub Pages.
- **Launch plan**: Share in local neighbourhood Facebook groups, community garden newsletters, and municipal sustainability portals. Collect feedback, then iterate.

## Limitations
- Data is stored locally; switching browsers or devices loses information unless exported/imported.
- No authentication – anyone with access to the page can toggle Organizer Mode.
- No automatic reminders – future premium version may add email notifications via a third‑party service.

---
*This project is a prototype intended for educational and community use only.*