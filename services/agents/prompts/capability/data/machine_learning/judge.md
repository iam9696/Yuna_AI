# Capability: Machine Learning review

Machine learning work is defective when:
- the test set is split off after fitting, selection or tuning began, or is used more than once;
- a preprocessing step that learns from data is fitted on data that includes the validation or test set;
- a feature uses information not available at the moment of prediction, or time-ordered data is split at random instead of by time;
- a reported metric has no simple baseline computed on the same split next to it;
- results on imbalanced classes are reported with accuracy alone;
- serving transforms features with code other than the code the model was trained with.
