# 2026-12-05 — PT Meet Planner

- **Mission:** application
- **Project:** `applications/day-016-pt-meet-planner`
- **Deployment:** attempted only after validation

## Problem

Parents and teachers struggle to find mutually convenient times for parent‑teacher meetings, often resorting to back‑and‑forth messages that waste time and lead to missed appointments.

## Solution

A lightweight offline‑first web app where teachers post available meeting slots and parents claim a slot, with automatic email reminders (optional) and local storage backup.

## Target customers

- K‑12 schools
- Parents of school‑aged children
- Teachers

## Features completed

- Teacher creates multiple 15‑30 min slots per day
- Parents claim a slot using a simple name entry
- Automatic conflict detection
- Local storage backup for offline use
- Export schedule as CSV

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- SignUpGenius: General event sign‑up tool; not focused on one‑to‑one parent‑teacher slots and requires paid plans for advanced features. (no URL; human verification required)
- Calendly: Broad scheduling platform; lacks school‑specific UI, free tier limited for multiple users, and no offline‑first support. (no URL; human verification required)

## Test scenarios

- Create 3 slots as teacher, claim one as parent, verify the claimed slot disappears from the list and appears in the confirmed table.
- Refresh page offline, ensure slots and claims persist via localStorage.
- Export CSV and check that it contains all confirmed meetings.

## Next improvements

- Add optional email reminder integration via mailto links.
- Support multiple teachers per school with a simple school code.
- Add dark mode and accessibility enhancements.

> Market and competitor statements are model-generated research leads requiring human verification.
