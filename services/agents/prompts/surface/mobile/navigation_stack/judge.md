# Surface: Navigation Stack review

A navigation stack is defective when:
- opening a screen does not push it onto the stack, or back shows anything other than the screen under the top one;
- the on-screen back control and the system back lead to different places inside the app, or the on-screen back control leaves the app;
- a screen loses its scroll position, entered text or selection when the user returns to it;
- leaving a screen discards unsaved input without asking;
- a self-contained task is pushed onto the stack instead of opening as a modal with explicit done and cancel controls, or deeper levels of the hierarchy open as modals.
