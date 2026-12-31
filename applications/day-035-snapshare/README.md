# SnapShare – Neighborhood Event Photo Album

## What it is
SnapShare is a **static, offline‑first web app** that lets anyone create a private photo album for a local event. All photos are stored locally in the browser using IndexedDB, so no server or login is required. Users can share the page URL (hash‑based) with attendees, who can add their own pictures. The whole album can be exported as a ZIP file for backup or printing.

## How to use
1. Open `index.html` in a browser (or visit the GitHub Pages URL).  
2. Enter an album title and click **Create Album**.  
3. Copy the generated share link and send it to event participants.  
4. Participants open the link, choose photos, and click **Upload**.  
5. All uploaded images appear in the responsive gallery.  
6. When the event is over, click **Export All as ZIP** to download a single archive of all photos.  
7. Use **Clear Album** to delete everything (local only).

## Technical details
- **HTML5**, **CSS3**, **Vanilla JavaScript** – no build step, works on GitHub Pages.
- **IndexedDB** stores images as binary blobs; data never leaves the device.
- **JSZip** (loaded from a CDN at export time) creates the downloadable ZIP.
- Responsive layout using CSS Grid; accessible focus states and sufficient colour contrast.
- All interactions are keyboard‑friendly.

## Data & privacy
- Photos are kept **only in the browser** of the device that uploaded them.  
- Sharing the URL does **not** expose any data to a server; it merely points the other browser to the same local storage key (the hash).  
- Users can clear the album at any time; there is no remote backup.

## Limitations
- Because storage is local, the album is only available on devices that have accessed it.  
- Maximum free‑tier size is limited by the browser’s IndexedDB quota (usually several hundred MB).  
- No password protection yet – anyone with the link can add photos.

## Business hypothesis
- **Target customers**: community organizers, PTA groups, neighborhood associations.
- **Monetization**: freemium – free tier allows up to 50 photos per album; a paid subscription ($2.99 / month) would unlock unlimited photos and optional cloud backup via a low‑cost storage API.
- **Revenue test**: run a pilot with three local events, offer the paid tier to one organizer, and measure conversion.

## Launch checklist
- [x] Repository created and GitHub Pages enabled.  
- [x] Basic UI tested on desktop and mobile browsers.  
- [ ] Collect feedback from three real events (next 30 days).  
- [ ] Iterate on password protection and cloud backup if paid tier is pursued.

## Known competitors
| Name | Difference |
|------|------------|
| Google Photos shared album | Requires Google account; data stored in the cloud; no offline mode |
| Dropbox shared folder | Paid storage tiers; external login; not tailored for quick event photo collection |

## Navigation (for portfolio hub)
- **Previous project**: `/applications/day-031-eventsplit`
- **Next project**: `/applications/day-032-walkbuddy-planner`

---
*This is a prototype built for demonstration purposes only. No guarantee of production‑ready quality or security has been performed.*