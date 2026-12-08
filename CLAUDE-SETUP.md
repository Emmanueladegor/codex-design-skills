# Install this toolkit into Claude Code

Read README.md, upstream.json, and install_design_tools.py. Preview with
`python3 install_design_tools.py --agent claude --dry-run`, then install within
the user's requested scope using `--agent claude`. Use `--project /path/to/project`
only when project scope is requested. Preserve existing skills.

Verify each installed folder contains SKILL.md and supporting files. Invoke skills
with `/impeccable`, `/lenis`, or `/gsap-react`. Resolve upstream example script paths
relative to the actual skill directory. Do not enable optional hooks, install npm
dependencies, or connect third-party accounts merely to install skill files.

This is for Claude Code, not a claude.ai upload. Report any failures accurately.
