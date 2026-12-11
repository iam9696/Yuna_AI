# Surface: Onboarding

The screens a mobile app shows on first launch, before the user reaches the app itself.

Responsibilities:
- Every onboarding screen can be skipped, and skipping leaves the whole app usable.
- Onboarding asks only for information without which the app cannot start; any other setup waits for the feature that needs it.
- Onboarding asks for no rating or review.

Boundary:
- Onboarding requests no system permission and no account. Each is requested by the feature that needs it, when the user first uses that feature.
