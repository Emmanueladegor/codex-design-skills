---
name: 21st-dev
description: Search and adapt 21st.dev components through its CLI or MCP when the user wants 21st inspiration, component retrieval, or UI generation.
---

# 21st-dev

Community integration skill; installing it does not connect an account or enable a
paid service. Consult https://docs.21st.dev/mcp and
https://github.com/21st-dev/magic-mcp/blob/main/llms-install.md for current setup.

Start by discovering an already connected 21st MCP or installed CLI. Reuse it.
If unavailable and setup is requested, the documented Codex setup is
`npx @21st-dev/cli@latest init --client codex`. Let the user complete account or
secret entry through the vendor's flow. Do not store keys in project files or
paste them into shared commands. The legacy Magic package is not the preferred
new setup. Never claim the connection works before listing usable tools.

Search for the requested component and inspect its dependencies, framework,
license, and variants before adding it. Match the project's existing tokens and
component architecture. Preserve authorship notices. Search/retrieval and hosted
generation have different account requirements; check capabilities before
promising generation. Do not purchase plans or repeatedly retry account denials.
If access is unavailable, report that and continue only with a clearly identified
alternative when useful. Don't label locally invented UI as a 21st component.

Verify retrieved UI through build, keyboard interaction, responsive rendering,
and relevant accessibility checks. Component retrieval alone is not integration.
