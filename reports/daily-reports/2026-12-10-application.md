# 2026-12-10 — GrantTrack Lite

- **Mission:** application
- **Project:** `applications/day-019-granttrack-lite`
- **Deployment:** attempted only after validation

## Problem

Small community organizations and NGOs often miss grant deadlines or lose track of application statuses because they lack a simple, offline‑first tool to manage grant opportunities, required documents, and follow‑up actions.

## Solution

GrantTrack Lite is a lightweight web app that lets users add grant opportunities, attach local files, set reminders, and track each application's progress—all stored in the browser with localStorage and exportable as JSON.

## Target customers

- Community NGOs
- Local clubs and societies
- Volunteer groups

## Features completed

- Add, edit, and delete grant entries
- Attach local files (PDF, DOC) via the File API (stored as base64 in localStorage)
- Set due‑date reminders with visual overdue highlighting
- Filter by status (Idea, Applied, Awarded, Rejected)
- Export all data to a JSON file and import from JSON for backup

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- GrantHub: GrantHub is a paid SaaS platform with team collaboration; GrantTrack Lite is free, offline‑first, and requires no account. (no URL; human verification required)
- Instrumentl: Instrumentl offers AI‑driven grant matching and paid subscriptions; GrantTrack Lite focuses only on tracking existing opportunities without external data feeds. (no URL; human verification required)

## Test scenarios

- Add a new grant with a future due date → appears in the list with a green status badge.
- Set a due date in the past → the entry shows a red "Overdue" badge.
- Attach a PDF file → the file name appears with a download link that re‑creates the original file.
- Export data → a JSON file downloads; clear localStorage; import the same file → all entries reappear unchanged.

## Next improvements

- Add optional password‑protected encryption for stored data
- Implement calendar view for visual timeline of upcoming deadlines
- Provide a simple team‑share mode using WebRTC peer‑to‑peer sync

> Market and competitor statements are model-generated research leads requiring human verification.
