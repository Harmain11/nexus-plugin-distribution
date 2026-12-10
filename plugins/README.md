# Plugin source

Each folder holds one Nexus Studio plugin exactly as it is packaged: the manifest
(`.nexus-studio-plugin/plugin.json`), `package.json`, the README, the code, skills and
assets. The signed release of each version is the zip linked below (under `packages/`),
listed in the market index (`v2/index.json`); the app installs only releases whose
signature verifies with the Nexus Studio key.

Every plugin is licensed under the Apache License, Version 2.0 (its `LICENSE`). Each was
derived from an earlier Apache-2.0 plugin and modified by Nexus Studio; its
`MODIFICATIONS.md` lists the changes, and its notices name third-party material.
Plugin ids keep their earlier form for now.

| Folder | Plugin id | Version | Package | Signed release |
|---|---|---|---|---|
| [aseprite](aseprite/) | `ohmygame/aseprite` | 0.2.1 | `@nexus-studio/aseprite` | [zip](../packages/ohmygame/aseprite/0.2.1-b31669740d9ee80eaf61f253dcd6199e29654e49a5be6812ac1559d7213acc61.zip) |
| [blender](blender/) | `ohmygame/blender` | 0.2.1 | `@nexus-studio/blender` | [zip](../packages/ohmygame/blender/0.2.1-90a4d0ce4937a26b52fb081431baa89cf314c7b8ac6445b9fa1be38a4083b8f1.zip) |
| [cocos-creator](cocos-creator/) | `ohmygame/cocos-creator` | 0.2.1 | `@nexus-studio/cocos-creator` | [zip](../packages/ohmygame/cocos-creator/0.2.1-556cfa16de831d971a57cae8657a6806b37df6fc0c5b9c393790ef62c6210ac5.zip) |
| [douyin-minigame](douyin-minigame/) | `ohmygame/douyin-minigame` | 0.2.1 | `@nexus-studio/douyin-minigame` | [zip](../packages/ohmygame/douyin-minigame/0.2.1-e395eefa52f38aecf24259a3a1cf703d3da206114fec4c681051ff3954cd2073.zip) |
| [game-studio](game-studio/) | `ohmygame/game-studio` | 0.2.1 | `@nexus-studio/game-studio` | [zip](../packages/ohmygame/game-studio/0.2.1-fe6e818e8505defc08e7fd7df82affdf0b69e85abb45e0fc7b4c76d048858cfa.zip) |
| [godot](godot/) | `ohmygame/godot` | 1.1.1 | `@nexus-studio/godot` | [zip](../packages/ohmygame/godot/1.1.1-ca49b49a4a96723d62df808683b0808bd1d4287a6de6267794433246191bc05e.zip) |
| [pixellab](pixellab/) | `ohmygame/pixellab` | 0.2.2 | `@nexus-studio/pixellab` | [zip](../packages/ohmygame/pixellab/0.2.2-30fa32371d3a865908d15ef7c69e96f39448179df389dd2a5eda753763efc859.zip) |
| [taptap-maker](taptap-maker/) | `ohmygame/taptap-maker` | 1.1.1 | `@nexus-studio/taptap-maker` | [zip](../packages/ohmygame/taptap-maker/1.1.1-ceaa6a6ccf915e599613f66a6866b89d443b1e3821862df63925100906828cfc.zip) |
| [tiled](tiled/) | `ohmygame/tiled` | 0.2.1 | `@nexus-studio/tiled` | [zip](../packages/ohmygame/tiled/0.2.1-04749127391f04a107387a8951c7ba1bf499a37109a34b176b1d7cc83fdc19e4.zip) |
| [unity](unity/) | `ohmygame/unity` | 0.2.1 | `@nexus-studio/unity` | [zip](../packages/ohmygame/unity/0.2.1-49d0ce3dad9e75ffe3f4dde03d57553e2589eb0a4c844d0f04917eaa0b42c7a8.zip) |
| [unreal-engine](unreal-engine/) | `ohmygame/unreal-engine` | 1.1.1 | `@nexus-studio/unreal-engine` | [zip](../packages/ohmygame/unreal-engine/1.1.1-197b5f608ec1d485c0f2abce36d4fbf75a0bc2872f40386d06ec67be3744f596.zip) |
| [web-game-studio](web-game-studio/) | `ohmygame/web-game-studio` | 0.2.1 | `@nexus-studio/web-game-studio` | [zip](../packages/ohmygame/web-game-studio/0.2.1-eaf0f8bf9c23cde3da381752ef2682447f2b6ca4169804a819e44292168fc11e.zip) |
| [wechat-minigame](wechat-minigame/) | `ohmygame/wechat-minigame` | 0.2.1 | `@nexus-studio/wechat-minigame` | [zip](../packages/ohmygame/wechat-minigame/0.2.1-361f371513fdf5e03801ba9b312b6254b02cfb62918b8b646798444317df2958.zip) |
| [antigravity-cli](antigravity-cli/) | `ohmygame/antigravity-cli` | 0.2.1 | `@nexus-studio/antigravity-cli` | [zip](../packages/ohmygame/antigravity-cli/0.2.1-46800406b769a1b6f2c6858a3ebe07ff0844f8ab046cf304a1e69f2f08ed426b.zip) |
| [codebuddy-code](codebuddy-code/) | `ohmygame/codebuddy-code` | 0.2.1 | `@nexus-studio/codebuddy-code` | [zip](../packages/ohmygame/codebuddy-code/0.2.1-a01a2fcbe9f4c83cb83786d105e1d55137493d06399aa5b1e0d6a3a2edbdf930.zip) |
| [elevenlabs](elevenlabs/) | `ohmygame/elevenlabs` | 0.3.1 | `@nexus-studio/elevenlabs` | [zip](../packages/ohmygame/elevenlabs/0.3.1-c440e452b528de03d3c9d754398b0fd8e70dd6f37b3e98f19bc86c79c29022db.zip) |
| [fal](fal/) | `ohmygame/fal` | 0.5.1 | `@nexus-studio/fal` | [zip](../packages/ohmygame/fal/0.5.1-3e93e3053b1d3a9bb23251c314620a3ed003cf6dc529ab64e9b7b57e98b7da85.zip) |
| [game-tests](game-tests/) | `ohmygame/game-tests` | 0.2.1 | `@nexus-studio/game-tests` | [zip](../packages/ohmygame/game-tests/0.2.1-d15122010a5a033e3b8e55aa9373d0a8e50e0e85ae9439d89a80513279186c3a.zip) |
| [gemini-cli](gemini-cli/) | `ohmygame/gemini-cli` | 0.2.1 | `@nexus-studio/gemini-cli` | [zip](../packages/ohmygame/gemini-cli/0.2.1-56c0c9deb54eecaa6a753537d6aa31995038eab8ef202127faecfb7084ce4c1b.zip) |
| [gpt-sovits](gpt-sovits/) | `ohmygame/gpt-sovits` | 0.2.1 | `@nexus-studio/gpt-sovits` | [zip](../packages/ohmygame/gpt-sovits/0.2.1-76bd6f7f409c3788e785cfebc26e1ec3b24f8bfe81b4dd9c6fbdd7b86aa4aefe.zip) |
| [level-editor](level-editor/) | `ohmygame/level-editor` | 0.2.1 | `@nexus-studio/level-editor` | [zip](../packages/ohmygame/level-editor/0.2.1-0aabad32ff61fca0cbe58bbe7e2d0f5a847205b9f61ef421a7ac0d062e8028b1.zip) |
| [meshy](meshy/) | `ohmygame/meshy` | 0.2.1 | `@nexus-studio/meshy` | [zip](../packages/ohmygame/meshy/0.2.1-eca562958d4eb6b1049f6a3017fd66bf5c6f585e09ab858d4fe05b53ffc6ad78.zip) |
| [minimax](minimax/) | `ohmygame/minimax` | 0.3.1 | `@nexus-studio/minimax` | [zip](../packages/ohmygame/minimax/0.3.1-e0c1407e827106fd19294f0272d1618dc669b5eb80a3bf897c9c6eb6c35b6bf9.zip) |
| [modelscope](modelscope/) | `ohmygame/modelscope` | 0.2.1 | `@nexus-studio/modelscope` | [zip](../packages/ohmygame/modelscope/0.2.1-7a2f57bcd6c7dfeecf2cfc397199733b882899c29cb57b0f1f7f9cba0a61a584.zip) |
| [pixel-sprites](pixel-sprites/) | `ohmygame/pixel-sprites` | 0.2.1 | `@nexus-studio/pixel-sprites` | [zip](../packages/ohmygame/pixel-sprites/0.2.1-e6ce593935bf35a8a8819999997705e1a03fffadfb65559c36a63b63e3eee011.zip) |
| [seedance](seedance/) | `ohmygame/seedance` | 0.3.1 | `@nexus-studio/seedance` | [zip](../packages/ohmygame/seedance/0.3.1-917e1c0fdd0cf0c0f4c0ef87a3901233f36e866d40576adf5851677d3370889d.zip) |
| [siliconflow-cn](siliconflow-cn/) | `ohmygame/siliconflow-cn` | 0.3.1 | `@nexus-studio/siliconflow-cn` | [zip](../packages/ohmygame/siliconflow-cn/0.3.1-d8dd53ccad2bf74015da7737a6555ea70db5c2c826f1bc460fae0297fa26e889.zip) |
| [sketchfab](sketchfab/) | `ohmygame/sketchfab` | 0.2.1 | `@nexus-studio/sketchfab` | [zip](../packages/ohmygame/sketchfab/0.2.1-d831d4529e81f1e24d51e487c9c1d05fc11fe15163ac98a5a96af524f8f387e7.zip) |
| [tripo](tripo/) | `ohmygame/tripo` | 0.2.1 | `@nexus-studio/tripo` | [zip](../packages/ohmygame/tripo/0.2.1-ca8fd7d5843ca497b26aea2e3c037263be053dcf4f317a1eacbde5e7737f8623.zip) |
| [command-code](command-code/) | `ohmygame/command-code` | 0.3.1 | `@nexus-studio/command-code` | [zip](../packages/ohmygame/command-code/0.3.1-cec28dd8e869b8f001d0941246c1563aa9a4d35c2f2d1f7f6db50af960f75537.zip) |
| [comfyui](comfyui/) | `ohmygame/comfyui` | 0.2.1 | `@nexus-studio/comfyui` | [zip](../packages/ohmygame/comfyui/0.2.1-fd606ad9ad648983b71ce8ec6864ee92bfe36490c3ba1306dd30d80427c096ce.zip) |
| [feishu](feishu/) | `ohmygame/feishu` | 0.2.1 | `@nexus-studio/feishu` | [zip](../packages/ohmygame/feishu/0.2.1-f326832a80d2cb03c609f7d9760d32782aa00f8c34edaa9412e16e2aaa07eba4.zip) |
| [fish-audio](fish-audio/) | `ohmygame/fish-audio` | 0.3.1 | `@nexus-studio/fish-audio` | [zip](../packages/ohmygame/fish-audio/0.3.1-ece0158b7d466fa3e897c2d6c8946add69c6055fa1322a92189c2af20ae38a0f.zip) |
| [hyper3d](hyper3d/) | `ohmygame/hyper3d` | 0.2.1 | `@nexus-studio/hyper3d` | [zip](../packages/ohmygame/hyper3d/0.2.1-aa92ad7aa8f156ccba1ff033cacca8fc7dae819c3cb276bda3120038ed7944f2.zip) |
| [taptap](taptap/) | `ohmygame/taptap` | 0.2.1 | `@nexus-studio/taptap` | [zip](../packages/ohmygame/taptap/0.2.1-e24499bbd5be8e31e1a9160af5151a150b6ede92fd4856557abae7e9dd0d6209.zip) |
