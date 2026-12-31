# 2026-12-31 — SnapShare

- **Mission:** application
- **Project:** `applications/day-035-snapshare`
- **Deployment:** attempted only after validation

## Problem

Neighborhood events generate many photos that get scattered across participants' phones, messaging apps, and social media, making it hard for the community to view, download, and preserve shared memories in one place.

## Solution

SnapShare is an offline‑first, mobile‑responsive web app that lets event organizers create a private photo album, generate a short share link, and let attendees upload pictures directly from their devices. All images are stored locally in the browser (IndexedDB) and can be exported as a ZIP file for backup or printing.

## Target customers

- Community organizers
- Neighborhood association members
- Residents who host block parties, garage sales, or local fairs

## Features completed

- Create a new event album with a custom title
- Generate a short share URL (hash‑based) for attendees
- Drag‑and‑drop or file‑picker photo upload
- Responsive gallery with lazy loading
- Local storage of photos using IndexedDB (no server)
- Export all photos as a downloadable ZIP file
- Simple delete/clear album option

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- Google Photos shared album: Requires Google account, stores data in the cloud, no offline mode (no URL; human verification required)
- Dropbox shared folder: Paid storage tiers, external login, not tailored for quick event photo collection (no URL; human verification required)

## Test scenarios

- Create a new album, upload three photos, refresh the page – the gallery should persist via IndexedDB.
- Open the generated share link in a different browser (incognito) – you should be able to add more photos to the same album.
- Click Export – a ZIP file containing all uploaded images should download.

## Next improvements

- Add optional password protection for albums
- Integrate a cheap cloud backup option for paid users
- Implement drag‑to‑reorder photos in the gallery

> Market and competitor statements are model-generated research leads requiring human verification.
