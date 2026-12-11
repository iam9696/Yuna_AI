# Technology: GSAP review

Animation written with GSAP 3 is defective when:
- it uses a plugin that is not imported from its own `gsap` module or not registered with `gsap.registerPlugin` before use;
- a component creates tweens, timelines or ScrollTriggers outside a `gsap.context()` or a `useGSAP` hook, or leaves them running after it unmounts;
- an animation that applies only under a media query is created outside `gsap.matchMedia()`;
- animations that run in sequence are chained through hand-computed delays instead of position parameters on one `gsap.timeline()`;
- a tween moves or resizes an element by animating `top`, `left`, `width` or `height` instead of transform properties and `opacity`.
