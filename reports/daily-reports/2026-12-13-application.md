# 2026-12-13 — GatherSplit

- **Mission:** application
- **Project:** `applications/day-021-gather-split`
- **Deployment:** attempted only after validation

## Problem

Neighbors and small community groups often organize potlucks, garage sales, or hobby meetups but lack a simple way to record shared expenses and fairly split costs, leading to awkward money handling and disputes.

## Solution

GatherSplit is an offline‑first web app that lets users create an event, add participants, log expenses, assign who paid, and automatically calculate each person’s share. All data stays in the browser (localStorage) and can be exported as JSON for backup.

## Target customers

- Neighborhood groups
- Community club organizers
- Friends planning small gatherings

## Features completed

- Create an event with a name and date
- Add participants (name only)
- Log expenses (description, amount, payer)
- Automatic equal split calculation
- View per‑person balance (who owes or is owed)
- Export / import JSON backup
- Responsive design for phone and desktop

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- Splitwise: GatherSplit is completely offline, no accounts, no ads, and tailored for tiny local events. (no URL; human verification required)
- Settle Up: No mobile‑only experience; runs on any static host and stores data locally. (no URL; human verification required)

## Test scenarios

- Create an event, add 3 participants, log two expenses (Alice pays $30, Bob pays $15). Expected: Alice is owed $10, Bob owes $5, Charlie owes $5.
- Export data, clear browser storage, import the same JSON. Expected: All participants, expenses, and balances reappear exactly.

## Next improvements

- Add custom split percentages per expense
- Enable optional cloud backup via a free Firebase free tier
- Add QR code sharing of event data for quick import on another device

> Market and competitor statements are model-generated research leads requiring human verification.
