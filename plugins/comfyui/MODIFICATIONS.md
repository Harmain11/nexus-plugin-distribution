# Modifications

This package is derived from an earlier plugin (its version 0.1.0) that is
licensed under the Apache License, Version 2.0, and was modified by Nexus Studio.
It is distributed under the same licence (see `LICENSE`).

Changes made by Nexus Studio:

- The plugin manifest is `.nexus-studio-plugin/plugin.json`; its API range is
  declared under `engines["nexus-studio-api"]` and its `$schema` names the Nexus
  Studio schema.
- The plugin id, settings and tool names are unchanged; the version number changed.
- Product-name text was changed to Nexus Studio.
- **Icon replaced.** `assets/icon.svg` is now a neutral icon drawn by Nexus Studio
  for this package: three connected nodes, white on a plain grey rounded square. It is
  original artwork under this package's Apache-2.0 licence and uses no brand shape
  or colour. It replaces the ComfyUI logo (adapted from ComfyUI_frontend, GPL-3.0);
  the files that came with that logo are no longer included: `assets/COMFYUI-LICENSE.txt`.
- `package.json` now declares `"license": "Apache-2.0"` (was `Apache-2.0 AND GPL-3.0-only`): with the GPL-3.0 logo and its licence text gone, the whole package is Apache-2.0.
- `NOTICE.md`: the paragraphs about the ComfyUI logo no longer apply and were replaced by a note on the new icon; its first sentence is unchanged.
- Version 0.2.1 (2026-12-10): the package is named `@nexus-studio/comfyui` and marked
  `"private": true`, as it ships as a signed release and not through npm;
  the README names the new package name.
  This notice was reworded. The plugin's behaviour is unchanged.

Files changed, added or removed by Nexus Studio:

- `.nexus-studio-plugin/plugin.json` (moved from the earlier manifest folder)
- `NOTICE.md`
- `README.md`
- `assets/COMFYUI-LICENSE.txt` (removed)
- `assets/icon.svg` (replaced)
- `locales/en.json`
- `locales/zh-CN.json`
- `package.json`

`LICENSE` and the notices that came with the plugin (`NOTICE.md`, `assets/NOTICE.md`,
`assets/LICENSE`, `dist/THIRD-PARTY-NOTICES.txt`, where present) are unchanged,
apart from the files listed above.
