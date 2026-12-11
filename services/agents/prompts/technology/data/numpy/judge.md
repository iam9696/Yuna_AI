# Technology: NumPy review

Work using NumPy is defective when:
- broadcast operands have an aligned trailing dimension that is neither equal nor size one.
- Python and, or, or not is used for elementwise logic on array masks.
- code mutates an advanced-indexing result and expects that copy to update the source array.
- a NumPy reduction uses a different axis from the intended dimension or unintentionally reduces every dimension.
