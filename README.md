# Travello

Travello is a frontend travel discovery and planning experience built with React and Vite. It uses curated local mock data and browser storage for saved places, trip plans, and traveler preferences. No account is required.

## Run locally

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

## GitHub Pages

The Vite base is configured for the repository URL `/Travello/`, and the app uses `HashRouter` so refreshing a nested route works on GitHub Pages without server rewrite rules. The workflow in `.github/workflows/deploy.yml` builds the site and publishes the `dist` folder whenever changes are pushed to `main` (or when run manually).

If the repository name changes, update `base` in `vite.config.js` to `/<repository-name>/`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

## Browser storage

Wishlist, trip plans, and the optional traveler name are saved in `localStorage` on the current device. Contact form feedback is simulated locally; no message is sent to a server.

Displayed mock travel prices are converted to INR using an approximate reference rate of ₹93.48 per USD (29 Dec 2026); they are illustrative and are not live quotes.
