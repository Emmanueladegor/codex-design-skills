# Verification report — 2026-12-05

## Skills installer

Tested on macOS with Python 3.12 and Git. A fresh isolated destination received
all **18 skills** from the final installer, including the three pinned upstream
repositories. A second run kept all existing skill folders and installed zero.
The eight bundled community skills passed the Codex skill frontmatter validator.

Eight unit tests passed:

- Dry-run performs no downloads or filesystem writes.
- A rerun preserves local skill edits.
- Download failure leaves the destination untouched.
- Copy failure rolls back newly created skill directories.
- Invalid existing directories are preserved, with an error.
- Existing destination symlinks are refused rather than followed.
- All bundled skills have valid frontmatter.
- Project scope writes only under the requested project.

UI UX Pro Max's installed Python search ran successfully and returned a result
for `minimalism`. Installed upstream references and scripts were included.
This checks installation and a real search workflow; it is not a controlled
multi-model evaluation of skill effectiveness. Codex discovery in another user's
account must still be checked after installation. GitHub CI for Windows and Linux
is configured but has not run before publication.

## Sample page

Created in a fresh Vite React TypeScript project; Node 24.21.0, npm 11.19.0.
Production compilation and source lint passed. The React Bits fetch script was
also run in an empty temporary directory and verified the downloaded checksum.
The fetched component is not part of the source archive. The final release ZIP
was extracted into a fresh temporary directory; `npm ci`, component fetch, lint,
and production build all passed from that extracted package.

Browser checks in the Codex in-app browser:

- Desktop rendering at 1280px; no horizontal overflow.
- Phone rendering at 390px; document width equals viewport width.
- Palette selection changes colors and shows Motion state feedback.
- GSAP replay and composition selection update the canvas.
- Embla next navigation reaches the final view and disables the next button.
- Lenis toggle enables/disables smoothing; normal anchor navigation works.
- Radix dialog opens on desktop and mobile; Escape closes it and restores focus
  to the trigger.
- Reduced-motion toggle disables replay and smoothing and displays static heading
  text. OS preference handling is implemented; an actual OS preference change
  was not exercised in this browser session.
- No browser console errors or warnings observed during tested interactions.
- axe-core WCAG A/AA check: **0 violations**, with manual-review results for
  `aria-prohibited-attr` and `color-contrast`. This is not a full accessibility audit.

Known limits: the demo intentionally loads several overlapping animation tools;
Vite reports a main chunk of roughly 544 KB minified / 187 KB gzip. It is a toolkit
showcase, not a recommendation to load all these libraries in every website.
21st.dev was not authenticated or tested. Screen-reader testing and the full
browser/device matrix remain future checks.

## Reproduce

```sh
python3 -m unittest discover -s tests -v
python3 install_design_tools.py --dest /path/to/new-test-directory
cd demo
npm ci
npm run setup:react-bits
npm run lint
npm run build
npm run dev
```

Repeat the interaction checks above. Use the development page's accessibility
button, inspect reported manual-review items, and test keyboard navigation.

## Claude Code support — 2026-12-08

All 12 Python installer tests pass, including isolated Claude project installs,
CLAUDE_CONFIG_DIR, explicit destinations, preservation, rollback, and upstream
notice copying. Claude Code is not installed on the test host: in-app discovery,
model behavior, and optional upstream hooks have not been verified.
