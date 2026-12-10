# CodeBuddy Code

Adds CodeBuddy Code to Settings → Agents, beside Claude Code and Codex. Install it, sign in by running `codebuddy`, then turn it on in Settings → Agents; Nexus Studio reads its models from the agent.

| Command | Sign in | Install |
| --- | --- | --- |
| `codebuddy --acp` | `codebuddy` | [www.codebuddy.ai](https://www.codebuddy.ai/docs/cli/installation) |

It speaks the [Agent Client Protocol](https://agentclientprotocol.com). It's off
until it's turned on in Settings → Agents; Nexus Studio runs only `--version` before
that.

The logo belongs to its maker and is from [LobeHub Icons](https://github.com/lobehub/lobe-icons)
(MIT), as Nexus Studio's built-in agents' are. Nexus Studio shows it from plugin API
2.5.0; older versions show a terminal mark.

Published as `@nexus-studio/codebuddy-code` from
[nexus-plugin-distribution](https://github.com/Harmain11/nexus-plugin-distribution); `MODIFICATIONS.md` lists what Nexus Studio changed.
