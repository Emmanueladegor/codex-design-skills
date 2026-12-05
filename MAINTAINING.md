# Maintaining one repository

Repository: `Emmanueladegor/codex-design-skills`.

## Community skills

Edit the relevant `skills/<name>/SKILL.md`. Keep frontmatter names stable so people
can keep calling the same skills. Describe when to use the skill; include official
sources and non-obvious integration constraints. Label community guidance honestly.
Add a short changelog entry for behavior changes. Avoid adding unrelated packages
or broad automatic actions to a narrowly scoped skill.

## Upstream skills

`upstream.json` pins full Git commit hashes. To update:

1. Review the upstream diff, license, scripts, and supporting resource paths.
2. Change only the reviewed SHA/path mapping.
3. Install into a **new** test destination with `--dest` (existing folders are kept).
4. Confirm files and resource references are complete. Run meaningful smoke checks.
5. Run installer tests and the sample build. Record changes in CHANGELOG.md.

Do not replace a pinned SHA with `main`. The installer deliberately refuses that.
It uses Git HTTPS, stages all selected sources, and copies only skill directories;
it does not execute upstream installers or enable hooks.

Existing user installations are intentionally not auto-updated. Stage the new
release elsewhere, compare, back up the old skill folder, and replace selectively.
Never instruct users to delete their whole Codex skills directory.

## Demo and dependencies

Use the existing npm lockfile. For a React Bits update, inspect the new component
and license, update its dependencies if needed, then update the SHA-256 of the
component text in demo/react-bits-source.json. Fetch again into an empty generated
component path and run build + browser checks. Generated component code remains
ignored and excluded from release archives.

Dependabot proposes monthly dependency/workflow updates. Treat PRs as reviewable
changes; don't bypass failed checks. The demo has a deliberate multi-library bundle
and is not a minimal production starter.

## Before a release

- Run `python3 -m unittest discover -s tests -v`.
- Run a fresh upstream install into an isolated destination.
- Run `npm ci`, `npm run setup:react-bits`, `npm run lint`, and `npm run build` in demo.
- Check keyboard interaction, narrow layout, reduced motion, and the axe report.
- Update VERSION, the changelog, and the test report with observed results.
- Run `python3 scripts/package_release.py`; inspect the ZIP file list.
- Push changes to the same repository, then tag a release such as v0.1.1.

Keep API keys, generated installations, node_modules, local caches, and account
configuration out of Git. Publish only this repository folder, not its parent workspace.
