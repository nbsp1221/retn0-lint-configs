# AGENTS.md

## Code Review Rules

### Consistency and maintainability

- Keep shared options consistent in what they enable across presets. Follow each tool's recommended defaults and apply explicit overrides for intentional project policy.
- Reuse established configuration patterns and responsibility boundaries. Evaluate simplifications by how many concepts, code paths, and exceptions users and maintainers need to understand. Justify any new exception with a concrete need.
- Treat the documented support scope and runtime behavior as separate decisions. Preserve the behavior of existing supported workflows unless the task explicitly changes it.
- Include consistency and behavior preservation in the acceptance criteria for configuration changes. Verify existing supported configurations affected by the change and keep the regression tests that protect their behavior.

### Installation examples

- Keep README quick-start commands versionless by default. Use the published preset's `peerDependencies` as the source of truth for compatible tool versions.
- Specify a compatible range for an individual tool only when its unversioned form would resolve outside the supported range.
- When reviewing an installation example, flag an omitted version if the documented command would select an incompatible tool version in a fresh project.
