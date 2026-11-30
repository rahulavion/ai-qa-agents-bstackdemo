---
name: owasp-api-top-10
description: OWASP API Security Top 10 (2023) checks for the JSON/REST endpoints a web app calls. Use when the app talks to an API (found via network inspection or bundle analysis).
---

# OWASP API Security Top 10 (2023)

Discover endpoints from the network panel, `eval` with `performance.getEntriesByType('resource')`, and JS bundles. Use `eval` with `fetch` for read-only requests. No mutating requests against real data unless it is clearly a demo environment and the effect is harmless and reversible.

| ID | Risk | Check |
|---|---|---|
| API1 | Broken Object Level Authorization | Change object IDs / user names in paths and query strings; does another user's object come back without their session? |
| API2 | Broken Authentication | Call endpoints with no token, an invalid token, an expired token; are tokens in URLs or plain storage? |
| API3 | Broken Object Property Level Authorization | Does the response expose fields the UI never shows (emails, internal flags, hashes)? Can extra fields be written (mass assignment)? |
| API4 | Unrestricted Resource Consumption | Pagination/size limits present? Large `limit`/`page` values? Mention missing rate limits; do not flood |
| API5 | Broken Function Level Authorization | Try admin/privileged endpoints and HTTP verbs (`PUT`/`DELETE` via `OPTIONS` first) as a normal user |
| API6 | Unrestricted Access to Sensitive Business Flows | Can checkout/signup/coupon flows be automated or repeated without any control? |
| API7 | Server Side Request Forgery | Endpoints accepting URLs; test with a harmless external URL only |
| API8 | Security Misconfiguration | CORS (`Access-Control-Allow-Origin: *` with credentials), missing headers, verbose errors, unneeded verbs |
| API9 | Improper Inventory Management | Old versions (`/v1`), undocumented/debug endpoints, `/swagger`, `/openapi.json`, `/graphql` introspection |
| API10 | Unsafe Consumption of APIs | Client trusts third-party API data without validation (note only) |

Report per endpoint: method, path, auth required (y/n), what leaked, severity, fix.
