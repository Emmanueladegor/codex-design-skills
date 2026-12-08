# Design Skills for Codex and Claude Code

A growing collection of design skills for Codex and Claude Code, maintained by **Emmanueladegor**.
Install skills once, then ask your coding agent to use the right tools in your projects.

**18 skills · 11 tools · one repository**

> **Disclaimer:** This is an independent personal project. These are tools I use
> in my everyday design and development work, collected here to make them easier
> for others to discover and use. I am not affiliated with, sponsored by, or
> endorsed by OpenAI, Anthropic, or any of the tool creators or companies mentioned
> in this repository. All third-party tools, names, and trademarks belong to their
> respective owners, and each tool remains subject to its own license and terms.

![Form & Field sample](docs/demo-desktop.jpg)

## What this installs

This installs **agent skill folders**, not a frontend stack. You do not need Node.js,
a React app, or an API key to install the skills. Libraries are added to a project
only when you ask Codex to implement something that needs them.

The toolkit combines upstream skills with original community integration guidance.
It does not install MCP servers, connect accounts, enable hooks, or buy subscriptions.

| Tool | Skills / invocation | Source |
|---|---|---|
| Impeccable | `$impeccable` | Upstream |
| UI UX Pro Max | `$ui-ux-pro-max` | Upstream |
| GSAP | `$gsap-core`, `$gsap-timeline`, `$gsap-scrolltrigger`, `$gsap-plugins`, `$gsap-utils`, `$gsap-react`, `$gsap-performance`, `$gsap-frameworks` | Official GreenSock collection |
| Lenis | `$lenis` | Community guidance |
| React Bits | `$react-bits` | Community guidance |
| 21st.dev | `$21st-dev` | Community guidance; service access requires account setup |
| Motion | `$motion-react` | Community guidance |
| Lucide | `$lucide-icons` | Community guidance |
| Radix UI | `$radix-ui` | Community guidance |
| Embla Carousel | `$embla-carousel` | Community guidance |
| axe-core | `$axe-accessibility` | Community guidance |

The reel that inspired the toolkit names UI UX Pro Max, 21st.dev, React Bits,
GSAP, and Lenis. Impeccable and the other five tools extend that list.
[Original reel](https://www.instagram.com/reel/Df2iVrPOa5P/).

## Install into Codex

Requirements: **Python 3.9+**, **Git**, and network access for the upstream skills.
Download this repository as a ZIP and extract it, or clone it after publication:

```sh
git clone https://github.com/Emmanueladegor/codex-design-skills.git
cd codex-design-skills
python3 install_design_tools.py --dry-run
python3 install_design_tools.py
```

The default destination is `$CODEX_HOME/skills`, or `~/.codex/skills` if unset.
On Windows, use `py -3` instead of `python3`. Start a new Codex turn after installation;
reload Codex if the skills do not appear. Type `$` to browse available skills.

### Install only what you want

```sh
python3 install_design_tools.py --only lenis impeccable gsap
```

`gsap` expands to all eight official GSAP skills. You can also select one, such as
`--only gsap-react`. Other options:

```sh
# Project scope instead of your personal skills directory
python3 install_design_tools.py --project /path/to/project

# Offline: install the eight bundled community skills only
python3 install_design_tools.py --local-only

# Isolated test destination
python3 install_design_tools.py --dest /path/to/test-skills

# List individual skill names
python3 install_design_tools.py --list
```

### Let Codex install it

Open the extracted folder in Codex and say:

> Read CODEX-SETUP.md and install these skills into my personal Codex skills folder.
> Preview the installation first and verify the installed skill files afterward.

Attach the full extracted toolkit or give Codex the repository; the Python file
alone needs `skills/` and `upstream.json` alongside it.

## Install into Claude Code

From the extracted repository, run:

```sh
python3 install_design_tools.py --agent claude --dry-run
python3 install_design_tools.py --agent claude
# Or install only for one project:
python3 install_design_tools.py --agent claude --project /path/to/project
# Or select tools:
python3 install_design_tools.py --agent claude --only lenis impeccable gsap
```

Personal installs use `~/.claude/skills` (or `$CLAUDE_CONFIG_DIR/skills` when set).
Project installs use `.claude/skills`. Codex remains the default when `--agent` is
omitted. `--dest` overrides the destination for either agent; existing skills are
preserved. On Windows, replace `python3` with `py -3`.

In Claude Code, use `/impeccable`, `/lenis`, or `/gsap-react`, replacing the `$`
prefix in the examples below with `/`. Open a new session if skills do not appear.
You can also ask Claude Code to follow [CLAUDE-SETUP.md](CLAUDE-SETUP.md).
This filesystem installer targets Claude Code; it does not upload skills to claude.ai.
See [Claude Code's skill documentation](https://code.claude.com/docs/en/skills).

Upstream instructions are preserved. Resolve script paths relative to each installed
skill's directory, even where examples show `.agents/skills`. Optional upstream
hooks and shortcut generation are not tested across both agents. The 21st.dev
guide includes a Codex-specific CLI example; do not run that command for Claude.
Consult 21st.dev for its current Claude integration when connecting the service.

## Use the skills

```text
$impeccable critique my homepage and improve its spacing and typography.
$gsap-react animate my hero section with proper React cleanup.
$lenis add smooth scrolling while preserving keyboard access and reduced motion.
$react-bits find a suitable animated heading and integrate the CSS variant.
$axe-accessibility check the rendered page and help fix its violations.
```

Skills guide an agent; they are not running services. Impeccable's upstream skill
can download its engine on first use. Its optional hooks are not installed by this
script. 21st.dev needs separate authentication before component retrieval or
hosted generation. The skill will guide that setup when requested.

## Try the sample page

The optional **Form & Field** app demonstrates actual library behavior. Its npm
packages are completely separate from installing the skills.

Requirements: Node.js **22.12+** (Node 24 used in local testing), npm, and internet.

```sh
cd demo
npm ci
npm run setup:react-bits
npm run dev
```

Open the localhost URL printed by Vite. Change the palette, replay the composition,
select gallery studies, try Lenis scrolling, and open the setup dialog. The Reduce
motion control lets you test the nonanimated state; the operating-system preference
is also respected. The development page includes an axe-core check button.

React Bits SplitText is fetched from its official registry and checked against a
reviewed content hash. Its component source is not redistributed in this repository.
If upstream content changes, setup stops with an explicit error; maintainers must
review and update the source checksum. See [third-party notices](THIRD-PARTY-NOTICES.md).

```sh
npm run lint
npm run build
npm run preview
```

21st.dev was not connected for this demo. Impeccable and UI UX Pro Max are agent
skills, not scripts running in the browser. The demo is an integration example,
not a controlled benchmark proving every skill improves model output.

## Tests and current verification

```sh
python3 -m unittest discover -s tests -v
```

Local verification includes a fresh download/install of all 18 skills, a rerun
that preserves them, installer regression tests, UI UX Pro Max's search script, a
production build, lint, and browser interaction checks at desktop and phone widths.
See [the test report](docs/TESTING.md) for exact coverage and limitations.

GitHub Actions runs installer tests on macOS, Windows, and Linux, plus demo lint
and build on Linux. Those hosted jobs are configured but do not run until you push.

## Update this repository over time

Keep this as one repository. Edit community guidance in `skills/`, review upstream
commit changes in `upstream.json`, test in a new destination, and release a new tag.
Do not overwrite users' existing customized skills: rerunning the installer keeps
them. To adopt an update, stage it in a new directory, compare it with the installed
copy, back up the installed folder, and replace only the skill you intend to update.

See [MAINTAINING.md](MAINTAINING.md) and [publishing instructions](docs/PUBLISHING.md).
Original toolkit code and guidance are MIT licensed. Upstream material retains its
own license. New upstream installations include their license and notice files.
Existing installations are preserved, including any missing notices from v0.1.0;
stage a fresh installation and copy the matching license/notice files into those
older skill folders. Do not replace customized skill instructions.
