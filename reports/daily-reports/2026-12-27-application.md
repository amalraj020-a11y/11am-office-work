# 2026-12-27 — EventSplit

- **Mission:** application
- **Project:** `applications/day-031-eventsplit`
- **Deployment:** attempted only after validation

## Problem

Neighborhood groups and small clubs often organize events (potlucks, garage sales, hobby meetups) but lack a simple way to record shared expenses and fairly split costs, leading to awkward money handling and disputes.

## Solution

EventSplit is an offline‑first web app that lets users create an event, add participants, log expense items, assign who paid, and automatically calculate each person’s balance. All data is stored locally in the browser with optional export for backup.

## Target customers

- Neighborhood groups
- Small hobby clubs
- Family gatherings

## Features completed

- Create an event with a title and date
- Add participants (name only)
- Log expense items (description, amount, payer)
- Automatic per‑person balance calculation
- Export data as JSON for backup or sharing
- Responsive design for phone and desktop
- LocalStorage persistence with clear reset

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- Splitwise: Heavy on accounts and cloud sync; EventSplit is lightweight, no login, local‑storage only. (no URL; human verification required)
- Settle Up: Mobile‑first with paid premium; EventSplit is a pure static web app that works on any device without installs. (no URL; human verification required)

## Test scenarios

- Create a new event, add three participants, log two expenses (e.g., $30 pizza paid by Alice, $15 drinks paid by Bob). Expected: Alice balance +$15, Bob balance -$7.50, Charlie balance -$7.50.
- Refresh the page – data should persist via localStorage.
- Click Export, then Reset, then Import the previously saved JSON – the event and balances should be restored.

## Next improvements

- Add optional cloud sync via a lightweight backend (e.g., Firebase free tier)
- Support multiple concurrent events
- Add currency selection and formatting

> Market and competitor statements are model-generated research leads requiring human verification.
