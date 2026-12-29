# 2026-12-28 — WalkBuddy Planner

- **Mission:** application
- **Project:** `applications/day-032-walkbuddy-planner`
- **Deployment:** attempted only after validation

## Problem

Pet owners need regular walks but often lack a convenient way to coordinate shared walking routes with trusted neighbors, leading to missed walks, stressed pets, and inefficient use of time.

## Solution

A lightweight offline‑first web app that lets owners create recurring walk routes, invite nearby trusted walkers, track completed walks, and share notes, all stored locally in the browser.

## Target customers

- Urban pet owners who live in apartment complexes or dense neighborhoods

## Features completed

- Create recurring walk routes with start/end points
- Invite nearby neighbors via a simple code
- Mark walks as completed and add brief notes
- LocalStorage persistence with export/import JSON backup
- Responsive design for phones and tablets

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- Rover: Rover is a paid marketplace with remote walkers; WalkBuddy focuses on hyper‑local, trust‑based neighbor sharing and works offline without fees. (no URL; human verification required)
- Wag!: Wag! requires payment per walk and background checks; WalkBuddy is free, uses existing neighborhood trust, and stores data locally. (no URL; human verification required)

## Test scenarios

- Create a new route, add two neighbor codes, refresh the page – the route and invitations persist (expected: data loads from localStorage).
- Mark a walk as completed, add a note, export JSON, clear storage, import JSON – the completed status and note reappear (expected: full data round‑trip).

## Next improvements

- Add map preview using OpenStreetMap static images (offline fallback).
- Implement optional email reminders via a simple mailto link.

> Market and competitor statements are model-generated research leads requiring human verification.
