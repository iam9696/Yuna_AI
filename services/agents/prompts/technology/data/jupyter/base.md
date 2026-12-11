# Technology: Jupyter

Constraints for work using Jupyter:
- Encode notebook outputs according to their nbformat output_type rather than treating every output as plain text.
- Execute IPython line and cell magics in an IPython kernel, not as ordinary Python syntax in a Python script.
- Use display() for intermediate rich objects that must appear in a code cell's output rather than relying on last-expression display.
- Resolve an attachment: reference against the attachments of the same Markdown cell.
