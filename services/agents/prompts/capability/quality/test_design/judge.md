# Capability: Test Design review

A set of test cases is defective when:
- a class of input that the requirement treats differently from the others has no case;
- a boundary of an ordered range is not tested on the boundary, or not on the nearest value outside it;
- a combination of conditions that leads to a distinct outcome has no case;
- a valid transition of a stateful behavior, or an event a state does not allow, has no case;
- an acceptance criterion the work received is exercised by no case;
- a case has no expected result, or takes it from the current output of the code instead of from the requirement it checks;
- only valid and expected inputs have cases.
