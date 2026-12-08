# 2026-12-07 — WatchShift Planner

- **Mission:** application
- **Project:** `applications/day-017-watchshift-planner`
- **Deployment:** attempted only after validation

## Problem

Neighborhoods rely on ad‑hoc volunteers for safety patrols, leading to missed shifts, uneven coverage, and no record of who has participated.

## Solution

A lightweight offline‑first web app where residents can create, claim, and track recurring watch shifts, view coverage on a calendar, and earn simple badges for participation.

## Target customers

- Residents of small neighborhoods or housing complexes
- Community safety committees

## Features completed

- Create recurring watch shifts (date, time, location)
- Claim a shift with one click
- Calendar view of upcoming coverage
- LocalStorage persistence for offline use
- Badge system for volunteer milestones

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- Nextdoor Safety Groups: Broad social network, no dedicated shift scheduling or offline storage. (no URL; human verification required)
- VolunteerMatch: National platform, not focused on hyper‑local recurring patrols. (no URL; human verification required)

## Test scenarios

- Open the app, add a new recurring shift for tomorrow at 7 PM, claim it, refresh the page – the shift remains claimed and appears on the calendar.
- Attempt to add a shift without a location – validation error is shown and shift is not created.

## Next improvements

- Add optional email reminders (via mailto: link).
- Support multiple neighborhoods with a simple selector.
- Implement export of participation CSV for community reports.

> Market and competitor statements are model-generated research leads requiring human verification.
