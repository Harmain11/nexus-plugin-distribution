# Modifications

This package is derived from an earlier plugin (its version 0.1.0) that is
licensed under the Apache License, Version 2.0, and was modified by Nexus Studio.
It is distributed under the same licence (see `LICENSE`).
Its `dist/` folder is the earlier plugin's own build, changed only as listed below.

Changes made by Nexus Studio:

- The plugin manifest is `.nexus-studio-plugin/plugin.json`; its API range is
  declared under `engines["nexus-studio-api"]` and its `$schema` names the Nexus
  Studio schema.
- The plugin id, settings and tool names are unchanged; the version number changed.
- Product-name text was changed to Nexus Studio.
- The panel loads the app UI from `/_nexus-studio/`; texts name the game bridge `window.__NEXUS_STUDIO_PLAYTEST__` and the `nexusStudioPlaytest` parameter, which the app reads first; test runs also leave out `NEXUS_STUDIO_*` environment variables (`dist/index.mjs`, a marked compat line).
- Added `LICENSE`, the upstream repository's root `LICENSE` (Apache-2.0) unchanged: the upstream package had none.
- Version 0.2.1 (2026-12-10): the package is named `@nexus-studio/game-tests` and marked
  `"private": true`, as it ships as a signed release and not through npm.
  This notice was reworded. The plugin's behaviour is unchanged.

Files changed, added or removed by Nexus Studio:

- `.nexus-studio-plugin/plugin.json` (moved from the earlier manifest folder)
- `LICENSE` (added)
- `README.md`
- `dist/index.mjs`
- `package.json`
- `panel/index.html`
- `panel/main.js`
- `skills/game-tests/SKILL.md`

`LICENSE` and the notices that came with the plugin (`NOTICE.md`, `assets/NOTICE.md`,
`assets/LICENSE`, `dist/THIRD-PARTY-NOTICES.txt`, where present) are unchanged,
apart from the files listed above.
