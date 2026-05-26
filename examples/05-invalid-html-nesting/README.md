# 05 - Invalid HTML nesting

This example shows markup that browsers may rewrite before React hydrates.

## Bad pattern

```tsx
<p>
  Text
  <div>Invalid child</div>
</p>
```

## Fix

Make block elements siblings instead of children of `<p>`.
