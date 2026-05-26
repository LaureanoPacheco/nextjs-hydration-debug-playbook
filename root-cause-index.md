# Root-cause index

## 1. Browser-only APIs during render

Examples:

- `window.innerWidth`
- `document.cookie`
- `localStorage.getItem(...)`
- `sessionStorage.getItem(...)`
- `navigator.language`
- `window.matchMedia(...)`

Why it breaks: the server cannot produce the same value as the browser.

Read: [`causes/localstorage-window.md`](causes/localstorage-window.md)

---

## 2. Time, randomness, generated ids and locale

Examples:

- `new Date().toLocaleString()`
- `Date.now()`
- `Math.random()`
- `crypto.randomUUID()`
- locale formatting that depends on server/client locale or time zone

Why it breaks: the value changes between the server render and the first browser render.

Read: [`causes/date-random-locale.md`](causes/date-random-locale.md)

---

## 3. Invalid HTML nesting

Examples:

- `<div>` inside `<p>`
- `<p>` inside `<p>`
- `<a>` inside `<a>`
- `<button>` inside `<button>`
- invalid table structure

Why it breaks: the browser parser rewrites the DOM before React hydrates it.

Read: [`causes/invalid-html-nesting.md`](causes/invalid-html-nesting.md)

---

## 4. Browser extensions

Examples:

- password managers injecting attributes
- grammar tools adding spans/attributes
- wallet extensions injecting script or attributes
- translation extensions altering text

Why it breaks: the DOM React sees is not the DOM the server sent.

Read: [`causes/browser-extensions.md`](causes/browser-extensions.md)

---

## 5. CSS-in-JS configuration

Examples:

- Emotion cache differs server vs client
- registry missing in App Router
- class name generation order differs
- library does not fully support the current React/Next rendering path

Why it breaks: class names, styles or injected style tags differ.

Read: [`causes/css-in-js.md`](causes/css-in-js.md)

---

## 6. Theme providers and shadcn/ui

Examples:

- `next-themes` changing `<html class="dark">`
- theme value read before mount
- provider placed in the wrong layout level
- `defaultTheme` or storage key differs from server fallback

Why it breaks: `<html>`, `body`, class names or text render differently on first paint.

Read: [`causes/next-themes-shadcn.md`](causes/next-themes-shadcn.md)

---

## 7. CDN/proxy/edge HTML mutation

Examples:

- HTML minification that changes whitespace/text
- CDN injecting scripts/attributes
- edge middleware rewriting response HTML
- A/B tool mutating server response before hydration

Why it breaks: the browser receives HTML different from what React expects.

Read: [`causes/cdn-html-mutation.md`](causes/cdn-html-mutation.md)

---

## 8. Truly browser-only components

Examples:

- canvas/chart libraries that touch `window` at module load
- map widgets
- editors
- video/audio visualizers
- animation libraries that measure layout during render

Why it breaks: some components cannot produce stable server HTML.

Read: [`causes/no-ssr-components.md`](causes/no-ssr-components.md)
