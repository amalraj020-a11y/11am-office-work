# Workshop Hub
A simple, offline‑first web app for community members to create and RSVP to local skill‑share workshops.

## Features
- Host creates a workshop with title, description, date, time, location and capacity.
- All upcoming workshops are listed in chronological order.
- Visitors can RSVP; the button disables when the workshop is full.
- Data is stored in the browser’s **localStorage**, so no server is required.
- Responsive design works on phones, tablets and desktops.
- Keyboard‑accessible forms and navigation.

## How to Use
1. Open `index.html` in a browser (or deploy to GitHub Pages). 
2. Click **Create Workshop** to add a new event. All fields are required.
3. After saving, the app returns to the **Upcoming Workshops** view.
4. Click **RSVP** on any workshop to claim a seat. The seat count updates instantly.
5. Data persists across page reloads on the same device. Clearing browser storage removes all workshops.

## Testing Scenarios
- **Empty state**: Open the app on a fresh browser. The list should show *"No workshops scheduled yet"*.
- **Capacity limit**: Create a workshop with *Max Participants* = 2. RSVP twice; the third RSVP button must be disabled and display "Full".
- **Persistence**: Refresh the page after RSVPing; the seat count should remain.

## Business Hypothesis
- **Target customers**: Neighborhood hobby clubs, community centers, local artists.
- **Problem**: Lack of a quick, free tool to schedule and manage small workshops.
- **Differentiator**: No accounts, no fees, works offline, simple shareable URL.
- **Monetization**: Free tier for a single host (up to 20 workshops). A paid *Pro* upgrade could allow multiple hosts, custom branding, and CSV export for $4.99/month.
- **Operating costs**: Zero – hosted on GitHub Pages.
- **Launch plan**: Publish to GitHub Pages, share the link in local newsletters and community bulletin boards, collect feedback via a short Google Form, iterate for 3 months.

## Limitations
- Data is stored only in the user's browser; it does not sync across devices.
- No authentication – anyone with access to the device can edit or delete workshops.
- The free version limits to a single host and 20 workshops (enforced manually in future upgrades).

## Development
- **Tech stack**: HTML5, CSS3, vanilla JavaScript (ES6).
- **File structure**:
  - `index.html` – markup and navigation.
  - `styles.css` – responsive styling.
  - `app.js` – all interactive logic and localStorage handling.

Feel free to fork, improve, or contribute!
