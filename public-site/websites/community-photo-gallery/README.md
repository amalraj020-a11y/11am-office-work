# Community Photo Gallery

## What it is
A static, offline‑first website that lets neighborhood residents upload, view, and delete photos from local events. All images are stored in the browser’s **localStorage** – there is no server, no login, and no data leaves the device.

## How to use
1. Open `index.html` in a modern browser (desktop or mobile).  
2. Click the **file** input and select one or more images.  
3. The photos appear instantly in the gallery.  
4. Click the ✕ button on any thumbnail to delete it.  
5. Use **Clear All Photos** to wipe the entire local gallery (confirmation required).  
6. Refresh the page – your photos persist because they are saved in `localStorage`.

## Features
- Multiple image upload via native file picker.
- Responsive masonry‑style grid that adapts from one column on phones to many columns on wide screens.
- Local storage persistence; works without internet.
- Simple delete per‑image and a “clear all” safety button.
- Accessible focus states and keyboard‑operable delete buttons.
- Empty‑state message guiding first‑time users.

## Business hypothesis
- **Freemium model** – core gallery stays free.  When users exceed ~20 MB of stored images, a “Pro” upgrade could offer optional cloud‑backup (e.g., Dropbox API) for a small monthly fee.  This is untested; the free tier already provides value for most small neighborhoods.

## Data & privacy
- Images are never uploaded; they remain **only** in the user’s browser storage.
- Clearing the browser data or using the *Clear All* button removes the images permanently.
- No personal identifiers are collected.

## Known limitations
- Storage quota depends on the browser (typically 5‑10 MB per origin).  Large galleries will hit this limit; the UI will still accept uploads but they may be silently dropped by the browser.
- No cross‑device sync – each device has its own independent gallery.
- No authentication; anyone with access to the URL can view the gallery on that device.

## Testing checklist
- Upload several photos → they appear.
- Refresh page → photos persist.
- Delete a photo → it disappears and is removed from storage.
- Resize window → layout reflows.
- Use keyboard (Tab) → delete buttons receive focus and can be activated with Enter/Space.

## Launch steps
1. Commit the repo to GitHub.
2. Enable GitHub Pages (root folder) – URL will be `https://<username>.github.io/<repo>/`.
3. Share the link in local community channels (WhatsApp, flyers, HOA newsletter).
4. Collect feedback and iterate.

## Navigation
- The footer contains a link back to the portfolio hub (`/`).  When added to a larger collection, previous/next project links can be inserted there.

---
*This is a prototype. Real‑world deployment should include thorough cross‑browser testing and accessibility audits.*