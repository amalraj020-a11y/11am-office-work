# EcoSwap Board – Local Recycling Exchange

## What it is
EcoSwap Board is a **static, offline‑first web board** that lets neighbourhood residents list electronic waste or small appliances they want to give away for recycling or reuse. Neighbours can claim items, and all data is stored locally in the browser (via `localStorage`). No sign‑up, no backend, and it can be hosted for free on GitHub Pages.

---

## Core user flow
1. **Open the site** – the homepage shows three sections: *Add a recyclable item*, *Available Listings*, and *Claimed Items*.
2. **Add an item** – fill the form (title, description, optional image URL) and click **Add Item**. The item appears instantly in the *Available Listings*.
3. **Claim an item** – click **Claim** on any card. The card moves to the *Claimed Items* section.
4. **Data management** – export the current board as a JSON file, import a previously exported file, or reset everything.

All actions persist across page reloads because the data lives in `localStorage`.

---

## Setup & usage
1. Clone or download the repository.
2. Open `index.html` in a browser – the site works without any server.
3. To host on GitHub Pages, push the repo and enable Pages from the repository settings (use the `main` branch root). The site will be available at `https://<username>.github.io/eco-swap-board/`.

---

## Tests (manual)
- **Add item** – after adding, reload the page; the item should still be visible.
- **Claim item** – claim an item, reload; it stays in the *Claimed* list.
- **Export / Import** – export data, clear the board, import the file; the board restores to the exported state.
- **Responsive layout** – shrink the browser width; cards re‑flow into a single column on narrow screens.

---

## Business hypothesis
- **Target customers** – eco‑conscious residents, apartment‑complex managers, local sustainability groups.
- **Monetization** – a **freemium** model where community groups can pay for a branded embed and basic analytics (e.g., number of claims). The free tier remains fully functional for personal use.
- **Revenue test** – run a pilot with two neighbourhood associations and gauge willingness to pay a modest monthly fee for custom branding.

---

## Limitations & future work
- Images are loaded via external URLs; no direct upload.
- Data is only stored locally – switching browsers or devices loses the board unless exported.
- No authentication; anyone using the same browser can edit the board.
- Future improvements: image upload (base64), expiration dates, group admin view with custom branding, optional cloud sync for paid tiers.

---

## License & attribution
The code is written from scratch by the prototype author and released under the MIT License. No third‑party assets are used.
