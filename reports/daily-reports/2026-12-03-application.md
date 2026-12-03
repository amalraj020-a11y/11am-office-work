# 2026-12-03 — PetMed Reminder

- **Mission:** application
- **Project:** `applications/day-015-petmed-reminder`
- **Deployment:** attempted only after validation

## Problem

Pet owners often forget or mistime medication doses for their animals, leading to health complications and costly vet visits.

## Solution

A lightweight offline‑first web app that lets users schedule recurring medication reminders, log administrations, and view upcoming doses, all stored locally in the browser.

## Target customers

- pet owners with regular medication schedules
- veterinary clinics recommending home care tools

## Features completed

- Create medication profiles with name, dosage, frequency, and start date
- Automatic calculation of next dose times
- In‑browser notifications (via alert) when a dose is due
- Log each administration with optional notes
- Responsive design for phone and tablet use
- Data stored in localStorage, no server required

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- Pawtrack: Focuses on GPS tracking, not medication scheduling (no URL; human verification required)
- PetDesk: Comprehensive clinic portal, requires account and internet; our app works fully offline (no URL; human verification required)

## Test scenarios

- Create a medication with daily frequency; verify that the next dose time updates correctly after logging a dose.
- Close the browser, reopen the app, and confirm that all data persists.

## Next improvements

- Add push notification support for supported browsers
- Implement CSV export for easy backup
- Provide a dark mode theme

> Market and competitor statements are model-generated research leads requiring human verification.
