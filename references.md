# References

Checked: 2026-05-26.

## Official docs

- Next.js hydration error docs: https://nextjs.org/docs/messages/react-hydration-error
- React `hydrateRoot`: https://react.dev/reference/react-dom/client/hydrateRoot
- Next.js CSS-in-JS guide: https://nextjs.org/docs/app/guides/css-in-js
- Next.js lazy loading: https://nextjs.org/docs/app/guides/lazy-loading
- Next.js `use client`: https://nextjs.org/docs/app/api-reference/directives/use-client
- Material UI server rendering: https://mui.com/material-ui/guides/server-rendering/

## Useful issue/discussion search queries

Use these when updating the playbook:

```text
site:github.com/vercel/next.js hydration mismatch browser extension
site:github.com/vercel/next.js hydration mismatch next-themes
site:github.com/vercel/next.js hydration mismatch css-in-js app router
site:github.com/shadcn-ui/ui hydration error ThemeProvider
site:github.com/facebook/react hydration mismatch debug
```

## Maintainer note

This repo should prefer official docs and minimal reproductions over anecdotal fixes.
When adding a workaround, include:

- framework version;
- library version;
- reproduction code;
- reason the mismatch happens;
- whether the fix preserves SSR or disables it.
