# Neighborhood Tool Lending Board

## Overview
A simple static website that lets a neighborhood or apartment complex manage a shared tool collection. Users can add tools, mark them as borrowed or returned, and see the current status. All data is stored locally in the browser using `localStorage`, so no server or database is required.

## Features
- Add a tool with name, description and optional image URL.
- View a list of all tools with their current status.
- Borrow or return a tool with a single click.
- Data persists across page reloads for the same browser.
- Fully responsive layout works on phones, tablets and desktops.

## Files
- `index.html` – markup and structure.
- `styles.css` – responsive styling.
- `app.js` – all interactive logic and localStorage handling.
- `README.md` – this documentation.

## Usage
1. Open `index.html` in a browser (or host on GitHub Pages).
2. Fill in the **Add a Tool** form and click **Add Tool**.
3. The tool appears in the list. Click **Borrow** to mark it as borrowed; the button changes to **Return**.
4. All changes are saved automatically.

## Testing
- **Add validation**: Try submitting the form without a name – an alert should appear.
- **Persistence**: Add a tool, mark it borrowed, then reload the page – the status should remain.
- **Responsive**: Resize the browser window; the layout should adapt without breaking.

## Business Hypothesis
Targeting small residential groups that already have a physical tool shed but lack a digital way to coordinate usage. The free version covers all core needs. A future premium tier could sync data across devices via a low‑cost cloud key‑value store, enabling multiple households to share the same board.

## Limitations
- Data is stored per browser; switching devices loses the list unless a sync feature is added.
- No authentication – anyone with access to the page can modify the list.
- Image URLs are not validated beyond basic URL format.

## Deployment
1. Create a new GitHub repository.
2. Add the four files.
3. Enable GitHub Pages from the repository settings (use the `main` branch root).
4. Share the generated URL with your community.
