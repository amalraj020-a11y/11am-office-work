# Neighborhood Repair Board

A small offline-first prototype for coordinating neighborhood repair requests and helper listings. It is designed to demonstrate the workflow in a browser without an account or server.

## Use it

Open `index.html` in a current browser. Add a repair request, create a helper listing, and use the skill and distance controls to filter the local directory. Mark a request resolved and add a simple rating. The distance shown for a helper is self-reported, not GPS verified.

Use **Export backup** to download the board as JSON. **Import backup** restores a previous export in the current browser. Data stays in this browser's local storage unless you export it yourself.

## Scope and safety

This prototype does not verify users, vet repair providers, calculate real distances, or arrange meetings. Do not enter private contact details. Confirm identity and agree on safe meet-up arrangements independently before working with anyone.

## Hosting

The files are static and can be published on GitHub Pages. No build step or server is required.
