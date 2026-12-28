# Neighbourhood Lost & Found Board

## Overview
A static, mobile‑responsive website that lets residents post **lost** or **found** items in their neighbourhood. All data is stored locally in the browser (localStorage) so the site works offline and no personal data leaves the device.

## How to Use
1. Open `index.html` in a browser (or visit the GitHub Pages URL). 
2. Fill the **Create Listing** form – choose Lost/Found, a category, title, description, contact info, and optionally upload a photo.
3. Click **Add Listing**. The item appears in the **Current Listings** grid.
4. Use the filter dropdown to view only certain categories or Lost/Found items.
5. When the owner retrieves the item, click **Mark Resolved** – the entry is removed from the active list and stored in a hidden resolved archive.

## Data Persistence
- Posts are saved in `localStorage` under the key `lf_posts`.
- Resolved items are kept under `lf_resolved` (not displayed but can be exported manually via the browser console).
- Users can export the JSON via `JSON.stringify(localStorage.getItem('lf_posts'))` and import by replacing the value.

## Technical Details
- **HTML5** semantic markup.
- **CSS** custom design with a clear visual hierarchy, responsive grid, and accessible focus states.
- **Vanilla JavaScript** handles form validation, image preview (Base64), CRUD operations, and filtering.
- No external libraries or trackers – all assets are local, making the site safe for GitHub Pages.

## Business Hypothesis
- **Target**: Housing societies, HOA boards, and neighbourhood groups that need a simple, privacy‑first lost‑and‑found tool.
- **Freemium Model**: Core board remains free. Offer a white‑label version (custom domain, branding, optional cloud backup) for societies at a modest subscription.
- **Revenue Validation**: Conduct a pilot with 2‑3 societies; if they opt‑in for branding, price point of $5/month is tested.

## Competitors
| Name | URL | Difference |
|------|-----|------------|
| Nextdoor | (unverified) | Broad social platform, no dedicated lost‑found board, requires account. |
| Facebook Groups | (unverified) | No structured view, noisy feed, privacy concerns. |

## Launch Checklist
- [x] Repository created and GitHub Pages enabled.
- [x] Responsive design tested on mobile, tablet, desktop.
- [x] Accessibility checks: focus outlines, label associations, sufficient contrast.
- [ ] Pilot outreach to local housing societies for feedback.
- [ ] Implement optional JSON export/import UI (future).

## Known Limitations
- Data is only stored locally; switching browsers or devices loses listings.
- No authentication – anyone using the same browser can add/resolve posts.
- No server‑side moderation; misuse is limited to the local device.

## Development
```bash
# Clone the repo
git clone https://github.com/yourusername/neighbourhood-lost-found-board.git
cd neighbourhood-lost-found-board
# Open index.html in a browser
open index.html
```

## License
MIT – you are free to use, modify, and host this project.
