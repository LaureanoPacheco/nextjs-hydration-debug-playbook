# 04 - Fixed: stable server value + client enhancement

This example passes a stable ISO timestamp from the server and only formats it locally after mount.

## Why it works

The first render uses the same ISO string on server and client. Locale-specific formatting happens after hydration.
