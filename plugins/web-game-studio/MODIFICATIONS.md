# Modifications

This package is derived from an earlier plugin (its version 0.1.2) that is
licensed under the Apache License, Version 2.0, and was modified by Nexus Studio.
It is distributed under the same licence (see `LICENSE`).

Changes made by Nexus Studio:

- The plugin manifest is `.nexus-studio-plugin/plugin.json`; its API range is
  declared under `engines["nexus-studio-api"]` and its `$schema` names the Nexus
  Studio schema.
- The plugin id, settings and tool names are unchanged; the version number changed.
- Product-name text was changed to Nexus Studio.
- The tuning skill names the `window.__NEXUS_STUDIO_TUNING__` hook the app reads first.
- Version 0.2.1 (2026-12-10): the package is named `@nexus-studio/web-game-studio` and marked
  `"private": true`, as it ships as a signed release and not through npm.
  This notice was reworded. The plugin's behaviour is unchanged.

Files changed, added or removed by Nexus Studio:

- `.nexus-studio-plugin/plugin.json` (moved from the earlier manifest folder)
- `README.md`
- `package.json`
- `skills/game-playtest/SKILL.md`
- `skills/game-tuning/SKILL.md`
- `skills/web-game-foundations/SKILL.md`
- `skills/web-game-studio/SKILL.md`

`LICENSE` and the notices that came with the plugin (`NOTICE.md`, `assets/NOTICE.md`,
`assets/LICENSE`, `dist/THIRD-PARTY-NOTICES.txt`, where present) are unchanged,
apart from the files listed above.
