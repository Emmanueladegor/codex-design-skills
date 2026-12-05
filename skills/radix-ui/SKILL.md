---
name: radix-ui
description: Build or repair accessible dialogs, tabs, menus, popovers, and other React controls with Radix Primitives.
---

# radix-ui

Community skill. Read https://www.radix-ui.com/primitives/docs/overview/introduction
and the chosen primitive's API for the installed version. Inspect whether the
project already uses individual @radix-ui/react-* packages, the radix-ui package,
or a wrapper such as shadcn/ui; extend that pattern instead of duplicating it.

Radix provides interaction behavior, not a finished visual theme. Compose its Root,
Trigger, Content and required semantic parts. Dialogs need a Title and a description
or the documented deliberate omission. Use asChild only with one suitable element
that forwards props/ref. Keep controlled state and callbacks paired. Account for
portals when styling, testing, and handling nested scrolling.

Preserve focus trapping/restoration and Escape behavior. Don't override keyboard
handlers in ways that cancel primitive navigation. Verify focus returns to the
trigger after close, tab/arrow behavior, outside-click behavior, accessible names,
and viewport fit. Test with reduced motion and touch. Passing a build does not
prove correct accessibility.
