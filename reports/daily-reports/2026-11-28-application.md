# 2026-11-28 — Neighborhood Repair Board

- **Mission:** application
- **Project:** `applications/day-011-neighbourhood-repair-board`
- **Deployment:** attempted only after validation

## Problem

Residents often need quick help for small home repairs (plumbing, electrical, carpentry) but lack a trusted local platform to post requests and find nearby handypeople, leading to reliance on costly services or unreliable word‑of‑mouth referrals.

## Solution

A lightweight offline‑first web app that lets users post repair requests, browse nearby helpers, and arrange meet‑ups. All data is stored locally, with optional export/import for sharing via email or messaging.

## Target customers

- Homeowners and renters in urban neighborhoods
- Handypeople offering small‑scale repair services

## Features completed

- Create and list repair requests with description, category, and location
- Browse nearby helpers filtered by skill and distance
- Mark request as resolved and leave a simple rating
- Export and import data as JSON for sharing via messenger

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- Nextdoor: Broad social network, not focused on quick repair matching; requires account and ads. (no URL; human verification required)
- TaskRabbit: Paid platform with service fees; our app is free and local without fees. (no URL; human verification required)
- Handy: Professional service marketplace, higher cost; we target informal neighbor‑to‑neighbor help. (no URL; human verification required)

## Test scenarios

- Create a new repair request, verify it appears in the list, close it, and ensure it moves to the resolved section.
- Export data, clear local storage, import the same file, and confirm the request reappears.

## Next improvements

- Add optional sync via Web Share API for easy data transfer between devices
- Implement distance calculation using the Geolocation API
- Allow users to upload a small avatar image stored as Base64

> Market and competitor statements are model-generated research leads requiring human verification.
