---
name: client-side-security
description: Checks for browser-side security - storage, cookies, response headers, CSP, DOM XSS sinks, third-party scripts, clickjacking, open redirects. Use alongside the OWASP skills.
---

# Client-side security checklist

Run via `playwright-cli eval` on the live page.

- **Storage:** dump `localStorage`, `sessionStorage`, `document.cookie`, IndexedDB names. Flag tokens, passwords, PII, role/price data stored client-side.
- **Cookies:** need `HttpOnly`, `Secure`, `SameSite`. `document.cookie` showing a session cookie means it is not HttpOnly.
- **Headers:** `fetch(location.href).then(r=>[...r.headers])`. Expect CSP, X-Content-Type-Options: nosniff, X-Frame-Options or frame-ancestors, Referrer-Policy, Permissions-Policy, HSTS (HTTPS). Flag `X-Powered-By`/`Server` version leakage.
- **CSP quality:** `unsafe-inline`, `unsafe-eval`, wildcard hosts, missing `object-src`/`base-uri`.
- **DOM XSS sinks:** search bundles/inline scripts for `innerHTML`, `outerHTML`, `document.write`, `eval`, `dangerouslySetInnerHTML`, `location.hash` and `postMessage` handlers without origin checks.
- **Third-party scripts:** list `<script src>` hosts; missing `integrity` (SRI) on CDN scripts.
- **Clickjacking:** can the page be framed (no XFO/frame-ancestors)?
- **Open redirect:** params like `next=`, `redirect=`, `returnUrl=` pointing to an external host.
- **Forms:** `autocomplete` on password/card fields, CSRF token or SameSite protection on state-changing requests, password in GET.
- **Console/network leakage:** stack traces, API keys, internal hostnames, source maps exposed.
