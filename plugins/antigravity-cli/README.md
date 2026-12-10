# Antigravity CLI

Adds Antigravity CLI to Settings → Agents, beside Claude Code and Codex. Install it, sign in with `agy acp --login`, then turn it on in Settings → Agents; Nexus Studio reads its models from the agent. Use it with a Google account; Gemini Code Assist plans can also use Gemini CLI.

| Command | Sign in | Install |
| --- | --- | --- |
| `agy acp --process-per-session` | `agy acp --login` | [antigravity.google](https://antigravity.google/docs/cli/install) |

It speaks the [Agent Client Protocol](https://agentclientprotocol.com).
`--process-per-session` is the mode in which `agy` takes MCP servers over
HTTP, the way Nexus Studio's tools reach it. It's off
until it's turned on in Settings → Agents; Nexus Studio runs only `--version` before
that.

The logo belongs to its maker and is from [LobeHub Icons](https://github.com/lobehub/lobe-icons)
(MIT), as Nexus Studio's built-in agents' are. Nexus Studio shows it from plugin API
2.5.0; older versions show a terminal mark.

Published as `@nexus-studio/antigravity-cli` from
[nexus-plugin-distribution](https://github.com/Harmain11/nexus-plugin-distribution); `MODIFICATIONS.md` lists what Nexus Studio changed.
