---
name: motion-react
description: Implement React transitions, layout animation, presence, and gestures using Motion when the user chooses Motion or a React interaction calls for it.
---

# motion-react

Community skill. Check https://motion.dev/docs/react-installation and the specific
API documentation for the installed version. Add `motion` with the existing
package manager only for an actual implementation. Import React APIs from
`motion/react`. Do not confuse Motion with a separately installed legacy
framer-motion package or migrate existing code without reason.

Choose motion components for state-driven React animation; use layout for layout
changes and AnimatePresence for exit behavior with stable keys. Keep exiting
children inside the presence boundary. In SSR frameworks, put hooks and interactive
animation in the appropriate client boundary. Do not put randomness or window
access in server rendering. Respect useReducedMotion and dynamic preference
changes. A reduced-motion setting should remove large movement while preserving
state changes. Avoid perpetual decorative loops.

Never animate the same element property with Motion and GSAP simultaneously.
Keep drag bounds, touch behavior, focus order, and accessible button semantics.
Test interrupted/repeated interactions, unmounting, keyboard use, narrow screens,
and reduced motion. Report rendered behavior rather than just dependency installation.
