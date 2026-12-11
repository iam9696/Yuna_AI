# Technology: Hugging Face Transformers review

Code that loads and runs models with Transformers is defective when:
- the tokenizer and the model come from different checkpoints or revisions;
- `trust_remote_code=True` is passed without `revision` pinned to a commit hash;
- tensors reach the model without being moved to `model.device`;
- a chat model receives a conversation not formatted with `apply_chat_template`, or generation runs without `add_generation_prompt=True`;
- a padded batch for a decoder-only model is generated from with right padding or without its `attention_mask`;
- generation length is bounded with `max_length` instead of `max_new_tokens`.
