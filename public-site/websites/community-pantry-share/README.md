# Community Pantry Share

## Overview
Community Pantry Share is a **static, privacy‑first website** that lets neighbors list surplus non‑perishable food items and arrange local pick‑ups using QR‑code contact information. All data lives in the browser’s `localStorage`; users can export and import JSON backups.

## How to Use (on GitHub Pages)
1. Open `index.html` in a browser (or visit the deployed GitHub Pages URL).  
2. **Post an item** – fill the form (title, quantity, category, optional description) and click **Add Item**.  
3. The item appears in the **Available Items** list.  
4. Click **QR** to open a generated QR code that links to a pre‑filled email (replace with your own contact method).  
5. Use **Show Nearby** to filter items within ~5 km of your current location (browser will ask for permission).  
6. **Export Data** downloads a `pantry-data.json` file you can store safely.  
7. **Import Data** restores a previously exported file.

## Technical Details
- **HTML** – semantic structure with accessible labels and focusable controls.
- **CSS** – custom design, responsive layout, color contrast meeting WCAG AA.
- **JavaScript** – vanilla ES6, localStorage persistence, geolocation, QR‑code generation via external free image service (no script loading).
- No build step; can be hosted directly on GitHub Pages.

## Business Hypothesis
| Aspect | Details |
|---|---|
| **Target customers** | Residents of low‑income urban blocks, community organizers, local food‑banks. |
| **Problem** | Surplus pantry items go unused; people in need lack a simple way to discover them. |
| **Solution** | Hyper‑local board with QR contact, no login, privacy‑first data handling. |
| **Monetization** | Freemium – free tier limits to 10 active listings per user; paid tier removes limit and adds custom branding for community groups. |
| **Revenue hypothesis** | Small monthly fee (≈ $2) for groups that need unlimited listings and branding. |
| **Operating costs** | Zero for the prototype (GitHub Pages free). |
| **Launch plan** | Deploy to GitHub Pages, distribute flyer QR codes at community centers, gather feedback via a short Google Form. |

## Known Limitations
- Data is stored only in the browser; clearing storage removes all listings.
- QR codes use a third‑party image service; if the service is unavailable, QR images will not load.
- No authentication – users can edit any of their own listings only; there is no moderation system.
- Geolocation filter works only if the user grants permission and the device provides accurate coordinates.

## Testing Checklist
- **Add Item** – after submission, the item persists after page reload.
- **Remove Item** – clicking *Remove* deletes the entry and updates storage.
- **Location Filter** – clicking *Show Nearby* shows only items within 5 km.
- **Export / Import** – exported JSON can be re‑imported, restoring the list.
- **Responsive** – layout adapts to mobile widths (≤ 600 px).
- **Accessibility** – all interactive elements reachable via keyboard (Tab/Enter).

## Navigation
- Back to portfolio hub: `../index.html`
- No previous/next project links needed for this isolated prototype.

---
*This is a prototype and not a production‑ready service. All functionality is client‑side only.*