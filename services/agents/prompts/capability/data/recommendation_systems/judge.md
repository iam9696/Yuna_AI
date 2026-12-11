# Capability: Recommendation Systems review

A recommender or its evaluation is defective when:
- a user or item with no interaction history receives an empty or random list instead of a declared fallback;
- results report accuracy without catalog coverage and list diversity;
- a top-N list is evaluated with rating prediction error instead of ranking metrics at the length shown;
- offline evaluation tests on interactions that happened before some of the interactions it trains on;
- no most-popular baseline is measured on the same evaluation;
- items a user never interacted with are treated as disliked under implicit feedback.
