# 06 - No-SSR dynamic component

This example shows the escape hatch for a browser-only component.

## Why it works

The browser-only widget is not server-rendered, so it cannot mismatch with server HTML. Use this only for small components where SSR has little value or is impossible.
