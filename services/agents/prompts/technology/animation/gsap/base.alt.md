# Technology: GSAP

Constraints for animation built on GSAP 3:
- Every plugin in use (`ScrollTrigger`, `Flip`, `SplitText`…) comes from its own `gsap` module and goes through `gsap.registerPlugin` before the first animation that needs it.
- A component creates its tweens, timelines and ScrollTriggers inside a `gsap.context()`, or inside the `useGSAP` hook that wraps one, and reverts them when it unmounts.
- An animation bound to a media query lives inside `gsap.matchMedia()`, which reverts it once the query no longer matches.
- Sequenced animations share one `gsap.timeline()` and take their start from position parameters, never from delays computed by hand.
- To move or resize an element, animate the transform properties (`x`, `y`, `xPercent`, `yPercent`, `scale`, `rotation`) and `opacity`, not `top`, `left`, `width` or `height`.
