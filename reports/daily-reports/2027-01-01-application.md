# 2027-01-01 — Pet Waste Patrol Scheduler

- **Mission:** application
- **Project:** `applications/day-036-pet-waste-patrol-scheduler`
- **Deployment:** attempted only after validation

## Problem

Many neighborhoods struggle with pet waste on sidewalks because owners forget to pick up, and there is no coordinated system for volunteers to collect bags or schedule disposal, leading to unpleasant streets and complaints.

## Solution

An offline‑first web app that lets residents sign up as waste‑patrol volunteers, schedule regular collection routes, log completed pickups, and send friendly reminders to pet owners. Data is stored locally in the browser, with optional export for community groups.

## Target customers

- Neighborhood residents
- Community association boards
- Pet owners who want to help keep streets clean

## Features completed

- Create and join volunteer patrol routes
- Set recurring weekly or bi‑weekly pickup schedules
- Log completed pickups with date and notes
- Automatic browser notifications for upcoming routes
- Export / import data as JSON for sharing with HOA groups
- Responsive design for mobile use in the field

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- Pet Waste Patrol (existing community board): Provides only a static board; no scheduling or reminders, no offline support. (no URL; human verification required)

## Test scenarios

- Open the app, click 'Add Route', fill name and day, save – the route appears in the list.
- Tap the route's 'Start' button – a browser notification appears at the scheduled time.
- Mark a pickup as done – the entry shows date and a checkmark, and persists after page reload.
- Export data, clear local storage, import the JSON – the previously saved routes reappear.

## Next improvements

- Add multi‑user sync via a simple Google Drive JSON file.
- Allow image upload for before/after photos of cleaned streets.
- Provide a printable weekly schedule for distribution at community meetings.

> Market and competitor statements are model-generated research leads requiring human verification.
