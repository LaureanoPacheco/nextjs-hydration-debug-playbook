# Hydration triage checklist

## Reproduction

- [ ] Reproduced with `npm run build && npm run start`.
- [ ] Tested in incognito/private mode with extensions disabled.
- [ ] Tested after clearing cache/storage.
- [ ] Tested with same environment variables as production.
- [ ] Tested with same locale/timezone when dates are involved.

## Isolation

- [ ] Component tree bisected.
- [ ] Failing component identified.
- [ ] Server output and first client render compared conceptually.
- [ ] `scripts/hydration-audit.mjs` run against relevant folders.

## Root-cause checks

- [ ] No browser-only API during render.
- [ ] No unstable `Date`, `Math.random`, generated id or locale formatting during render.
- [ ] No invalid HTML nesting.
- [ ] CSS-in-JS setup follows official pattern.
- [ ] Theme provider does not render unstable theme text before mount.
- [ ] CDN/proxy is not mutating HTML.
- [ ] No third-party script mutates DOM before hydration.

## Fix validation

- [ ] Warning gone in production build.
- [ ] No unnecessary `suppressHydrationWarning` added.
- [ ] SSR preserved where valuable.
- [ ] Regression example added if this is a shared codebase.
