# Modifications

This package is derived from an earlier plugin (its version 1.0.3) that is
licensed under the Apache License, Version 2.0, and was modified by Nexus Studio.
It is distributed under the same licence (see `LICENSE`).

Changes made by Nexus Studio:

- The plugin manifest is `.nexus-studio-plugin/plugin.json`; its API range is
  declared under `engines["nexus-studio-api"]` and its `$schema` names the Nexus
  Studio schema.
- The plugin id, settings and tool names are unchanged; the version number changed.
- Product-name text was changed to Nexus Studio.
- The web build, the export preset and the template now use `.nexus-studio/build/web`; the MCP server receives the Godot path setting as `NEXUS_STUDIO_GODOT_SETTING`; template downloads stage in `.nexus-studio-staging-*`.
- Version 1.1.1 (2026-12-10): the package is named `@nexus-studio/godot` and marked
  `"private": true`, as it ships as a signed release and not through npm.
  This notice was reworded. The plugin's behaviour is unchanged.

Files changed, added or removed by Nexus Studio:

- `.nexus-studio-plugin/plugin.json` (moved from the earlier manifest folder)
- `README.md`
- `native/index.mjs`
- `native/mcp.mjs`
- `native/templates.mjs`
- `package.json`
- `skills/godot-game/SKILL.md`
- `templates/godot-game/export_presets.cfg`
- `templates/godot-game/gitignore`

`LICENSE` and the notices that came with the plugin (`NOTICE.md`, `assets/NOTICE.md`,
`assets/LICENSE`, `dist/THIRD-PARTY-NOTICES.txt`, where present) are unchanged,
apart from the files listed above.
