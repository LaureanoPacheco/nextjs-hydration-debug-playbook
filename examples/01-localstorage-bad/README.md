# 01 - Bad: `localStorage` during render

This example intentionally reads `localStorage` during render.

## Why it mismatches

The server cannot read browser storage. The first browser render can output a different value from the server-rendered HTML.

## Run

```bash
npm install
npm run build
npm run start
```

## Fix

See [`../02-localstorage-fixed-useeffect`](../02-localstorage-fixed-useeffect).
