# Mentalist

A timed mental arithmetic game with a watch-style countdown and personal progress. Start with a two-minute mixed round, or choose your own duration, operations, and number ranges. Type each answer to advance.

## Run locally

Requires Node.js 24.

```sh
npm ci
npm run dev
```

Open the address Vite prints. Run `npm run build` to create a production build in `dist/`, or `npm run preview` to preview that build.

## Progress

Mentalist saves completed rounds in the current browser. The Progress chart groups rounds by duration, enabled operations, and their number ranges. History belongs to the browser profile and site address where you played.
