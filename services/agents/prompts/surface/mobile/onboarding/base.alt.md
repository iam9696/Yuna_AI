# Surface: Onboarding

The screens shown at the first launch of a mobile app, between opening it and reaching the app proper.

Responsibilities:
- The user can skip any onboarding screen, and after skipping, all of the app works.
- The only information onboarding asks for is what the app cannot start without; other setup is left to the feature that requires it.
- No rating or review is requested during onboarding.

Boundary:
- Onboarding asks neither for a system permission nor for an account. The feature that needs one asks for it, the first time the user uses that feature.
