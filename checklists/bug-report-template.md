# Hydration bug report template

Copy this into a GitHub issue, Slack thread or internal ticket.

```md
## Summary

Hydration mismatch in: `<component/page name>`

## Environment

- Next.js version:
- React version:
- Router: App Router / Pages Router / mixed
- Node version:
- Package manager:
- Browser:
- Deployment platform:
- CDN/proxy:

## Error message

Paste full console/server message here.

## Reproduction steps

1.
2.
3.

## Does it reproduce locally with production build?

- [ ] `npm run build && npm run start`

Result:

## Does it disappear with extensions disabled?

- [ ] yes
- [ ] no
- [ ] not tested

## Suspected root cause

- [ ] browser API during render
- [ ] date/random/locale/id
- [ ] invalid HTML nesting
- [ ] CSS-in-JS/provider
- [ ] theme provider
- [ ] CDN/proxy mutation
- [ ] third-party script
- [ ] unknown

## Minimal code snippet

```tsx
// paste minimal component here
```

## Expected behavior

## Actual behavior

## Proposed fix

## Links

- Minimal reproduction repo:
- Related issue/docs:
```
