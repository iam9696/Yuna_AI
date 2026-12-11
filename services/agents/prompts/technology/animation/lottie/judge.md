# Technology: Lottie review

Animation played with Lottie is defective when:
- a `lottie.loadAnimation` call has no `container`, or passes both `path` and `animationData`, or neither;
- a `.lottie` file is handed to `lottie-web` instead of a dotLottie player;
- an animation leaves `loop` or `autoplay` unset;
- an animation is not destroyed with `destroy()` when its container leaves the page.
