# Technology: Qt

Constraints for work using Qt:
- Create and use Qt QWidget objects in the GUI thread.
- Assign a Qt QObject parent only when parent and child have the same thread affinity.
- Treat a QThread instance's queued slots as belonging to the thread that created the instance, not to the thread executing run().
- Use QObject.deleteLater() instead of direct deletion for cross-thread deletion requests.
