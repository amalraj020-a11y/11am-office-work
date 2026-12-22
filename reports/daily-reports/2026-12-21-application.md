# 2026-12-21 — OutageWatch

- **Mission:** application
- **Project:** `applications/day-025-outagewatch`
- **Deployment:** attempted only after validation

## Problem

Residents often discover neighborhood power outages only after they are already affected, lacking a simple way to report, view, and track local outage information in real time.

## Solution

OutageWatch lets users quickly log a power outage (location, time, description) and view a live list of recent reports from their block. Data is stored locally, works offline, and syncs when the page is reloaded.

## Target customers

- Urban apartment dwellers
- Homeowners in small neighborhoods
- Community association members

## Features completed

- Log a new outage with address, start time, and notes
- View recent outage reports in a sortable list
- Filter reports by date range
- Offline‑first: all data saved in localStorage
- Export reports as JSON for sharing with the HOA or utility

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- PowerOutage Tracker (unverified): Focused on city‑wide crowdsourced data, requires sign‑up and external APIs. (no URL; human verification required)
- Nextdoor: General social platform; outage reporting is a secondary feature and not offline‑first. (https://nextdoor.com; human verification required)

## Test scenarios

- Add a new outage → it appears at the top of the list and persists after page reload.
- Refresh the page while offline → previously logged outages are still visible.
- Use the date filter to show only reports from the last 24 hours → list updates accordingly.

## Next improvements

- Add optional push notifications for new reports
- Allow multiple neighborhoods with a simple selector
- Integrate a tiny map thumbnail using a free static map service

> Market and competitor statements are model-generated research leads requiring human verification.
