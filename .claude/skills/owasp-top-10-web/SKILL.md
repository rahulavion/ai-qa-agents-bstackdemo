---
name: owasp-top-10-web
description: OWASP Top 10 (2021) checklist with concrete, non-destructive browser probes for each category. Use when doing exploratory security testing of a web app.
---

# OWASP Top 10 (2021) — browser-level probes

Only probe sites you are authorised to test. Use harmless markers (e.g. `qa-probe-1337`), never destructive payloads. For each category: what to try, what a finding looks like. Record "checked, OK" results too.

| ID | Category | Probes with playwright-cli | Finding looks like |
|---|---|---|---|
| A01 | Broken Access Control | Open authenticated URLs while logged out; change IDs/usernames in URL and API query strings (`eval` + `fetch`); access another user's resources; try admin paths | Data or pages returned without the right session; other users' data readable |
| A02 | Cryptographic Failures | Site served over HTTP? Mixed content? Secrets/tokens in URL, storage or responses; cookies missing `Secure`; sensitive data cached | Plaintext credentials/tokens, HTTP endpoints, weak transport |
| A03 | Injection (SQLi, XSS, template) | Benign probes in every input and URL param: `'`, `"`, `<img src=x onerror=window.__xss=1>`, `{{7*7}}`; check if `window.__xss` set or output reflected unescaped | Error stacks from `'`, script/HTML executed, `49` rendered |
| A04 | Insecure Design | Business-logic abuse: negative/zero/huge quantities, skip steps (go straight to /checkout), reuse coupons, race double-submit | Flow permits impossible states (negative total, order without payment/login) |
| A05 | Security Misconfiguration | Response headers (CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, HSTS); `X-Powered-By`; verbose errors; default creds; directory listing; exposed `/.git`, `/api`, source maps | Missing headers, stack traces, debug endpoints, version disclosure |
| A06 | Vulnerable & Outdated Components | Identify libraries/versions from bundles, headers, console; note known-CVE versions | Outdated framework/library with a public CVE (cite version, don't exploit) |
| A07 | Identification & Auth Failures | Session in cookie vs storage; logout really invalidates; session after logout via back button; weak/predictable tokens; username enumeration via error text; no lockout/rate limit (try ≤5 attempts only) | Client-side-only auth, session survives logout, different errors for valid/invalid users |
| A08 | Software & Data Integrity Failures | Third-party scripts without SRI; client-trusted data (prices, roles, IDs in storage or hidden fields) modified before submit | Server accepts tampered client values |
| A09 | Logging & Monitoring Failures | Can't verify server-side from the browser; note verbose client logs, absent audit trail hints, no alerting on repeated failures | Informational only; state the limit honestly |
| A10 | SSRF | Look for params taking URLs (`?url=`, `redirect=`, webhooks, image fetchers); try an obviously-safe external URL you control | Server fetches attacker-supplied URL (do not target internal hosts) |

## Method
1. Map: pages, forms, inputs, API calls (watch network/`eval` fetch), storage, cookies.
2. Run each applicable row; skip rows that don't apply and say why.
3. For each finding capture: category, severity, evidence (request/response snippet or screenshot), repro steps, fix.
