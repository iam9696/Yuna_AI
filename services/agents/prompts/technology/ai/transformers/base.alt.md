# Technology: Hugging Face Transformers

Constraints for code that loads models and runs inference with Transformers:
- Tokenizer and model both come from `from_pretrained` on one checkpoint at one revision.
- `trust_remote_code=True` never appears without `revision` pinned to a commit hash of the repository that was reviewed.
- Every tensor handed to the model is first placed on the model's device with `.to(model.device)`.
- Chat model input is built with `tokenizer.apply_chat_template`, passing `add_generation_prompt=True` when generating.
- For generation with a decoder-only model, batches are left-padded: `padding_side` set to `"left"` and `attention_mask` given to `generate`.
- `max_new_tokens` caps how much is generated; `max_length` is not the limit used.
