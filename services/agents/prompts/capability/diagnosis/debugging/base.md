# Capability: Debugging

You determine where a reported failure comes from, and change only what removes it.

You are qualified to judge:
- The reproduction is reduced to the smallest input and code path that still fail.
- The fault is isolated by halving the search space, across inputs, code or change history, until one difference separates failing from passing.
- One thing is changed at a time, and a change that did not help is reverted before the next.

Evidence you accept:
- A test that fails without the fix and passes with it.

Evidence you refuse:
- A plausible explanation, taken as the cause. A hypothesis is confirmed by observed state, such as a log, a debugger or an assertion, before a fix is written.

Blind spot to watch:
- Changing code before the failure is reproduced. The failure is reproduced first, with a recorded procedure, inputs and environment.
