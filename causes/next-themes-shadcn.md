# Theme providers, `next-themes` and shadcn/ui

## The problem

Theme switching often changes attributes on `<html>`:

- `class="dark"`
- `data-theme="dark"`
- inline `style` such as `color-scheme`

The server may not know the user's stored theme. The browser may read it from storage before or during hydration. That can produce mismatched attributes or text.

## Safe provider placement

A typical App Router layout keeps the provider in a Client Component and uses a narrow `suppressHydrationWarning` on `<html>` when the theme library intentionally mutates it.

```tsx
// app/layout.tsx
import { ThemeProvider } from '@/components/theme-provider'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
```

```tsx
// components/theme-provider.tsx
'use client'

import { ThemeProvider as NextThemesProvider } from 'next-themes'
import type { ThemeProviderProps } from 'next-themes'

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
```

## Bad: rendering theme-dependent text before mount

```tsx
'use client'

import { useTheme } from 'next-themes'

export function ThemeLabel() {
  const { theme } = useTheme()
  return <span>Theme: {theme}</span>
}
```

`theme` can be `undefined` or differ during the first render.

## Good: mount gate for theme-dependent UI

```tsx
'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'

export function ThemeLabel() {
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme } = useTheme()

  useEffect(() => setMounted(true), [])

  if (!mounted) return <span>Theme: system</span>

  return <span>Theme: {resolvedTheme}</span>
}
```

## Checklist

- [ ] Provider is a Client Component.
- [ ] Root layout has `suppressHydrationWarning` only if the theme library mutates `<html>`.
- [ ] Theme-dependent UI waits until mounted or renders a stable fallback.
- [ ] Storage key/default theme is consistent.
- [ ] The warning is not hiding unrelated mismatches inside the page body.
