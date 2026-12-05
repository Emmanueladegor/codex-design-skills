---
name: embla-carousel
description: Build or troubleshoot responsive, touch-friendly carousels with Embla, including navigation state and accessibility.
---

# embla-carousel

Community skill. Use the installed release's guide at
https://www.embla-carousel.com/get-started/react/ (the site may redirect to newer
docs; do not apply prerelease APIs to a stable installed version). For React the
package is embla-carousel-react. Inspect existing layout and install only needed
plugins. Avoid autoplay unless the user or product requires it.

Connect the viewport ref from useEmblaCarousel. Make the viewport overflow hidden,
its child track flex, and each slide a nonshrinking flex item with a deliberate
basis. Keep min-width: 0 on slides. Navigation buttons should be outside the drag
viewport and have accessible names. Derive previous/next disabled states from the
API and update them on select/reInit. Remove listeners on cleanup.

Provide a region name and understandable position indicators. A slide's visual
position must not make its hidden links unexpectedly reachable. If autoplay is
requested, provide pause/resume and stop for user interaction, focus, and reduced
motion. Test drag, button navigation, responsive resizing, first/last states,
keyboard access and unmount cleanup.
