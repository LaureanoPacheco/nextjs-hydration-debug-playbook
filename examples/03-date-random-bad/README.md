# 03 - Bad: `Date` and `Math.random` during render

This example intentionally renders values that can differ between server and client.

## Why it mismatches

`new Date()` and `Math.random()` can produce different values during the server render and the first browser render.

## Fix

See [`../04-date-fixed-stable`](../04-date-fixed-stable).
