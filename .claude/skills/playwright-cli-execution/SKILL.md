---
name: playwright-cli-execution
description: How to drive a browser reliably with playwright-cli for test execution and evidence capture, including flaky-click workarounds. Use for any browser-based testing.
---

# Driving playwright-cli reliably

- One command per Bash call, always with your session flag (`-s=<name>`). Start with `open <url>`, end with `close`.
- Run `playwright-cli --help` when unsure; don't guess flags.
- **Find before you act:** `snapshot` gives element refs; `find <text>` searches the snapshot. Re-snapshot after every navigation or large DOM change, because refs go stale.
- **Wait by state, not time:** re-`snapshot`/`find` until the expected element or text appears; avoid fixed sleeps.
- **If `click` is flaky or intercepted** (overlays, animations, tiny icons): dismiss overlays first, scroll the element into view, retry once, then fall back to `eval` with `document.querySelector(...).click()`. Note in the result that you used the fallback.
- **State checks with `eval`:** read `localStorage`, `sessionStorage`, URL, element counts, computed text. Prefer assertions on observable text/state over screenshots.
- **Evidence:** screenshot at the end of every case and at every failure, named `<case-id>.png` (add `-step` for extras). Capture the actual text seen.
- **Record selectors:** note role/name/text/ids that worked, and any you guessed, so the automation engineer can reuse them.
- **Isolation:** each case should state its own preconditions (login, empty cart). Reload or re-login to reset when a case depends on a clean state.
- **Verdicts:** PASS only when the expected result was observed. FAIL with the actual result and a one-line defect. BLOCKED when you could not execute, with the reason.
