# Sources and ownership

This is an independent toolkit maintained by Emmanueladegor. It is not endorsed by
OpenAI, Anthropic, or the named tool vendors. Names and trademarks belong to their owners.

The installer downloads these upstream skills directly at the reviewed commits
in `upstream.json`. They are not reauthored as community skills:

- [Impeccable](https://github.com/pbakaus/impeccable): Paul Bakaus and contributors.
- [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill): upstream authors and contributors.
- [GSAP Skills](https://github.com/greensock/gsap-skills): GreenSock and contributors.

New upstream installs retain their root LICENSE (and Impeccable NOTICE.md) in
each installed skill folder. Impeccable is Apache-2.0; UI UX Pro Max and GSAP
skills are MIT. This does not change the separate GSAP runtime license.

Review each upstream repository's license and notices before redistribution.
Downloaded skills may include launchers or scripts; the installer copies those
files but does not execute them. Impeccable may download its engine on first use.

The eight folders in `skills/` are original community integration guidance with
links to the relevant official documentation. They are not vendor-authored skills.
Installing them does not connect 21st.dev or install npm dependencies.

The demo fetches React Bits SplitText separately from its official registry;
its source is excluded from the repository and release ZIP. The retained
[license](demo/licenses/react-bits-LICENSE.md) governs its use. The demo's source
manifest records the URL and content checksum. Do not apply the toolkit's MIT
license to React Bits or publish the downloaded component as part of a component pack.

GSAP, Lenis, Motion, Lucide, Radix, Embla, React, and axe-core are installed through
npm only in the demo and retain their package licenses. See `demo/package-lock.json`.
The illustrative compositions are original CSS shapes; no stock images are used.
