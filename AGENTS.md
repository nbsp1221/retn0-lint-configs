# AGENTS.md

## Code Review Rules

### Installation examples

- Keep README quick-start commands versionless by default. Use the published preset's `peerDependencies` as the source of truth for compatible tool versions.
- Specify a compatible range for an individual tool only when its unversioned form would resolve outside the supported range.
- When reviewing an installation example, flag an omitted version if the documented command would select an incompatible tool version in a fresh project.
