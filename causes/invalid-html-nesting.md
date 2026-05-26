# Invalid HTML nesting

## The problem

The browser parser can rewrite invalid HTML before React hydrates it. React expects one tree, but the browser gives it another.

Common offenders:

```tsx
<p>
  Text
  <div>Invalid: div inside p</div>
</p>

<a href="/one">
  Outer link
  <a href="/two">Invalid nested link</a>
</a>

<button>
  Save
  <button>Invalid nested button</button>
</button>
```

## Good

```tsx
<div>
  <p>Text</p>
  <div>Valid sibling</div>
</div>
```

```tsx
<div>
  <a href="/one">Outer link</a>
  <a href="/two">Second link</a>
</div>
```

```tsx
<div>
  <button>Save</button>
  <button>Cancel</button>
</div>
```

## Table-specific checks

Make table structure explicit:

```tsx
<table>
  <thead>
    <tr><th>Name</th></tr>
  </thead>
  <tbody>
    <tr><td>Ada</td></tr>
  </tbody>
</table>
```

Browsers may insert missing table elements automatically, which can change the DOM React hydrates.

## Debug method

1. Copy the server-rendered HTML around the failing component.
2. Paste it into an HTML validator.
3. Inspect the browser DOM in DevTools.
4. Compare whether the browser inserted, moved or closed tags.

## Checklist

- [ ] No `<div>`, `<section>`, `<ul>`, `<ol>`, `<table>` directly inside `<p>`.
- [ ] No nested `<a>`.
- [ ] No nested `<button>`.
- [ ] Tables have explicit `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>` structure.
- [ ] Markdown/MDX content is checked for invalid generated markup.
