---
name: test-design-techniques
description: Test design methods for planning a compact, high-value test suite from a user flow or PR - risk-based prioritisation, equivalence classes, boundaries, state transitions, exploratory charters. Use when writing the test plan.
---

# Designing the test plan

1. **Parse the ask.** Extract actors, features, data, preconditions and the success criteria from the flow or the PR.
2. **Risk-rank.** Score each feature by impact x likelihood (money, auth, data loss, new/changed code = high). P0 = critical path and anything the PR touches; P1 = important alternates; P2 = polish.
3. **Pick techniques per feature**
   - *Equivalence partitioning and boundary values* for inputs (empty, min, max, max+1, invalid type).
   - *State transitions* for toggles and flows (logged out/in, liked/unliked, empty/non-empty cart).
   - *Decision tables* for rule combinations (filters x sort, vendor x price).
   - *Error guessing* from common defects: persistence, double-submit, back button, session expiry, rounding.
   - *Pairwise* when many options combine.
4. **Cover the shapes:** happy path, negative, edge, persistence/reload, permission/anonymous, UI/responsive, one security case.
5. **PR input:** derive a case for every changed behaviour and every risk the whitebox review flags; add a regression case for adjacent behaviour.
6. **Keep it small:** 6-10 cases. Each has id, title, priority, type, preconditions, atomic steps, one clear expected result.
7. **Security focus areas:** choose 3-6 relevant to the app (auth/session, access control, input handling, client storage, headers, business logic, API exposure).
