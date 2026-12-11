# Technology: Lottie

Constraints for animation played with Lottie:
- `lottie.loadAnimation` receives a `container` and exactly one source: `path`, the URL of the animation JSON, or `animationData`, the parsed object.
- `lottie-web` plays Lottie JSON; a `.lottie` file is played only through a dotLottie player.
- Each animation passes `loop` and `autoplay` explicitly.
- Each animation is destroyed with `destroy()` when its container leaves the page.
