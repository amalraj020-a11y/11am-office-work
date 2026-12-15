# ChallengeBoard

## Overview
ChallengeBoard is a tiny offline‑first web app that lets community groups create a named challenge, add participants, record scores round‑by‑round, and instantly view a ranked leaderboard. All data is saved in the browser’s **localStorage**, so there is no backend, no login, and no external dependencies. The app is fully responsive and works on phones, tablets, and desktops.

## How to use
1. Open `index.html` (or visit the GitHub Pages URL after deployment).
2. **Create a Challenge** – enter a name and click *Create*.
3. **Add Participants** – type a name in the *Add name* field and press *Add*.
4. **Record Scores** – select a participant, enter a numeric score, and click *Add Score*.
5. The **Leaderboard** updates automatically showing rank, name, and total points.
6. Use **Export JSON** to download the current state or **Reset Data** to start over.

All interactions are saved instantly; reloading the page restores the challenge.

## Business hypothesis
- **Target customers**: local hobby clubs, community sports groups, book clubs, fitness circles.
- **Problem**: Existing solutions rely on spreadsheets, manual tallying, or paid platforms.
- **Differentiator**: Free, zero‑setup, privacy‑first (data never leaves the device).
- **Monetization**: A future “Pro” tier could offer optional cloud backup and custom branding for clubs willing to pay a small subscription.

## Technical details
- **Tech stack**: Plain HTML5, CSS3, and vanilla JavaScript (no build step).
- **Data storage**: `localStorage` under key `challengeboard-data`. Exported as JSON for manual backup.
- **Responsive design**: Flexbox layout adapts to narrow screens.
- **Accessibility**: All interactive elements are keyboard accessible; focus styles are provided by the browser.
- **Limitations**: Data is limited to the current browser/device. No multi‑user sync.

## Testing checklist
- Create a challenge, add participants, record multiple scores – leaderboard reflects totals correctly.
- Refresh the page – data persists.
- Export JSON – open the file and verify it contains the challenge data.
- Click *Reset Data* – confirm the app returns to the initial empty state.

## Known limitations
- No multi‑device synchronization (future Pro feature).
- No authentication – anyone with access to the device can modify data.
- Large numbers of participants may affect performance (unlikely for community use).

## Deployment
1. Push the repository to GitHub.
2. Enable *GitHub Pages* on the `main` branch.
3. The app will be available at `https://<username>.github.io/<repo>/`.

## Navigation
- Back to portfolio hub: `[← Portfolio Hub](/index.html)` (adjust path as needed).
- No previous/next project links are required for this standalone prototype.
