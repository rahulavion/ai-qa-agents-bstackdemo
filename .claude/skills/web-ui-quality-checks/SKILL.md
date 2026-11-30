---
name: web-ui-quality-checks
description: UI, responsive, accessibility and robustness checks to add to functional web testing. Use to broaden coverage beyond the happy path.
---

# UI and robustness checks

- **Responsive:** `resize` to 375x812, 768x1024, 1440x900; check clipped text, overlapping header/banner, horizontal scroll, tap targets (>= 44px), menus reachable.
- **Accessibility basics:** every control has an accessible name in the snapshot; images have alt text; form fields have labels; focus order and visible focus via Tab; headings in order; colour contrast on key text; keyboard-only completion of the main flow.
- **State and persistence:** reload mid-flow, back/forward buttons, deep-link to inner pages while logged out and in, sign out then in, second tab.
- **Input validation:** empty, whitespace, very long, special characters, emoji, leading/trailing spaces, invalid formats; confirm clear inline errors and no silent failure.
- **Error states:** offline/slow response (note only), 404 route, direct URL to a protected page.
- **Console health:** list errors/warnings seen during the flow; failed network requests; 4xx/5xx responses.
- **Visual sanity:** broken images, missing fonts, placeholder text, wrong currency/format, truncated labels.
- **Performance smell:** obviously slow loads, layout shift, spinner that never ends (record timings, no hard thresholds).
