# 2026-12-01 — LangBuddy Match

- **Mission:** application
- **Project:** `applications/day-014-langbuddy-match`
- **Deployment:** attempted only after validation

## Problem

People learning a new language often struggle to find nearby practice partners with compatible schedules and skill levels, relying on scattered group chats or paid platforms that lack local focus.

## Solution

A lightweight offline‑first web app that lets users create a profile, list languages they speak and want to practice, set availability, and discover nearby partners for in‑person or video meetups.

## Target customers

- language learners in urban neighborhoods
- community centers offering language clubs
- expats seeking local conversation partners

## Features completed

- Create and edit a simple profile with native and target languages
- Set weekly availability slots
- Find local partners filtered by language and time
- Save favorite matches and schedule meet‑ups
- Offline‑first: all data stored in localStorage

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- Tandem: Global focus, requires internet and paid premium for advanced filters; LangBuddy is local‑first, works offline and stores data in the browser. (no URL; human verification required)
- HelloTalk: Social network style with ads; LangBuddy provides a minimal, ad‑free matching board. (no URL; human verification required)

## Test scenarios

- Create a profile, set availability, and verify that the profile appears in the local storage JSON.
- Add a second profile in a different browser tab, search for matches, and confirm that the correct partner appears based on overlapping availability.

## Next improvements

- Add optional sync to a public JSON gist for cross‑device backup
- Implement push notifications for upcoming meet‑ups using the Web Notifications API
- Introduce a simple rating system after each meet‑up

> Market and competitor statements are model-generated research leads requiring human verification.
