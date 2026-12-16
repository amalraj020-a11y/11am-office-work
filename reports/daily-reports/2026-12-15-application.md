# 2026-12-15 — Senior Companion Matcher

- **Mission:** application
- **Project:** `applications/day-023-senior-companion-matcher`
- **Deployment:** attempted only after validation

## Problem

Seniors living alone often lack regular friendly visits, leading to loneliness and safety concerns, while community volunteers want to help but have no simple way to find nearby seniors with compatible schedules.

## Solution

An offline‑first web app that lets seniors list their preferred visit times and volunteers sign up for visits, automatically matching compatible pairs and storing the schedule in the browser.

## Target customers

- Seniors living independently
- Local volunteers or community service groups
- Family members looking for safe visit arrangements

## Features completed

- Senior profile with preferred weekly time slots
- Volunteer sign‑up with available time slots
- Automatic matching algorithm (first‑fit) displayed in a simple list
- LocalStorage persistence and export/backup of schedule
- Responsive design for phone and desktop

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- Nextdoor: Broad social network, no focused matching or schedule tracking for senior visits (no URL; human verification required)
- VolunteerMatch: National platform, not neighborhood‑specific nor offline‑first; no simple time‑slot matching (no URL; human verification required)

## Test scenarios

- Add a senior with two time slots, add a volunteer with overlapping slot, verify that a match appears in the ‘Matches’ list.
- Refresh the page and confirm that seniors, volunteers, and matches persist via localStorage.
- Export the schedule, clear local data, import the JSON file and verify the data restores correctly.

## Next improvements

- Add email reminder notifications (via mailto links).
- Implement a simple admin view for family members to manage multiple seniors.
- Provide a printable PDF schedule for offline distribution.

> Market and competitor statements are model-generated research leads requiring human verification.
