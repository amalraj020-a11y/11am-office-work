# FenceFix Board
A lightweight, offline‑first web app for neighborhoods to post fence‑repair requests and coordinate local volunteers.

## How it works
1. **Post a request** – Fill the form with your name, description, optional tools and a photo. The request appears in the *Open* list.
2. **Volunteer** – Click **Claim** on an open card, enter your name, and the card moves to *In Progress* showing the volunteer.
3. **Complete** – When the repair is done, the volunteer clicks **Mark Completed** and the card moves to *Completed*.
4. **Data persistence** – All cards are saved in `localStorage`, so they survive page reloads and work offline.
5. **Backup** – Use **Export JSON** to download your data, **Import JSON** to restore, or **Clear All Data** to start fresh.

## Running locally / Deploying
1. Clone or download the repository.
2. Open `index.html` in a browser – no server required.
3. To host on GitHub Pages, push the repo and enable Pages from the repo settings (root folder).

## Tested manually
- Adding, claiming, completing requests.
- Photo upload preview.
- Data persists after refresh.
- Export / Import JSON round‑trip.
- Responsive layout on mobile and desktop.

## Business hypothesis
- **Target customers**: Homeowners, handy‑people, and HOA boards.
- **Problem**: Finding trusted local help for fence repairs is fragmented.
- **Solution**: A free, simple board that lives on a static site.
- **Monetization**: Freemium – free core features; paid premium badge for featured listings or a small monthly fee for community associations wanting custom branding and basic analytics.
- **Competitors**: Nextdoor (general social), TaskRabbit (paid marketplace).
- **Revenue hypothesis**: 5% of active HOA boards will purchase a $5/month badge after 3 months of free use.

## Limitations
- No real authentication – anyone with access to the device can edit data.
- Data is stored only in the browser; clearing site data erases everything.
- No server‑side notifications or email integration.
- Works best for small neighborhoods (tens of requests); large datasets may impact performance.

## Future improvements
- Add optional email `mailto:` links for volunteers.
- Admin view with password protection for HOA branding.
- Map integration using open‑source tiles to locate requests.

## Navigation
- **← Portfolio Home** – returns to the main catalog.
- **Previous** – links to the Neighborhood Sports League Board prototype.
- **Next** – not available (last project).

---
*Prototype built by Amala, 2026‑12‑29. Hosted on GitHub Pages – free tier costs ₹0.*