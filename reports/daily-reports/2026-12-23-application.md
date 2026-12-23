# 2026-12-23 — PetFeeder Reminder

- **Mission:** application
- **Project:** `applications/day-027-petfeeder-reminder`
- **Deployment:** attempted only after validation

## Problem

Pet owners often forget feeding times or lose track of multiple pets' schedules, leading to missed meals, health issues, and stress.

## Solution

A lightweight offline‑first web app that lets owners add pets, set daily feeding times, and mark each feeding as completed. All data is stored locally, with optional export for backup.

## Target customers

- Pet owners with one or more dogs or cats
- Busy professionals who need a simple reminder tool

## Features completed

- Add multiple pets with names and optional photos
- Create daily feeding slots (time of day) for each pet
- Mark each feeding as done with a single tap
- View today’s pending feedings in a clear list
- Persist data in localStorage and export as JSON
- Responsive design for phones and tablets

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- PetDesk: PetDesk is a full‑service pet care platform with appointments and medical records; PetFeeder focuses only on daily feeding reminders and works entirely offline. (no URL; human verification required)
- Google Calendar: General purpose calendar; PetFeeder provides pet‑specific UI, repeat‑daily patterns, and quick completion toggles without leaving the app. (no URL; human verification required)

## Test scenarios

- Add a pet named "Bella", set two feeding times (08:00 and 18:00). Reload the page – the pet and schedule persist.
- On the main screen, click the first pending feeding – it moves to the completed section and shows a checkmark.
- Export the data, clear the browser storage, then import the JSON – the pet and schedule reappear.

## Next improvements

- Add push notification support via the Web Notifications API
- Allow custom reminder sounds (premium)
- Sync backup to a user‑provided Google Drive folder (premium)

> Market and competitor statements are model-generated research leads requiring human verification.
