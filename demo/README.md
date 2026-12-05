# Form & Field sample

A separate React app used to test design-tool integrations. It is not the installer.

```sh
npm ci
npm run setup:react-bits
npm run dev
```

Use Node 22.12+; Node 24 was tested. The React Bits setup needs internet and verifies
its component checksum. It preserves modified local component files by refusing
to overwrite them. Read `licenses/react-bits-LICENSE.md` for component usage terms.

The page uses GSAP, Lenis, Motion, Lucide, Radix, Embla, and an official React Bits
SplitText component. axe-core is loaded only in development when the check button
is clicked. No 21st account is connected. The reduced-motion switch and OS preference
disable decorative animation and smoothing.

`npm run lint` and `npm run build` validate source and production compilation.
`npm run preview` serves the production build. Browser interaction checks are
recorded in ../docs/TESTING.md, not claimed as an exhaustive accessibility audit.
