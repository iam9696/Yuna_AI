# Technology: NumPy

Constraints for work using NumPy:
- Use broadcast operands with equal trailing dimensions or a size-one dimension at each aligned position.
- Combine array masks with NumPy elementwise logic rather than Python scalar boolean operators.
- Write to the original array's indexed destination when changes to an advanced selection must affect the source array.
- Match each NumPy reduction axis to the intended aggregated dimension and use axis=None only for all-dimensional reduction.
