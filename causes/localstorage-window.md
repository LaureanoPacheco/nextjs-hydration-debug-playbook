# Browser-only APIs during render

## The problem

Hydration expects the server output and the first browser render to match. Browser-only APIs cannot run on the server and often return user-specific values in the browser.

Common risky APIs:

- `window`
- `document`
- `navigator`
- `localStorage`
- `sessionStorage`
- `matchMedia`
- `ResizeObserver`
- `IntersectionObserver`

## Bad

```tsx
'use client'

export function ThemeName() {
  const theme = localStorage.getItem('theme') ?? 'system'
  return <span>{theme}</span>
}
```

Why it fails: the server cannot know `localStorage`. If the server renders `system` and the browser renders `dark`, the first render differs.

## Good: read after mount

```tsx
'use client'

import { useEffect, useState } from 'react'

export function ThemeName() {
  const [theme, setTheme] = useState('system')

  useEffect(() => {
    setTheme(localStorage.getItem('theme') ?? 'system')
  }, [])

  return <span>{theme}</span>
}
```

## Good: render a stable shell

```tsx
'use client'

import { useEffect, useState } from 'react'

export function ViewportWidth() {
  const [width, setWidth] = useState<number | null>(null)

  useEffect(() => {
    const update = () => setWidth(window.innerWidth)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return <span>{width === null ? 'Measuring…' : `${width}px`}</span>
}
```

The first render is always `Measuring…` on both server and browser.

## When to use `useSyncExternalStore`

Use it when you need a value that subscribes to browser state and also has a stable server snapshot.

```tsx
'use client'

import { useSyncExternalStore } from 'react'

function subscribe(callback: () => void) {
  window.addEventListener('resize', callback)
  return () => window.removeEventListener('resize', callback)
}

function getSnapshot() {
  return window.innerWidth
}

function getServerSnapshot() {
  return 0
}

export function Width() {
  const width = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  return <span>{width === 0 ? 'Measuring…' : `${width}px`}</span>
}
```

## Checklist

- [ ] No browser API is called at module top level.
- [ ] No browser API is called during render unless there is a stable server snapshot.
- [ ] Initial state matches server output.
- [ ] Effects update the UI after hydration, not before.
- [ ] Browser-only libraries are wrapped in a no-SSR component if needed.
