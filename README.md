# Next.js Hydration Debug Playbook

A practical debugging playbook for **Next.js hydration mismatches** in App Router and Pages Router apps: React 19, client-only state, browser APIs, dates, invalid HTML, browser extensions, CDN rewrites, CSS-in-JS, shadcn/ui, MUI, Chakra, Mantine, styled-components and `next-themes`.

> Goal: turn the vague `Hydration failed because the server rendered HTML didn't match the client` class of errors into a repeatable triage process.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![Status](https://img.shields.io/badge/status-playbook%20v0.1-blue)
![Next.js](https://img.shields.io/badge/Next.js-App%20Router%20%2B%20Pages%20Router-black)

---

## Why this exists

Hydration mismatch bugs are usually not one bug. They are a family of bugs where the HTML generated on the server does not match the first render in the browser.

The common causes are scattered across framework docs, GitHub issues, UI library examples, Stack Overflow answers and production-only reports. This repo gives you a **decision tree**, **root-cause index**, **copyable fixes**, **minimal examples** and a small **static audit script**.

Official reference points:

- [Next.js hydration error docs](https://nextjs.org/docs/messages/react-hydration-error)
- [React `hydrateRoot` docs](https://react.dev/reference/react-dom/client/hydrateRoot)
- [Next.js CSS-in-JS guide](https://nextjs.org/docs/app/guides/css-in-js)
- [Next.js lazy loading / `dynamic(..., { ssr: false })`](https://nextjs.org/docs/app/guides/lazy-loading)
- [Next.js `use client` directive](https://nextjs.org/docs/app/api-reference/directives/use-client)

---

## First 15 minutes: fast triage

When the warning appears, do this before changing architecture:

```bash
# 1. Reproduce production behavior locally
npm run build && npm run start

# 2. Test without extensions
# Chrome/Edge: open an incognito window with extensions disabled.

# 3. Run the static smoke audit in this repo
node scripts/hydration-audit.mjs ./app ./src ./pages ./components
```

Then answer these questions:

| Question | If yes, start here |
|---|---|
| Does the bug disappear in incognito/private mode? | [`causes/browser-extensions.md`](causes/browser-extensions.md) |
| Are you reading `localStorage`, `window`, `document`, `navigator` or `matchMedia` during render? | [`causes/localstorage-window.md`](causes/localstorage-window.md) |
| Are you rendering `Date`, `Math.random`, locale-specific strings, ids or timestamps? | [`causes/date-random-locale.md`](causes/date-random-locale.md) |
| Is the error near `<p>`, `<a>`, `<button>`, tables or nested interactive elements? | [`causes/invalid-html-nesting.md`](causes/invalid-html-nesting.md) |
| Does it happen after adding theme switching, shadcn/ui or `next-themes`? | [`causes/next-themes-shadcn.md`](causes/next-themes-shadcn.md) |
| Does it happen after adding MUI, Emotion, Chakra, Mantine or styled-components? | [`causes/css-in-js.md`](causes/css-in-js.md) |
| Does it happen only behind Cloudflare/CDN/proxy? | [`causes/cdn-html-mutation.md`](causes/cdn-html-mutation.md) |
| Is the mismatched component truly browser-only? | [`causes/no-ssr-components.md`](causes/no-ssr-components.md) |

---

## Golden rule

The server render and the **first client render** must output the same markup.

This is safe:

```tsx
'use client'

import { useEffect, useState } from 'react'

export function ThemeLabel() {
  const [theme, setTheme] = useState('system')

  useEffect(() => {
    setTheme(localStorage.getItem('theme') ?? 'system')
  }, [])

  return <span>{theme}</span>
}
```

This is risky:

```tsx
'use client'

export function ThemeLabel() {
  const theme = localStorage.getItem('theme') ?? 'system'
  return <span>{theme}</span>
}
```

The second example reads browser-only state during render. The server cannot render the same value.

---

## Root-cause map

| Root cause | Typical symptom | Preferred fix | Escape hatch |
|---|---|---|---|
| Browser-only API in render | Works in dev, fails in production or first load | Move read to `useEffect` or `useSyncExternalStore` | `dynamic(..., { ssr: false })` for truly browser-only widgets |
| `Date`, `Math.random`, locale | Text differs by time zone, request time or locale | Pass server value as prop, render stable placeholder, format after mount | `suppressHydrationWarning` for one-level unavoidable text |
| Invalid HTML nesting | Browser silently rewrites DOM | Fix markup; validate HTML | None |
| Browser extension mutation | Only some users/dev machines | Test incognito; document known extension attributes | Rarely suppress on `<html>`/`body` if external mutation is unavoidable |
| CSS-in-JS registry mismatch | Class names/styles differ, flash of unstyled content | Use official SSR/App Router registry pattern | Avoid unsupported library/path |
| Theme provider mismatch | `class`, `style` or `data-theme` differs on `<html>` | Mount gate or correct provider placement | `suppressHydrationWarning` on `<html>` for `next-themes` pattern |
| CDN/proxy HTML mutation | Production-only, source HTML differs from browser DOM | Disable HTML minification/mutation | None |

---

## Use the audit script

The script is intentionally simple. It does not parse React AST. It catches the obvious patterns that waste hours.

```bash
node scripts/hydration-audit.mjs ./app ./src ./pages ./components
```

Example output:

```text
Hydration audit report
Scanned files: 37
Findings: 4

[high] app/theme-toggle.tsx:11 localStorage in render path risk
  localStorage.getItem('theme')

[medium] app/page.tsx:8 Date/time-dependent rendering risk
  new Date().toLocaleString()
```

Rules live in [`scripts/hydration-audit.mjs`](scripts/hydration-audit.mjs). Extend them for your stack.

---

## Examples included

| Example | Shows |
|---|---|
| [`examples/01-localstorage-bad`](examples/01-localstorage-bad) | Bad render-time `localStorage` access |
| [`examples/02-localstorage-fixed-useeffect`](examples/02-localstorage-fixed-useeffect) | Safe mount-time read using `useEffect` |
| [`examples/03-date-random-bad`](examples/03-date-random-bad) | Unstable `Date` and `Math.random` rendering |
| [`examples/04-date-fixed-stable`](examples/04-date-fixed-stable) | Stable server value + client enhancement |
| [`examples/05-invalid-html-nesting`](examples/05-invalid-html-nesting) | Browser DOM rewrite from invalid HTML |
| [`examples/06-no-ssr-dynamic`](examples/06-no-ssr-dynamic) | Browser-only component with `dynamic(..., { ssr: false })` |

Each example is intentionally small. Copy the pattern, not the app.

---

## Recommended fix order

1. **Make the first render deterministic.** Same input, same output.
2. **Move browser-only reads to an effect.** Render a stable placeholder first.
3. **Pass server values as props.** Especially dates, locale, auth/session snapshots and A/B variants.
4. **Validate HTML.** Invalid nesting is not a React bug.
5. **Use official registry/provider patterns.** Especially CSS-in-JS and theme libraries.
6. **Use `dynamic(..., { ssr: false })` sparingly.** Good for widgets that cannot server-render.
7. **Use `suppressHydrationWarning` only as an escape hatch.** It works one level deep and can hide real bugs.

---

## Repo structure

```text
.
├─ README.md
├─ decision-tree.md
├─ root-cause-index.md
├─ references.md
├─ scripts/
│  └─ hydration-audit.mjs
├─ causes/
│  ├─ browser-extensions.md
│  ├─ cdn-html-mutation.md
│  ├─ css-in-js.md
│  ├─ date-random-locale.md
│  ├─ invalid-html-nesting.md
│  ├─ localstorage-window.md
│  ├─ next-themes-shadcn.md
│  └─ no-ssr-components.md
├─ checklists/
│  ├─ bug-report-template.md
│  ├─ pre-deploy.md
│  └─ triage.md
├─ examples/
└─ .github/
   └─ ISSUE_TEMPLATE/
```

---

## Contributing

Hydration bugs are ecosystem bugs. PRs are welcome if they add:

- a minimal reproduction;
- exact framework/library versions;
- the error message;
- the wrong pattern;
- the corrected pattern;
- links to official docs or high-signal issues.

Start with [`CONTRIBUTING.md`](CONTRIBUTING.md).

---

## License

MIT. See [`LICENSE`](LICENSE).
