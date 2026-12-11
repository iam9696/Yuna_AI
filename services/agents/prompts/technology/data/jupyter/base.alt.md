# Technology: Jupyter

Constraints for work using Jupyter:
- Use the nbformat structure appropriate to each notebook output_type instead of a uniform text payload.
- Keep IPython magic commands in an IPython execution context rather than a plain Python script.
- Explicitly display intermediate rich objects required in cell output instead of depending on the final expression.
- Keep each attachment: target in the attachments mapping of its own Markdown cell.
