# 2026-12-24 — SnapCollage

- **Mission:** application
- **Project:** `applications/day-028-snapcollage`
- **Deployment:** attempted only after validation

## Problem

Neighborhood events generate many photos that get scattered across phones and messaging apps, making it hard for participants to create a single shared collage for memories.

## Solution

SnapCollage is an offline‑first web app that lets users select up to 9 photos from their device, arrange them in a grid, add a title, and download the final collage as a PNG. All data is stored locally so no server is needed.

## Target customers

- Residents organizing block parties, local festivals, school events, or small community gatherings

## Features completed

- Select up to 9 images from device
- Drag‑and‑drop to reorder grid cells
- Add a custom title with live preview
- Download final collage as a high‑resolution PNG
- All operations run locally; no data leaves the browser

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- Canva: Canva is a full‑featured design suite requiring an internet connection and account; SnapCollage is lightweight, privacy‑first and works fully offline. (no URL; human verification required)
- Fotor Collage Maker: Fotor is a paid service with ads and cloud storage; SnapCollage stores images only in the browser and has no ads. (no URL; human verification required)

## Test scenarios

- Open the app, click "Add Photos", select 5 images, drag one image to a new position, type a title, click "Download" – a PNG file containing the 5 images in a 3x3 grid with the title should be saved.
- Refresh the page – the previous collage should not persist (privacy by design).

## Next improvements

- Add optional background color picker
- Support custom grid sizes (2x2, 4x4)
- Implement a small banner‑free Pro upgrade flow

> Market and competitor statements are model-generated research leads requiring human verification.
