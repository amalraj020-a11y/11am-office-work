# 2026-12-22 — Carpool Splitter

- **Mission:** application
- **Project:** `applications/day-026-carpool-splitter`
- **Deployment:** attempted only after validation

## Problem

Neighbors who share rides often struggle to track each trip, log mileage, and fairly split fuel costs, leading to disputes or forgotten reimbursements.

## Solution

A lightweight offline‑first web app where users can log carpool trips, add passengers, input total cost, and instantly see each person's share. Data is saved locally and can be exported as CSV.

## Target customers

- Urban commuters sharing rides with neighbors or coworkers
- Community housing associations encouraging carpooling

## Features completed

- Add a new carpool trip with date, distance, total fuel cost, and passenger list
- Automatic per‑person cost calculation
- View a chronological list of trips with individual shares
- Export all trips as CSV for offline records
- Data persisted in localStorage; reset option available

## Technologies

- HTML
- CSS
- JavaScript

## Competitor notes

- Splitwise: General expense splitter, no dedicated car‑pool mileage tracking; requires manual entry each time (no URL; human verification required)
- RideShare Cost Calculator (various blogs): Static calculators, no persistent trip history or export feature (no URL; human verification required)

## Test scenarios

- Add a trip dated today, 30 km distance, total cost $12, passengers Alice and Bob. Expected: each shows $6 in the trip list.
- Refresh the page – the trip should persist.
- Click Export CSV – a file containing the trip row should download.

## Next improvements

- Add support for multiple vehicles with separate fuel efficiency rates
- Implement optional cloud sync for Pro users
- Provide visual charts of monthly spending per participant

> Market and competitor statements are model-generated research leads requiring human verification.
