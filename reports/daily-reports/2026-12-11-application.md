# 2026-12-11 — ParkClean Organizer

- **Mission:** application
- **Project:** `applications/day-020-parkclean-organizer`
- **Deployment:** attempted only after validation

## Problem

Neighborhoods struggle to organize regular park clean‑up events because there is no simple way to propose a clean‑up, gather volunteers, track sign‑ups, and record completed tasks, leading to littered parks and low participation.

## Solution

A lightweight offline‑first web app that lets residents create clean‑up events, share details, collect RSVPs, and mark tasks as done. All data is stored locally, so the app works without internet and respects privacy.

## Target customers

- Residents of a neighborhood or community who care about local parks
- Community association volunteers
- Local environmental groups

## Features completed

- Create a new park clean‑up event with date, time, location, and task list
- Volunteer sign‑up with name and optional note
- Mark individual tasks (e.g., trash bags, recycling, weeds) as completed
- Persist all data in localStorage so the app works offline
- Export / import event data as JSON for backup
- Responsive layout for phones and desktops
- Clear empty, success, and error states

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- Meetup: Meetup is a general platform, requires accounts and internet; ParkClean works offline, focuses on single‑park clean‑ups, no ads. (no URL; human verification required)
- Nextdoor Events: Nextdoor is a social network with ads and privacy concerns; ParkClean is a simple, ad‑free, local‑only tool. (no URL; human verification required)

## Test scenarios

- Create a new event, fill all fields, click “Save” – the event appears in the list and persists after page reload.
- Add two volunteers to an event – their names show under “Volunteers”.
- Mark a task as completed – the task text receives a strike‑through style.
- Export data, clear browser storage, import the previously exported JSON – the event and its details reappear.

## Next improvements

- Add optional cloud sync via a low‑cost backend (e.g., Firebase) for the Pro tier
- Allow multiple parks with a map view
- Add email reminders for upcoming clean‑ups

> Market and competitor statements are model-generated research leads requiring human verification.
