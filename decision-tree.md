# Hydration mismatch decision tree

Use this when you have a hydration warning and do not know where to start.

```mermaid
flowchart TD
  A[Hydration mismatch appears] --> B{Can you reproduce with npm run build && npm run start?}
  B -- No --> B1[Try production build, same env vars, same locale/timezone, same CDN/proxy]
  B -- Yes --> C{Does it disappear in incognito with extensions disabled?}
  C -- Yes --> C1[Browser extension mutation. Check attributes injected on html/body/nodes]
  C -- No --> D{Does the stack mention invalid nesting or a specific tag?}
  D -- Yes --> D1[Fix invalid HTML: p/div, nested a/button, table structure]
  D -- No --> E{Does render read browser-only APIs?}
  E -- Yes --> E1[Move read to useEffect/useSyncExternalStore or disable SSR for that component]
  E -- No --> F{Does render use Date, random, ids, locale, timezone or request-varying data?}
  F -- Yes --> F1[Make value stable: server prop, placeholder, client enhancement, or suppress one text node]
  F -- No --> G{Did this start after CSS-in-JS/theme/ui provider changes?}
  G -- Yes --> G1[Check provider placement, registry, cache, useServerInsertedHTML, next-themes pattern]
  G -- No --> H{Only in production/CDN?}
  H -- Yes --> H1[Diff server HTML vs browser DOM. Disable CDN HTML mutation/minify/rewrites]
  H -- No --> I[Create a minimal reproduction and bisect components]
```

## Minimal manual bisection

1. Comment out half of the page tree.
2. Rebuild and reload with cache disabled.
3. If warning disappears, the bug is in the removed half.
4. Repeat until you isolate one component.
5. Inspect only that component's first render.

## What to compare

Hydration mismatch is not about final UI. It is about:

```text
server HTML snapshot
vs
first client render before effects run
```

Effects are allowed to change the UI after hydration. Render-time differences are not.

## Debugging commands

```bash
# Production behavior locally
npm run build && npm run start

# Force a known timezone while testing date bugs
TZ=UTC npm run build && TZ=UTC npm run start

# Run this repo's smoke audit
node scripts/hydration-audit.mjs ./app ./src ./pages ./components
```
