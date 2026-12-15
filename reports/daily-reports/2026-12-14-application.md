# 2026-12-14 — ChallengeBoard

- **Mission:** application
- **Project:** `applications/day-022-challengeboard`
- **Deployment:** attempted only after validation

## Problem

Community clubs and hobby groups often run friendly skill challenges (e.g., reading marathons, coding sprints, fitness contests) but lack a simple way to create a challenge, add participants, log scores, and view a live leaderboard, forcing them to use spreadsheets or manual tallying.

## Solution

ChallengeBoard is an offline‑first web app that lets a group organizer create a named challenge, add participants, record scores per round, and instantly see a ranked leaderboard. All data lives in the browser’s localStorage, so no server is needed and the app works on any device via GitHub Pages.

## Target customers

- local hobby clubs
- community sports groups
- neighbourhood book clubs
- small fitness circles

## Features completed

- Create a named challenge
- Add / remove participants
- Record a numeric score for any participant each round
- Automatic total and rank calculation
- Responsive design for phone and desktop
- Data persisted in localStorage with export / reset options

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- TeamSnap: TeamSnap is a full‑featured sports management platform with paid plans and server‑side accounts; ChallengeBoard is free, zero‑setup, and stores data locally for privacy. (no URL; human verification required)
- Google Sheets: Spreadsheets require manual formula setup and internet; ChallengeBoard provides a ready UI, offline capability, and automatic ranking. (https://docs.google.com/spreadsheets; human verification required)

## Test scenarios

- Open the app, click "Create Challenge", enter a name, add three participants, record scores for two rounds, and verify the leaderboard updates and totals are correct.
- Refresh the page and confirm all data persists.
- Click "Export JSON" and ensure a downloadable file contains the current state.
- Click "Reset Data" and verify the app returns to the initial empty state.

## Next improvements

- Add optional cloud sync via a simple REST endpoint
- Support image avatars for participants
- Allow multiple simultaneous challenges

> Market and competitor statements are model-generated research leads requiring human verification.
