---
'@retn0/oxlint-config': minor
---

Use Oxlint's default severities for inherited rules. Some diagnostics that previously failed lint now appear as warnings, including in combined runs where the compatibility adapter delegates those rules to Oxlint. Rules explicitly configured by the preset take precedence. To retain the previous category-level behavior, pass `{ categories: { correctness: 'error' } }` as a native override.
