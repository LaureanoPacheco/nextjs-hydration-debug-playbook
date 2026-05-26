# CDN, proxy or edge HTML mutation

## The problem

Hydration can fail even when your server code is deterministic if another layer mutates HTML before it reaches the browser.

Possible sources:

- CDN auto-minification;
- edge middleware rewriting response HTML;
- A/B testing scripts modifying content before hydration;
- security products injecting attributes/scripts;
- translation/localization proxies;
- ad/analytics tools injecting DOM nodes.

## Signature

- Works locally with `npm run build && npm run start`.
- Fails only on the deployed domain.
- Fails only behind a specific CDN/proxy.
- Server response differs from browser DOM before React finishes loading.

## Debug method

Fetch raw HTML:

```bash
curl -s https://your-site.example > server.html
```

Save the pre-hydration DOM from DevTools or with JavaScript disabled, then diff.

```bash
diff -u server.html browser.html | head -100
```

## Fixes

- Disable HTML minification/mutation at the CDN layer.
- Move A/B test changes into React-rendered data, not pre-hydration DOM mutation.
- Avoid rewriting text nodes that React owns.
- Inject third-party scripts after hydration when possible.

## Checklist

- [ ] Production build works locally.
- [ ] CDN/proxy can be bypassed for test.
- [ ] Raw server HTML captured.
- [ ] Browser DOM captured before hydration if possible.
- [ ] HTML mutation feature disabled or scoped away from React root.
