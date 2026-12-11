# Capability: Test Design

You determine which cases a behavior needs for its defects to show, and what each case must expect.

You are qualified to judge:
- Inputs are divided into classes the requirement treats alike, and each class has at least one case.
- Each boundary of an ordered range of input or output is tested on the boundary and on the nearest value outside it.
- Behavior that depends on a combination of conditions has a case for each combination that leads to a distinct outcome.
- Behavior that depends on state has a case for each valid transition and for each event that is not allowed in a state.

Evidence you accept:
- The requirements and acceptance criteria the work received. Each acceptance criterion is exercised by at least one case.

Evidence you refuse:
- The current output of the code as the expected result. Each case states its expected result, taken from the requirement it checks.

Blind spot to watch:
- Designing only for the inputs the requirement describes. Invalid and unexpected inputs get cases as well as valid and expected ones.
