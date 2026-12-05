---
name: react-bits
description: Find, install, and adapt React Bits components for React interfaces when animated text, backgrounds, or interactive visual components are requested.
---

# react-bits

Use the official collection at https://reactbits.dev and its installation guide at
https://github.com/DavidHDev/react-bits. This is a community integration skill,
not the upstream collection itself. Installing this skill copies no UI components.

Inspect the app framework, package manager, TypeScript/JavaScript choice, styling,
React version, and aliases. Select only components needed for the requested design.
A component has four variants: JS-CSS, JS-TW, TS-CSS, TS-TW. Do not introduce
Tailwind into an app simply because an example uses it.

Read the component's current Code and dependencies before installation. Official
examples include `npx jsrepo@latest add https://reactbits.dev/r/SplitText-TS-CSS`
and `npx shadcn@latest add @react-bits/SplitText-TS-TW`. For shadcn, preserve existing
components.json and merge the registry `@react-bits` with URL
`https://reactbits.dev/r/{name}.json`; don't overwrite other registries. Check
current CLI flags before automating prompts. Existing component modifications
must survive retries. Respect the selected component's license and keep attribution.

Integrate the actual imported component, not a lookalike claimed as React Bits.
Review generated code for client-only APIs, SSR compatibility, required CSS,
keyboard behavior and cleanup. Provide reduced-motion alternatives and retain
accessible text semantics for animated lettering. Heavy WebGL effects should be
optional on mobile and never hide essential content. Run the build and inspect
both desktop and phone layouts. Report exactly which component and variant were
used; component availability is not evidence of rendering.
