# SnapCollage

## Overview
SnapCollage is a tiny offline‑first web application that lets community members create a photo collage from images taken at a local event (block party, neighborhood clean‑up, school fair, etc.). All processing happens in the browser; no server, no sign‑up, and no data leaves the device.

## How to use
1. Open `index.html` in a modern browser (Chrome, Edge, Firefox, Safari).  
2. Click **Add Photos** and select up to 9 images from your device.  
3. Drag any thumbnail to reorder the layout.  
4. (Optional) Enter a title for the collage.  
5. Click **Download Collage** – a PNG file will be saved.

## Technical details
- **HTML5**, **CSS3**, **Vanilla JavaScript** – no external libraries.  
- Images are read via `FileReader` and stored as data URLs in memory.  
- Drag‑and‑drop reordering uses native HTML5 DnD events.  
- Collage generation uses a hidden `<canvas>` element; each cell is 300 px square for a predictable output size.  
- All state is transient; refreshing the page clears the current collage, preserving privacy.

## Data & privacy
- No network requests are made.  
- Images are never uploaded; they exist only in the browser memory while the page is open.  
- No cookies or localStorage are used.

## Business hypothesis
- **Freemium model** – free tier allows up to 9 images with a small banner.  
- **Pro upgrade** (future) would remove the banner, increase the grid to 4 × 4, and add background colour selection.  
- Revenue would be tested via a simple PayPal donation button or Stripe Checkout after the prototype gains community interest.

## Known limitations
- Fixed 300 px cell size may produce large PNG files for high‑resolution images.  
- Only one title line is supported.  
- No persistent storage; users must download before leaving the page.

## Testing checklist
- Add fewer than 9 photos → collage downloads correctly.  
- Add more than 9 photos → only the first 9 are accepted.  
- Drag an image to a new position → order updates visually and in the final PNG.  
- Leave title empty → PNG is generated without text.  
- Refresh page → previous images are cleared.

## Launch steps
1. Commit the repository to GitHub.  
2. Enable GitHub Pages (root folder).  
3. Share the URL in local community channels.

---
*This is a prototype intended for demonstration and community feedback. No guarantees are made about production‑grade performance or security.*