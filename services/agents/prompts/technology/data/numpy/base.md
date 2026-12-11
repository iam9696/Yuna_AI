# Technology: NumPy

Constraints for work using NumPy:
- Apply NumPy broadcasting only to shapes whose aligned trailing dimensions are equal or include a dimension of size one.
- Use NumPy elementwise logical operations for array masks instead of Python and, or, or not.
- Assign through the original array's indexed target when an advanced-indexing selection must update that array.
- Select the NumPy reduction axis that corresponds to the dimension being aggregated, with axis=None reserved for reduction over all dimensions.
