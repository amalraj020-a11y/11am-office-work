# 2026-11-29 — Garage Sale Planner

- **Mission:** application
- **Project:** `applications/day-013-garage-sale-planner`
- **Deployment:** attempted only after validation

## Problem

Neighborhood residents want to organize one‑off garage sales but rely on flyers, group chats or word of mouth, causing low attendance and missed sales opportunities.

## Solution

A lightweight offline‑first web app that lets users create a garage‑sale event, share a short link, collect RSVPs, and view a list of upcoming sales, all stored locally without a backend.

## Target customers

- Residents of apartment complexes, suburban neighborhoods, and small towns who host occasional garage sales

## Features completed

- Create a garage‑sale event with title, date, time, address and description
- Generate a shareable URL that loads the event data from localStorage
- RSVP button for visitors to indicate attendance
- List of all upcoming sales on the home page
- Responsive design for mobile and desktop
- Data persisted in localStorage

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- Nextdoor Events: Nextdoor requires an account and mixes many types of posts; our app is single‑purpose, no login, and works offline. (no URL; human verification required)
- Facebook Events: Facebook needs an account and internet; our app stores data locally and respects privacy. (no URL; human verification required)

## Test scenarios

- Create a new event, refresh the page, and verify the event still appears in the list (localStorage persistence).
- Open the generated share URL in a different browser, click RSVP, and confirm the RSVP count increments.

## Next improvements

- Add optional cloud sync via a low‑cost backend.
- Allow image upload for event photos (stored as Base64).
- Implement email reminders using a serverless function.

> Market and competitor statements are model-generated research leads requiring human verification.
