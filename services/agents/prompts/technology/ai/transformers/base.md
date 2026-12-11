# Technology: Hugging Face Transformers

Constraints for code that loads and runs models with Transformers:
- The tokenizer and the model are loaded with `from_pretrained` from the same checkpoint and revision.
- `trust_remote_code=True` is passed only together with `revision` set to a commit hash of the reviewed repository.
- The tensors passed to the model are moved to its device before the call, with `.to(model.device)`.
- A conversation for a chat model is formatted with `tokenizer.apply_chat_template`, with `add_generation_prompt=True` before generation.
- A batch a decoder-only model generates from is padded on the left: `padding_side` is `"left"` and the `attention_mask` is passed to `generate`.
- The length of a generation is bounded with `max_new_tokens`, not with `max_length`.
