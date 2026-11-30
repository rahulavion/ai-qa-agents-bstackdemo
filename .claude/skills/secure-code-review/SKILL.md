---
name: secure-code-review
description: Checklist for reviewing a PR diff for security and correctness defects, with a risk-scoring rubric. Use for whitebox testing when a PR is supplied.
---

# Whitebox PR review

## Read the diff in this order
1. What behaviour changed (entry points: routes, handlers, UI actions)? 2. What data crosses a trust boundary? 3. What changed in auth, permissions, config, dependencies, migrations?

## Look for
- **Access control:** missing authz on new routes; IDs from the client trusted; role checks only in the UI.
- **Injection:** string-built SQL/NoSQL/shell/template; unsanitised HTML (`innerHTML`, `dangerouslySetInnerHTML`, `v-html`); unvalidated redirect targets; path traversal; unsafe deserialisation.
- **Input validation:** missing length/type/range checks; client-only validation; mass assignment.
- **Auth/session:** tokens in localStorage or URLs; weak hashing; missing expiry/invalidation; secrets or keys committed (`grep` for `key`, `secret`, `token`, `password`).
- **Crypto and data:** home-made crypto, weak randomness (`Math.random` for tokens), PII in logs, missing HTTPS.
- **Concurrency and state:** race conditions, double submit, non-atomic updates, TOCTOU.
- **Error handling:** swallowed errors, stack traces to users, fail-open behaviour.
- **Dependencies:** new or bumped packages (known CVEs, abandoned, typosquats), lockfile changes, CI/workflow changes with secrets.
- **Tests:** changed logic with no test change; removed or skipped tests; new branches uncovered.

## Output rules
- Cite file and line/hunk for every finding. Distinguish proven defects from suspicions.
- Map each finding to the test-case ids that should catch it; propose new cases where none do.
- **riskScore (0-10):** 0-2 cosmetic/docs; 3-4 low-risk logic; 5-6 business logic or data handling changed; 7-8 auth, payments, data access or input handling changed; 9-10 clear exploitable defect or removed safeguards.
