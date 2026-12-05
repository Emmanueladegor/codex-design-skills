---
name: axe-accessibility
description: Run axe-core accessibility checks against a rendered web page and fix actionable violations, with manual keyboard verification.
---

# axe-accessibility

Community skill. Reference https://github.com/dequelabs/axe-core. Use a browser
integration already available; install axe-core as a development dependency only
when needed in a project. Run against a fully rendered page, including meaningful
states such as open dialogs and expanded menus. Do not run DOM checks in plain
Node without an actual browser document.

Capture violations, affected selectors, rule IDs, and impact. Prioritize semantics,
accessible names, contrast, focus handling and relationships. Retest after changes.
Do not hide elements, disable rules or suppress findings just to obtain a clean
report. Mark incomplete results for manual review. Avoid shipping the test engine
in the production bundle.

A zero-violation result covers only automated checks on the tested state. Also
check Tab/Shift+Tab, Escape, focus restoration, touch targets, zoom, reduced motion,
and screen-reader reading order when available. Report URL/state, viewport,
checks run and unresolved limitations; never call an automated pass a complete
accessibility certification.
