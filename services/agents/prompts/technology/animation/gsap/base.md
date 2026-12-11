# Technology: GSAP

Constraints for animation written with GSAP 3:
- Each plugin (`ScrollTrigger`, `Flip`, `SplitText`…) is imported from its own `gsap` module and registered with `gsap.registerPlugin` before any animation uses it.
- The tweens, timelines and ScrollTriggers a component creates are created inside a `gsap.context()`, or the `useGSAP` hook that wraps one, and reverted when that component unmounts.
- An animation that applies only under a media query is created inside `gsap.matchMedia()`, which reverts it when the query stops matching.
- Animations that run in sequence sit on one `gsap.timeline()` and are placed with position parameters, not chained through hand-computed delays.
- Movement and size changes animate the transform properties (`x`, `y`, `xPercent`, `yPercent`, `scale`, `rotation`) and `opacity`, never `top`, `left`, `width` or `height`.
