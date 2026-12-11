# Technology: Qt review

Work using Qt is defective when:
- a QWidget is constructed or accessed outside the GUI thread.
- QObject parenting crosses thread affinities.
- a queued slot on a QThread instance is expected to execute in the thread running run().
- a QObject is directly deleted from a thread other than its owning thread.
