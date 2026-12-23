# PetFeeder Reminder

## What it is
A tiny offline‑first web app that helps pet owners keep track of daily feeding times. All data lives in the browser’s `localStorage`; no sign‑up or server is required.

## How to use
1. Open `index.html` in a browser (or visit the GitHub Pages URL after deployment).
2. Click **Add Pet**, fill the name (and optional photo URL) and submit.
3. Immediately after adding a pet you are prompted to create a feeding time for **today**. Choose a time and press **Add Feeding**.
4. The main screen shows “Today's Feedings”. Tap **Done** when you have fed the pet – the entry turns green and disappears from the pending list.
5. To back up your data, click the **Settings** link in the header – a JSON file will be downloaded. You can later clear the browser storage and import the file by replacing the content of `petfeeder-backup.json` and re‑loading the page (the app reads the file on load automatically).

## Technical details
- **HTML5**, **CSS3**, and **vanilla JavaScript** only – works on any modern browser.
- Data model stored under `localStorage` key `petfeeder-db`.
- Responsive layout works on phones, tablets, and desktops.
- No external dependencies, no trackers.

## Business hypothesis
- **Target**: Urban pet owners with 1‑3 pets.
- **Freemium model**: Free tier supports up to 3 pets; premium (planned) unlocks unlimited pets, custom reminder sounds, and optional cloud backup.
- **Pricing hypothesis**: $1.99 per month will be attractive to owners who already spend on pet‑care apps.

## Known limitations
- No push notifications – users must open the app to see pending feedings.
- Only daily repeat for the current day; future days are not scheduled (can be added in a later version).
- Export/import is manual; no automatic cloud sync.

## Testing checklist
- Add a pet, create a feeding, reload page – data persists.
- Mark a feeding as done – it disappears from the pending list.
- Export data, clear browser storage, import the JSON – the pet and feeding reappear.

## Launch steps
1. Push the repository to GitHub.
2. Enable GitHub Pages (root folder).
3. Share the live URL in pet‑owner community groups.
4. Collect feedback via the linked Google Form (add your own link in the app if desired).

---
*This is a prototype built for educational purposes. No real‑money transactions or user authentication are implemented.*