# CSS-in-JS and style registry mismatch

## The problem

CSS-in-JS can cause hydration mismatches when the server and client do not generate the same style tags or class names.

Common causes:

- missing App Router style registry;
- Emotion/MUI cache differs between server and client;
- styled-components transform not configured;
- library not compatible with the current React/Next rendering mode;
- class name order differs due to conditional rendering.

## App Router principle

A CSS-in-JS library used with the App Router often needs:

1. a registry/cache that collects styles during render;
2. insertion of styles into the server HTML;
3. the same cache/provider setup on the client.

Use official examples for your UI library.

## MUI/Emotion checks

- [ ] Are you using the official MUI + Next.js integration for your Next version?
- [ ] Is the Emotion cache configured consistently?
- [ ] Is the provider placed in the root layout or documented wrapper?
- [ ] Are styles flushed during server rendering?
- [ ] Are you mixing Pages Router and App Router examples incorrectly?

## Styled-components checks

- [ ] Is the Next compiler option enabled if required?
- [ ] Are you using the App Router registry pattern?
- [ ] Are generated class names stable across server and client?

Example `next.config.mjs` for styled-components:

```js
const nextConfig = {
  compiler: {
    styledComponents: true,
  },
}

export default nextConfig
```

## Bad pattern

```tsx
const className = typeof window !== 'undefined' ? styles.client : styles.server

export function Box() {
  return <div className={className}>Box</div>
}
```

## Better pattern

```tsx
export function Box() {
  return <div className={styles.base}>Box</div>
}
```

Then enhance after mount if needed.

## Checklist

- [ ] Official Next.js example checked for your library.
- [ ] Provider placement matches App Router or Pages Router, not a mix.
- [ ] Server and client use matching cache/registry config.
- [ ] Class names do not depend on browser-only state during first render.
- [ ] Production build tested locally.
