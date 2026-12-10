# SiliconFlow CN

Adds SiliconFlow CN to Nexus Studio's Settings → Providers, with your own API key.

- Base URL: `https://api.siliconflow.cn/v1`
- API key: From cloud.siliconflow.cn → API Keys.

Enter the key on the plugin's page or in Settings → Providers. Models are read
from the provider's `/models`, so new ones appear by themselves.

It also makes pictures with Kolors and Qwen-Image, and videos of 5 to 15 seconds with
MiniMax-H3 (from a prompt, or a first and last frame), through
[`media/adapter.js`](media/adapter.js). Nexus Studio runs that script in a sandbox: it reaches only
`api.siliconflow.cn` and the host SiliconFlow's results are on, and Nexus Studio adds the key to its
requests. An Nexus Studio too old for plugin image or video models leaves that part out.

Published as `@nexus-studio/siliconflow-cn` from
[nexus-plugin-distribution](https://github.com/Harmain11/nexus-plugin-distribution); `MODIFICATIONS.md` lists what Nexus Studio changed.
