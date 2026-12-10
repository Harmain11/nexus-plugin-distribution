# ModelScope

Adds ModelScope to Nexus Studio's Settings → Providers, with your own API key.

- Base URL: `https://api-inference.modelscope.cn/v1`
- API key: Your access token from modelscope.cn → Account → Access Token. It has a free daily quota once an Alibaba Cloud account is linked.

Enter the key on the plugin's page or in Settings → Providers. Models are read
from the provider's `/models`, so new ones appear by themselves.

Published as `@nexus-studio/modelscope` from
[nexus-plugin-distribution](https://github.com/Harmain11/nexus-plugin-distribution); `MODIFICATIONS.md` lists what Nexus Studio changed.
