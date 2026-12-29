# 2026-12-29 — MarketPrice Watch

- **Mission:** application
- **Project:** `applications/day-033-marketprice-watch`
- **Deployment:** attempted only after validation

## Problem

Neighbors buying groceries together often miss out on local store sales and price variations because there is no simple way to share real‑time price updates for specific items within the community.

## Solution

A lightweight offline‑first web app where users can log the price of common grocery items at nearby stores, view recent entries on a searchable list, and receive optional notifications for price drops, helping the community save money and reduce duplicate trips.

## Target customers

- Urban apartment residents
- Neighborhood bulk‑buy groups
- Budget‑conscious shoppers

## Features completed

- Add price entry with store, item name, price, and date
- Search and filter entries by item or store
- View recent price history chart for an item
- Local data stored in browser localStorage
- Export and import data as JSON for backup

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- Flipp: Flipp aggregates national flyers; MarketPrice Watch focuses on hyper‑local, user‑submitted prices for specific stores. (no URL; human verification required)
- ShopSavvy: ShopSavvy scans barcodes and shows online prices; our app records in‑store prices shared by neighbors. (no URL; human verification required)

## Test scenarios

- Add a new price entry → entry appears in the list and persists after page reload.
- Search for an item → list shows only matching entries.
- Open price history chart for an item → a line chart displays recorded prices over time.
- Export data → a JSON file is downloaded; importing it restores the entries.

## Next improvements

- Add optional cloud sync via a free backend (e.g., Firebase) for premium users.
- Implement push/email alerts for price drops.
- Allow users to rate store reliability.

> Market and competitor statements are model-generated research leads requiring human verification.
