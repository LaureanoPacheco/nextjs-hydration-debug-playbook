# Browser extensions modifying HTML

## The problem

Some hydration warnings are not caused by your app. They happen because a browser extension modifies the DOM before React hydrates.

Examples:

- password managers adding attributes or buttons;
- grammar/spell tools adding spans;
- translation extensions changing text;
- crypto wallet extensions injecting scripts or attributes;
- accessibility tools altering markup.

## Signature

- The bug appears only for some developers or users.
- It disappears in incognito/private mode with extensions disabled.
- The mismatch includes unknown attributes on `<html>`, `<body>` or form inputs.
- Production server HTML does not contain the mismatched attributes.

## Debug method

1. Reproduce in a normal browser window.
2. Reproduce in incognito/private mode with extensions disabled.
3. Compare the DOM attributes in DevTools.
4. Check whether the server response contains those attributes.
5. If not, document the extension as the cause.

## What not to do

Do not rewrite your app to match extension-mutated markup.

## Possible mitigation

If an extension mutates `<html>` or `<body>` and the warning is noisy but harmless, you may need a narrow escape hatch. Keep the comment explicit:

```tsx
// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
```

Use this only when you understand the mismatch. Do not use it as a blanket fix.

## Checklist

- [ ] Incognito/private mode tested.
- [ ] Extensions disabled during reproduction.
- [ ] Server HTML compared with browser DOM.
- [ ] Unknown attributes identified.
- [ ] Workaround documented with extension name if known.
