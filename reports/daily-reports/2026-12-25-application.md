# 2026-12-25 — BookClub Planner

- **Mission:** application
- **Project:** `applications/day-029-bookclub-planner`
- **Deployment:** attempted only after validation

## Problem

Neighborhood book clubs struggle to coordinate meeting times, track reading progress, and share discussion notes, often relying on fragmented group chats that cause missed meetings and duplicated effort.

## Solution

A lightweight offline‑first web app that lets club members create a shared reading list, schedule meetings, record attendance, and capture short discussion notes—all stored locally in the browser.

## Target customers

- Neighborhood book club organizers and members

## Features completed

- Create and edit a shared reading list
- Schedule meeting dates and times
- Mark attendance for each meeting
- Add brief discussion notes per meeting
- All data saved in localStorage and exportable as JSON
- Responsive design for phone and desktop

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- Meetup: Meetup is a general social platform; BookClub Planner is a focused, privacy‑first tool with no server, no ads, and zero data sharing. (no URL; human verification required)
- Goodreads Groups: Goodreads requires accounts and stores data centrally; this app works entirely offline and keeps data on the user’s device. (no URL; human verification required)

## Test scenarios

- Add a new book, schedule a meeting, mark attendance, and refresh the page – all data should persist.
- Export data, clear local storage, import the JSON file – the app should restore the previous state.

## Next improvements

- Add optional cloud sync via a simple OAuth‑free API
- Introduce a printable meeting agenda view
- Support multiple clubs within the same browser profile

> Market and competitor statements are model-generated research leads requiring human verification.
