# 2026-12-17 — BulkBuy Buddy

- **Mission:** application
- **Project:** `applications/day-024-bulkbuy-buddy`
- **Deployment:** attempted only after validation

## Problem

Neighbors often want to place bulk grocery or household item orders to get lower prices, but coordinating who wants what, how much each contributes, and pickup logistics is done via fragmented chats, leading to missed savings and leftover items.

## Solution

BulkBuy Buddy lets a household or block create a shared order, list items, let members pledge quantities and payments, track contributions, and generate a simple pickup schedule, all offline‑first in the browser.

## Target customers

- Neighborhood groups
- Apartment complexes
- Co‑ops

## Features completed

- Create a new bulk order with a title and deadline
- Add items with unit price and total needed quantity
- Invite participants by sharing a simple URL (same‑origin copy) and let them claim quantities
- Live calculation of each participant’s total cost
- Export order summary as CSV for payment collection
- Persist all data in localStorage; optional manual backup
- Responsive design for phone and desktop

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- GroupBuy: Requires sign‑up and cloud backend; BulkBuy Buddy is pure client‑side and works without internet. (no URL; human verification required)
- Nextdoor Marketplace: Focuses on buying/selling, not coordinated bulk orders with contribution tracking. (no URL; human verification required)

## Test scenarios

- Create a new order, add 3 items, share the URL (copy the page URL), open it in a second browser tab, claim quantities for each item, verify total cost updates for both participants, then export CSV and check content.

## Next improvements

- Add QR‑code sharing for easy participant join
- Integrate optional cloud sync via free Firebase for backup
- Support multiple currencies and tax calculations

> Market and competitor statements are model-generated research leads requiring human verification.
