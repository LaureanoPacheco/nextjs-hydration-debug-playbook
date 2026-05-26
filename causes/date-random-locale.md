# Date, randomness, locale and generated IDs

## The problem

These values can differ between the server render and the first browser render:

- `new Date()`
- `Date.now()`
- `Math.random()`
- `crypto.randomUUID()`
- `toLocaleString()` / `toLocaleDateString()` / `Intl.DateTimeFormat`
- request-time data that changes between render and hydration
- A/B testing values generated separately on server and client

## Bad

```tsx
export default function Page() {
  return (
    <main>
      <p>Rendered at {new Date().toLocaleString()}</p>
      <p>Lucky number: {Math.random()}</p>
    </main>
  )
}
```

## Good: pass a stable server value

```tsx
export default function Page() {
  const renderedAt = new Date().toISOString()

  return <Timestamp iso={renderedAt} />
}

function Timestamp({ iso }: { iso: string }) {
  return <time dateTime={iso}>{iso}</time>
}
```

## Good: enhance after mount

```tsx
'use client'

import { useEffect, useState } from 'react'

export function LocalTime({ iso }: { iso: string }) {
  const [label, setLabel] = useState(iso)

  useEffect(() => {
    setLabel(new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso)))
  }, [iso])

  return <time dateTime={iso}>{label}</time>
}
```

The first render uses the ISO string everywhere. After hydration, the browser can replace it with a local label.

## Escape hatch: `suppressHydrationWarning`

Use this only for truly unavoidable one-level text/attribute mismatches.

```tsx
<time dateTime={iso} suppressHydrationWarning>
  {new Date(iso).toLocaleString()}
</time>
```

Do not use it to silence unknown bugs. It can hide mismatches that should be fixed.

## Checklist

- [ ] `Date` calls are not inside frequently rendered JSX unless the value is stable.
- [ ] Locale formatting either happens on the server consistently or after mount.
- [ ] Random values are generated once and passed as data.
- [ ] IDs used in markup are stable.
- [ ] `suppressHydrationWarning` has a comment explaining why it is unavoidable.
