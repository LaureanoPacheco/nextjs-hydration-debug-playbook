# No-SSR components

## The problem

Some components are genuinely browser-only:

- map widgets;
- chart libraries that touch `window` at module load;
- rich text editors;
- canvas/WebGL widgets;
- media players;
- browser extension integrations;
- animation libraries that measure layout immediately.

For these, preserving SSR may be more expensive than the value it provides.

## Use `dynamic(..., { ssr: false })`

```tsx
import dynamic from 'next/dynamic'

const BrowserOnlyChart = dynamic(() => import('./browser-only-chart'), {
  ssr: false,
  loading: () => <div>Loading chart…</div>,
})

export default function Page() {
  return <BrowserOnlyChart />
}
```

## Keep the boundary small

Bad:

```tsx
const Dashboard = dynamic(() => import('./dashboard'), { ssr: false })
```

Better:

```tsx
const Chart = dynamic(() => import('./chart'), { ssr: false })
```

Only the browser-only piece loses SSR.

## Trade-offs

No-SSR avoids hydration mismatch but sacrifices:

- server-rendered content for that component;
- SEO value for that component;
- first paint completeness;
- sometimes layout stability.

Use it deliberately.

## Checklist

- [ ] The component truly cannot render deterministically on the server.
- [ ] The no-SSR boundary is as small as possible.
- [ ] A stable loading/skeleton UI is provided.
- [ ] SEO-critical content is not hidden behind no-SSR.
- [ ] The root cause is documented in code comments.
