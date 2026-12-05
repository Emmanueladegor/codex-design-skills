---
name: lucide-icons
description: Choose and integrate Lucide SVG icons in interfaces with consistent sizing, accessible labels, and small imports.
---

# lucide-icons

Community skill. Consult https://lucide.dev/guide/react for React or the matching
framework package. Reuse the project's existing icon system when appropriate;
otherwise install only the relevant package, such as lucide-react.

Use explicit named imports so unused icons can be removed from the bundle. Verify
icon names against the installed version. Keep stroke weight and optical size
consistent; don't stretch SVG viewboxes. Decorative icons accompanying text should
be hidden from assistive technology. Icon-only controls need an accessible name
on the control, a visible focus ring, and an adequate hit target. A tooltip alone
is not a sufficient accessible name. Use real buttons/links, not clickable SVGs.

Ensure icons remain legible on hover, focus, disabled, and selected states. Test
keyboard and screen-reader names through DOM inspection. Avoid dynamic imports of
the entire icon set unless the product truly needs an icon picker.
