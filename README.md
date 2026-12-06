# Destination Weather Explorer

A Vue 3 portfolio app by Jarrell Warren for exploring destination imagery and historical daily temperatures. Adapted from a Vue Router/Axios assignment, with a custom interface and a local Express proxy that keeps API credentials out of the browser.

## Run the demo

Requires **Node.js 22.9 or newer**.

```sh
npm install
npm run build
npm start
```

Open http://127.0.0.1:3001. Default mode requires no keys or network calls to external providers. It returns **illustrative sample weather, not actual observations**, and an original landscape illustration rather than a destination photograph. Search any nonempty location and a date today or earlier to try the workflow.

## Development

Run these in two terminals:

```sh
npm run api
```

```sh
npm run dev
```

Vite forwards `/api` requests to port 3001. If changing the API port, also update the development proxy in `vite.config.js`.

## Live provider mode

Copy `.env.example` to `.env` and set `EXPLORER_MODE=live` and your own `RAPIDAPI_KEY`. Restart the API server. Live mode uses the original assignment’s three providers:

- `weatherapi-com.p.rapidapi.com/history.json`
- `google-maps-search1.p.rapidapi.com/search`
- `google-map-places.p.rapidapi.com/maps/api/place/photo`

Your RapidAPI account must have access to all required services. Historical date access and costs depend on the provider plans. The photo integration expects a search result with `photos[0].photo_reference`, then an image response from the photo endpoint. Provider response formats and live subscriptions have **not been verified here**; schema changes may require adapter updates. Missing photos are handled separately from weather results. Follow providers’ image attribution and usage requirements before public deployment.

Never put API secrets into `VITE_` variables; those are included in browser bundles. The original embedded keys were removed, not reused or tested. Rotate them if they remain active.

## Features

- Vue Router pages for Explore and About
- Reactive, labeled location/date form
- Axios request handling and cancellation on navigation
- Loading, validation, upstream failure, and missing-image states
- Server-side provider keys, fixed upstream hosts, timeouts, and image size limits
- Responsive CSS and clearly distinguished sample/live data

Dates are validated against the current UTC date; provider support for recent or historical dates varies. Temperatures are shown in Fahrenheit.

## Project layout

- `src/`: Vue app, pages, router, and styles
- `server/app.js`: validated weather and photo proxy endpoints
- `server/index.js`: local server startup and environment settings
- `public/destination-demo.svg`: original sample illustration
- `test/api.test.js`: validation and API tests

## Validation

```sh
npm test
npm run build
```

Automated tests use sample data and mocked provider responses; no external subscriptions or original keys are used. Visual browser testing and real provider integration remain unverified.

## Scope and background

This portfolio edition replaces the starter Home/About/Test screens while retaining the original Vue, Router, Axios, weather, and destination-photo concepts. Prepared with AI assistance. The original archive is not committed because it contains embedded API keys.

The server binds to loopback. Live mode has no authentication, quota management, or rate limiting and should remain local until those are added. The included development/build configuration is not a production security audit. No search history is saved by this app, though providers receive live searches when configured.
