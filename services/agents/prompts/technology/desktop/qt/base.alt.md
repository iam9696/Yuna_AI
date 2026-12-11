# Technology: Qt

Constraints for work using Qt:
- Keep QWidget construction and access on Qt's GUI thread.
- Parent a QObject only to another QObject with matching thread affinity.
- Route queued slots with the understanding that the QThread object lives in its creator thread rather than its run() thread.
- Request deletion of a QObject from another thread through deleteLater() rather than deleting it directly.
