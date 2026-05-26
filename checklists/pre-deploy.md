# Pre-deploy hydration checklist

Run this before deploying a Next.js app with SSR/App Router changes.

## Commands

```bash
npm run lint
npm run build
npm run start
node scripts/hydration-audit.mjs ./app ./src ./pages ./components
```

## Manual browser pass

- [ ] Load homepage with cache disabled.
- [ ] Load one auth/session-dependent page.
- [ ] Load one theme-dependent page.
- [ ] Load one page with dates/times/localized strings.
- [ ] Load one page with charts/maps/editors/widgets.
- [ ] Watch browser console for hydration warnings.

## Risky code review patterns

- [ ] `typeof window !== 'undefined'` used to branch rendered markup.
- [ ] `localStorage` or `sessionStorage` called outside effects.
- [ ] `window.matchMedia` called during render.
- [ ] `new Date()` called inside JSX.
- [ ] `Math.random()` called inside JSX.
- [ ] `suppressHydrationWarning` added without explanation.
- [ ] UI provider changed without checking official SSR docs.

## Deployment environment

- [ ] CDN HTML minification/mutation disabled or verified safe.
- [ ] Edge rewrites do not modify React-owned HTML.
- [ ] Third-party scripts do not mutate DOM before hydration.
- [ ] Server timezone/locale assumptions are explicit.
