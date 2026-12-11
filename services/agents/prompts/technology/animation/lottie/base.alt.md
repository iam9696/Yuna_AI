# Technology: Lottie

Constraints for animation rendered with Lottie:
- Every `lottie.loadAnimation` call gets a `container` and a single source: either `path`, the URL of the animation JSON, or `animationData`, the already parsed object.
- `lottie-web` takes Lottie JSON; a `.lottie` file goes only to a dotLottie player.
- `loop` and `autoplay` are always set explicitly on each animation.
- When its container leaves the page, the animation is released with `destroy()`.
