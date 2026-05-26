# Contributing

Thanks for improving the playbook.

## What makes a good contribution

A good PR adds one of these:

- a minimal reproducible example;
- a precise root cause;
- a before/after fix;
- a checklist improvement;
- a reference to official docs or a high-signal GitHub issue;
- a new audit rule with low false positives.

## Required format for new examples

Each example should include:

```text
examples/NN-name/
├─ README.md
├─ package.json
├─ app/
│  ├─ layout.tsx
│  └─ page.tsx
└─ next.config.mjs
```

The README must explain:

1. why the bad version mismatches;
2. how to run it;
3. how to fix it;
4. what trade-off the fix makes.

## Style guide

- Prefer small code snippets.
- Explain the first render, not only the final UI.
- Avoid cargo-cult fixes.
- Do not recommend `suppressHydrationWarning` without explaining the risk.
- Preserve SSR where it matters.

## Commit style

Use simple conventional-ish commits:

```text
docs: add next-themes mount gate example
examples: add invalid table nesting fixture
scripts: flag crypto.randomUUID in render
```
