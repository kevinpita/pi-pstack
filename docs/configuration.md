# Configuration

pi-pstack reads two optional JSON files.

1. `~/.pi/agent/pstack.json` supplies user defaults.
2. `<project>/.pi/pstack.json` overrides user defaults for a trusted project.

Example:

```json
{
  "defaultOn": false,
  "models": {
    "analysis": "inherit-parent",
    "implementation": "openai-codex/gpt-5.6-sol:xhigh",
    "review": [
      "anthropic/claude-sonnet-4-6:high",
      "inherit-parent"
    ]
  }
}
```

Use full `provider/model-id` references. Nested model IDs such as `openrouter/vendor/model` are valid. Add an optional Pi thinking suffix such as `:high`, `:xhigh`, or `:max` to set the delegated role effort. References cannot contain whitespace or control characters. Review lists are deduplicated and limited to eight entries. Invalid references fall back to the prior valid value.

Use `inherit-parent` to keep the current Pi model and thinking level. The values guide a compatible delegation tool. They do not change the main session model. `/pstack-setup` reads model capability metadata and shows only supported thinking levels. Models without an explicit thinking-level map expose standard levels through `high`; `xhigh` and `max` must be declared by the model.

Run `/pstack-setup` in interactive mode to write the user file. The command shows models from saved `/login` credentials and explicit `models.json` key or command credentials. It hides providers that are available only through environment discovery. For example, ambient AWS access keys do not add the Amazon Bedrock catalogue to setup.

Setup shows each included provider and its credential source. If model scoping is active, setup intersects the scope with this model list. Run `/login` or update `/scoped-models` when the list is empty. You can still enter another valid model reference by editing the JSON file.

The project file is read only after Pi trusts the project. Invalid files are ignored and produce an error on standard error.
