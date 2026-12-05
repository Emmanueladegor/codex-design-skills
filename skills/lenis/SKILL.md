---
name: lenis
description: Add or troubleshoot Lenis smooth scrolling in a website, including React lifecycle cleanup, reduced motion, anchors, nested scroll areas, and GSAP ScrollTrigger synchronization. Use when smooth scrolling is requested or existing Lenis integration needs repair.
---

# Lenis integration

Community skill maintained by this toolkit; not an official Lenis skill.
Installing this skill does not install Lenis into a website.

Inspect the framework, existing scroll owner, and package manager before editing.
Use the current `lenis` package (not the old `@studio-freight/lenis` name). Add it
with the project's package manager only when implementing scrolling. Preserve
working native scroll when smooth scrolling is unnecessary.

Read the [official README](https://github.com/darkroomengineering/lenis) for the
installed version's options, and use its React instructions when adopting an
existing ReactLenis provider. Import `lenis/dist/lenis.css` where global CSS belongs.
Create one root scrolling owner; do not combine Lenis and ScrollSmoother on it.

For a simple client-side integration, create `new Lenis({autoRaf: true, anchors: true})`
after mount, and call `destroy()` on teardown. Do not also drive `raf()` yourself.
In React, create the instance inside an effect, not at module scope. Keep Strict
Mode's setup/cleanup cycle safe. If a provider already owns scrolling, use it
rather than creating another instance.

Check `prefers-reduced-motion` before creating a smoothing instance. Respond to
preference changes by destroying/recreating it or use native scrolling throughout.
Keep hash navigation, keyboard scrolling, focus movement, and scroll restoration
working. Test modal and nested scroll containers; use the documented `data-lenis-prevent`
mechanism where nested controls must retain their own scrolling.

When GSAP ScrollTrigger must share a clock, use `autoRaf: false`, subscribe
`lenis.on('scroll', ScrollTrigger.update)`, and add a named GSAP ticker callback
that calls `lenis.raf(time * 1000)` (GSAP time is seconds, Lenis expects milliseconds).
Remove that exact callback, unsubscribe, and destroy Lenis during cleanup.
Consider existing app-wide ticker settings before changing lag smoothing. Never
leave two animation loops driving one instance. Refresh ScrollTrigger after
meaningful layout changes, not on every animation frame.

Verify wheel/touchpad movement, anchor links, keyboard navigation, route transitions,
modal scrolling, reduced motion, and cleanup after unmount. Report actual browser
observations separately from successful package installation.
