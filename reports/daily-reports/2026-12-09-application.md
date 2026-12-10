# 2026-12-09 — Workshop Hub

- **Mission:** application
- **Project:** `applications/day-018-workshop-hub`
- **Deployment:** attempted only after validation

## Problem

Small community groups and hobby clubs want to host skill‑sharing workshops (e.g., pottery, coding, cooking) but lack a quick, offline‑first way to propose a session, collect participant sign‑ups, and track capacity, leading to low attendance and wasted effort.

## Solution

A lightweight static web app that lets a host create a workshop entry (title, description, date, time, location, max participants) and share a short URL. Visitors can view upcoming workshops, RSVP, and see remaining seats. All data is stored in the browser’s localStorage, so the app works without a backend and can be published on GitHub Pages.

## Target customers

- Neighborhood hobby clubs
- Community centers
- Local artists and makers who run occasional workshops

## Features completed

- Create workshop with capacity limit
- List upcoming workshops sorted by date
- RSVP with automatic seat count decrement
- Persist data offline via localStorage
- Responsive mobile‑first design
- Keyboard‑accessible forms and navigation

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- Meetup: Heavy social platform, requires accounts and paid plans for many features (no URL; human verification required)
- Eventbrite: Focused on ticketed events, fees for paid tickets, not offline‑first (no URL; human verification required)
- Local community Facebook groups: Fragmented UI, no built‑in RSVP limits, requires Facebook account (no URL; human verification required)

## Test scenarios

- Create a workshop with max participants 5, RSVP with 5 different browsers – the 6th RSVP button should be disabled and show "Full"
- Delete all localStorage data, reload page – the workshop list should be empty (empty state)

## Next improvements

- Add optional password protection for host edits
- Enable export of RSVP list as CSV (Pro)
- Allow multiple hosts on the same device (Pro)

> Market and competitor statements are model-generated research leads requiring human verification.
