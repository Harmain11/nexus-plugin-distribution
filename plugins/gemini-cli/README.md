# Gemini CLI

Adds Gemini CLI to Settings → Agents, beside Claude Code and Codex. Install it, sign in by running `gemini`, then turn it on in Settings → Agents; Nexus Studio reads its models from the agent. Gemini CLI is for Gemini Code Assist Standard and Enterprise plans and paid Gemini API keys; personal Google accounts use Antigravity CLI.

| Command | Sign in | Install |
| --- | --- | --- |
| `gemini --acp` | `gemini` | [geminicli.com](https://geminicli.com/docs/get-started/installation/) |

It speaks the [Agent Client Protocol](https://agentclientprotocol.com). It's off
until it's turned on in Settings → Agents; Nexus Studio runs only `--version` before
that.

The logo belongs to its maker and is from [LobeHub Icons](https://github.com/lobehub/lobe-icons)
(MIT), as Nexus Studio's built-in agents' are. Nexus Studio shows it from plugin API
2.5.0; older versions show a terminal mark.

Published as `@nexus-studio/gemini-cli` from
[nexus-plugin-distribution](https://github.com/Harmain11/nexus-plugin-distribution); `MODIFICATIONS.md` lists what Nexus Studio changed.
