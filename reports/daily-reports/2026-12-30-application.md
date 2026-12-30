# 2026-12-30 — BookSwap Hub

- **Mission:** application
- **Project:** `applications/day-034-bookswap-hub`
- **Deployment:** attempted only after validation

## Problem

Neighborhood residents have physical books they want to lend or receive, but there is no simple offline‑first way to list available titles, request a swap, and arrange a convenient pickup, leading to books gathering dust and missed reading opportunities.

## Solution

A lightweight, mobile‑responsive web app that lets users catalog books they are willing to lend, browse nearby offers, send a request, and pick a mutually convenient pickup date—all stored locally in the browser.

## Target customers

- Urban renters
- Apartment‑complex residents
- Community‑center members

## Features completed

- Add a book you want to lend (title, author, optional cover image URL)
- Browse all available books in your neighborhood
- Request a book and propose a pickup date
- Confirm or decline requests
- All data persisted in localStorage for offline use

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- Little Library App: Focuses on public little‑library locations; BookSwap Hub is personal‑swap oriented and works fully offline. (no URL; human verification required)
- BookMooch: Global mailing system; our app is hyper‑local, schedule‑based, and requires no shipping. (no URL; human verification required)

## Test scenarios

- Add a new book → appears in the “My Books” list and in the global catalog.
- Another user (different browser) browses catalog → sees the added book.
- Send a request for a book → request appears in the owner’s “Incoming Requests” list.
- Owner accepts request and selects a date → requester sees the confirmed date in “My Requests”.

## Next improvements

- Add optional image upload (base64) for book covers
- Implement a simple email‑based backup/export feature
- Create a premium cross‑device sync using a low‑cost cloud storage API

> Market and competitor statements are model-generated research leads requiring human verification.
