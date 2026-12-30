# BookSwap Hub

## Overview
BookSwap Hub is a static, offline‑first web application that lets neighbourhood residents list physical books they are willing to lend, browse nearby offers, request a swap, and schedule a pickup date. All data is stored in the browser’s `localStorage`, so the app works without any server and can be hosted for free on GitHub Pages.

## How to Use
1. Open `index.html` in a modern browser (desktop or mobile).
2. **Add a Book** – Fill the form with title, author, and optional cover image URL. The book appears in *My Books* and the public *Available Books* list.
3. **Request a Book** – Click *Request* on any listed book, enter your name and a proposed pickup date. The request shows up in the owner’s *Incoming Requests* and your own *My Requests*.
4. **Accept/Decline** – As the owner, click *Accept* or *Decline*. The request status updates for both parties.
5. **Remove a Book** – In *My Books* click *Remove* to delete it from your list and the catalog.

All interactions are saved in `localStorage`. Refreshing the page retains your data.

## Technical Details
- **HTML** – Semantic structure with sections for each workflow.
- **CSS** – Custom stylesheet providing a clean, responsive layout, accessible focus states, and visual hierarchy.
- **JavaScript** – Vanilla ES6 module handling data persistence, UI rendering, and user interactions. No external libraries.
- **Persistence** – Uses `localStorage` under the key `bookswap-data`. Data can be cleared via browser settings.

## Business Hypothesis
| Aspect | Detail |
|--------|--------|
| **Target Customer** | Residents of apartments, co‑living spaces, or community centres who have physical books to share. |
| **Problem** | Books sit idle because there is no simple way to coordinate local swaps. |
| **Solution** | A lightweight app that lists books, enables requests, and schedules pickups without accounts or fees. |
| **Differentiator** | Fully offline‑first, no sign‑up, hyper‑local focus, and zero cost. |
| **Monetization** | Freemium – core features stay free; premium adds optional cloud sync and custom themes. |
| **Revenue Hypothesis** | 5‑10% of active users will pay $2‑$5 per month for cross‑device sync after a 2‑month free trial. |

## Limitations
- Data is confined to a single browser/device. No real‑time sync.
- No authentication – anyone with access to the device can modify data.
- No verification of user identities; trust is based on neighbourhood familiarity.

## Testing Checklist
- [ ] Add a book → appears in *My Books* and *Available Books*.
- [ ] Open the app in a second browser (or incognito) → the catalog shows the added book.
- [ ] Request the book → request appears in owner’s *Incoming Requests* and requester’s *My Requests*.
- [ ] Owner accepts → status updates to *Accepted* with date shown to requester.
- [ ] Decline → status updates to *Declined*.
- [ ] Remove a book → disappears from all lists.
- [ ] Refresh page → all data persists.

## Deployment
1. Create a GitHub repository (e.g., `yourusername/bookswap-hub`).
2. Commit the four files (`index.html`, `styles.css`, `app.js`, `README.md`).
3. Enable **GitHub Pages** from the repository settings, selecting the `main` branch root.
4. The site will be available at `https://yourusername.github.io/bookswap-hub/`.

## Future Improvements
- Image upload support (base64) for book covers.
- Export/Import JSON backup for data portability.
- Optional premium cloud sync using a low‑cost storage API.
- Notification of new requests via the Web Notifications API.

---
*This prototype is provided as‑is for demonstration purposes. It has not undergone formal security or accessibility audits.*