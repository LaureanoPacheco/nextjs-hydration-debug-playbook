# 02 - Fixed: read `localStorage` after mount

This example renders a stable initial value and reads `localStorage` inside `useEffect`.

## Why it works

The server render and the first browser render both output `Theme: system`. After hydration, the effect updates the value.

## Run

```bash
npm install
npm run build
npm run start
```
