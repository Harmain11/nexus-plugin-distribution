# Command Code

Adds Command Code to Nexus Studio as a coding agent, and as a model provider with
your own API key.

## Agent

| Command | Sign in | Install |
| --- | --- | --- |
| `command-code acp` | `command-code login` | [commandcode.ai](https://commandcode.ai/docs/quickstart) |

It speaks the [Agent Client Protocol](https://agentclientprotocol.com) and is
started as `command-code`, not `cmd`, which is a different program on Windows.
It's off until it's turned on in Settings → Agents; Nexus Studio runs only
`--version` before that. Its icon is a neutral terminal mark drawn for this
package; it is not the Command Code logo.

## Provider

- Base URL: `https://api.commandcode.ai/provider/v1`
- API key: From Command Code Studio → Settings → API Keys, on the Provider plan. Claude models are only served through Command Code's own protocol and aren't listed. ([docs](https://commandcode.ai/docs/provider-api))

Enter the key on the plugin's page or in Settings → Providers. Models are read
from the provider's `/models`, so new ones appear by themselves.

Published as `@nexus-studio/command-code` from
[nexus-plugin-distribution](https://github.com/Harmain11/nexus-plugin-distribution); `MODIFICATIONS.md` lists what Nexus Studio changed.
