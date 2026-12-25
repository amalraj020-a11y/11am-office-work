# BookClub Planner

**A simple, offline‑first web app for neighborhood book clubs**

## What it does
- Create a shared reading list.
- Schedule meeting dates/times.
- Mark attendance and add short discussion notes.
- All data is stored locally in the browser (localStorage).
- Export your data as JSON and import it back later.

## How to use
1. Open `index.html` in a modern browser (desktop or mobile).
2. **Reading List** – type a book title and press *Add Book*. Click the ✕ button to remove.
3. **Meetings** – pick a date and time, then *Schedule*. For each meeting you can:
   - *Mark Attended* (once attended the button disables).
   - *Add Note* – a prompt lets you type a brief comment.
   - Delete the meeting with ✕.
4. **Backup** – click *Export JSON* to download your data. Use *Import JSON* to restore a previously exported file.

## Technical notes
- **No server** – the app runs entirely client‑side, perfect for GitHub Pages.
- **Persistence** – data lives in `localStorage` under the key `bookclub-data`.
- **Responsive** – layout adapts to phones, tablets, and desktops.
- **Accessibility** – inputs have `aria-label`s, focus states are visible, and button text is clear.

## Business hypothesis
- **Target**: Local book clubs, library reading groups, community centers.
- **Monetization**: Free core features; a paid “Pro” tier would add optional cloud sync (e.g., via a simple serverless endpoint) for $2.99/month.
- **Revenue**: Test conversion after 100 active clubs adopt the free version.

## Limitations
- Data is only on the device; clearing browser data will erase it.
- No multi‑user collaboration – each user maintains their own copy.
- Import/export is manual; no automatic backup.

## Development & testing
- Clone the repo, open `index.html` locally.
- **Manual test cases**:
  1. Add a book, schedule a meeting, mark attendance, add a note, refresh – everything persists.
  2. Export, then *Clear Site Data* in browser dev tools, import the JSON file – the previous state restores.
- Tested on Chrome, Firefox, and Safari on desktop and Android.

## Launch checklist
- [x] Repository created with GitHub Pages enabled.
- [x] Basic SEO meta tags added.
- [x] README updated with usage and business notes.
- [ ] Collect feedback from two local clubs and iterate.

---

*This is a prototype. No guarantees of production‑grade stability or security are made.*