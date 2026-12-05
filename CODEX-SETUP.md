# Install this toolkit into Codex

The user wants Codex skills, not npm packages installed in an unrelated website.
Read `README.md`, `upstream.json`, and `install_design_tools.py` first.

Use the installer with `--dry-run` to review destination and selected sources.
Then run it within the user's authorized scope. Default is the personal Codex
skills folder; use `--project` only when project scope is requested. Preserve
existing skills. Verify installed folders contain readable SKILL.md files and
supporting references. Report any blocked or failed sources accurately.

No Node.js install, frontend scaffolding, account connection, or MCP setup is
required to install the skills. Libraries belong in a website only when the user
asks to implement a feature requiring them. A 21st guidance skill does not mean
its service is connected. Optional upstream scripts may download additional
resources on first use; distinguish those from skill-file installation.

After installation, explain how to invoke `$impeccable`, `$lenis`, `$gsap-react`,
or another installed skill. Skills should appear on a new turn; reload if needed.

If the user asks to test the sample page, follow `demo/README.md`. Do not publish
a repository or deploy the app unless that action is also requested.
