---
name: qa-severity-and-reporting
description: Severity rubric, verdict rules and report conventions for QA results. Use when combining agent outputs and writing the final report.
---

# Severity and verdict rules

**Functional defect severity**
- Blocker: main flow impossible (cannot login, cannot check out).
- Major: feature broken or data lost (likes lost on reload).
- Minor: workaround exists, wrong but non-blocking.
- Trivial: cosmetic.

**Security severity (CVSS-like judgement)**
- Critical: unauthenticated takeover, data breach, RCE.
- High: exploitable access-control break, stored XSS, sensitive data exposure.
- Medium: needs preconditions, client-side-only auth, missing key protections with real impact.
- Low: hardening gaps (missing headers) without a demonstrated exploit.
- Info: observations with no direct risk.

**Verdict:** red if any FAIL or high/critical finding; amber for BLOCKED cases or medium findings; green otherwise. Show passed/total.

**Reporting rules**
- Use sub-agent results verbatim; do not upgrade a BLOCKED or unverified item to PASS.
- Group repeated failures under one root cause and say which cases it explains.
- Lead with the verdict and top 3 issues; then evidence, repro and fix per item.
- State gaps plainly: what was not covered, what was inferred rather than observed, and that generated scripts were not executed.
- Cite evidence: screenshot, observed text, request/response snippet.
