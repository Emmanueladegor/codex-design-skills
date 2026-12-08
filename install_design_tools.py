#!/usr/bin/env python3
"""Install design skills for Codex or Claude Code, not website dependencies. Python 3.9+; Git for upstream skills."""
import argparse
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parent
LOCAL = ['lenis', 'react-bits', '21st-dev', 'motion-react', 'lucide-icons',
         'radix-ui', 'embla-carousel', 'axe-accessibility']
GSAP = ['gsap-core', 'gsap-timeline', 'gsap-scrolltrigger', 'gsap-plugins',
        'gsap-utils', 'gsap-react', 'gsap-performance', 'gsap-frameworks']


def catalog():
    sources = json.loads((ROOT / 'upstream.json').read_text(encoding='utf-8'))
    result = {name: {'local': name} for name in LOCAL}
    for key, source in sources.items():
        for name, path in source['skills'].items():
            result[name] = {**source, 'path': path, 'group': key}
    return result


def valid_skill(path):
    content = (path / 'SKILL.md').read_text(encoding='utf-8')
    match = re.match(r'\A---\s*\n(.*?)\n---', content, re.S)
    if not match or not re.search(r'^name:\s*\S', match[1], re.M) or not re.search(r'^description:\s*\S', match[1], re.M):
        raise ValueError(f'Invalid skill frontmatter: {path}')
    for child in path.rglob('*'):
        if child.is_symlink():
            raise ValueError(f'Symlinks are not allowed in skill payloads: {child}')


def fetch(source, folder):
    """Fetch a reviewed commit; never run code or installers from the repository."""
    repo, ref = source['repo'], source['ref']
    if not re.fullmatch(r'[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+', repo) or not re.fullmatch(r'[a-f0-9]{40}', ref):
        raise ValueError('Upstream sources must use a GitHub owner/repo and full commit SHA.')
    folder.mkdir()
    commands = [
        ['git', 'init', '--quiet', str(folder)],
        ['git', '-C', str(folder), 'remote', 'add', 'origin', f'https://github.com/{repo}.git'],
        ['git', '-C', str(folder), 'fetch', '--quiet', '--depth=1', '--filter=blob:none', 'origin', ref],
        ['git', '-C', str(folder), 'checkout', '--quiet', 'FETCH_HEAD', '--', *source['skills'].values(), *source['notices']],
    ]
    env = dict(os.environ, GIT_TERMINAL_PROMPT='0')
    for command in commands:
        subprocess.run(command, check=True, env=env, timeout=240)
    return folder


def install(names, destination, entries, dry_run=False):
    pending = []
    for name in names:
        target = destination / name
        if target.exists() or target.is_symlink():
            # Refuse symlinks even when they point at an otherwise valid skill.
            if target.is_symlink():
                raise ValueError(f'Existing symlink left unchanged: {target}')
            valid_skill(target)
            print(f'Kept existing: {name} (not updated or version-checked)', flush=True)
        else:
            pending.append(name)
            entry = entries[name]
            origin = 'bundled community skill' if 'local' in entry else f"{entry['repo']}@{entry['ref'][:12]}"
            print(f'{"Would install" if dry_run else "Preparing"}: {name} — {origin}', flush=True)
    if dry_run or not pending:
        return []
    if any('local' not in entries[name] for name in pending) and not shutil.which('git'):
        raise ValueError('Git is required for upstream skills. Install Git, or use --local-only.')
    # Stage and validate every payload before writing any skill to the destination.
    with tempfile.TemporaryDirectory(prefix='codex-design-skills-') as temp:
        staging = Path(temp)
        fetched, prepared = {}, {}
        for name in pending:
            entry = entries[name]
            if 'local' in entry:
                source_path = ROOT / 'skills' / entry['local']
            else:
                key = entry['group']
                if key not in fetched:
                    fetched[key] = fetch(entry, staging / key)
                source_path = fetched[key] / entry['path']
                # Keep upstream license texts with every independently installed skill.
                for notice in entry['notices']:
                    shutil.copy2(fetched[key] / notice, source_path / notice)
            valid_skill(source_path)
            prepared[name] = source_path
        destination.mkdir(parents=True, exist_ok=True)
        created = []
        try:
            for name, source_path in prepared.items():
                target = destination / name
                # Exclusive mkdir prevents a concurrent install from being overwritten.
                target.mkdir()
                created.append(target)
                shutil.copytree(source_path, target, dirs_exist_ok=True)
                valid_skill(target)
                print(f'Installed: {target}', flush=True)
        except Exception:
            for target in reversed(created):
                shutil.rmtree(target)
            raise
    return pending


def main(argv=None):
    entries = catalog()
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--agent', choices=['codex', 'claude'], default='codex',
                        help='Target agent (default: codex; claude means Claude Code)')
    location = parser.add_mutually_exclusive_group()
    location.add_argument('--dest', type=Path, help='Explicit skills directory (useful for testing)')
    location.add_argument('--project', type=Path, help='Install into PROJECT/.agents/skills (Codex) or PROJECT/.claude/skills (Claude)')
    parser.add_argument('--only', nargs='+', choices=sorted([*entries, 'gsap']))
    parser.add_argument('--local-only', action='store_true', help='Install bundled skills without network access')
    parser.add_argument('--dry-run', action='store_true', help='Preview without network calls or writes')
    parser.add_argument('--list', action='store_true', help='List installable skills and exit')
    args = parser.parse_args(argv)
    if args.list:
        print('\n'.join(sorted(entries)))
        return 0
    if args.only:
        names = list(dict.fromkeys(n for name in args.only for n in (GSAP if name == 'gsap' else [name])))
    else:
        names = list(entries)
    if args.local_only:
        if args.only and any(name not in LOCAL for name in names):
            parser.error('--local-only cannot be combined with an upstream skill in --only')
        names = [name for name in names if name in LOCAL]
    if args.dest is not None:
        destination = args.dest
    elif args.project is not None:
        destination = args.project / ('.claude/skills' if args.agent == 'claude' else '.agents/skills')
    elif args.agent == 'claude':
        destination = Path(os.environ.get('CLAUDE_CONFIG_DIR', str(Path.home() / '.claude'))) / 'skills'
    else:
        destination = Path(os.environ.get('CODEX_HOME', str(Path.home() / '.codex'))) / 'skills'
    destination = destination.expanduser().resolve()
    print(f'Skills directory: {destination}', flush=True)
    try:
        installed = install(names, destination, entries, args.dry_run)
        if args.dry_run:
            print('Preview complete. No downloads or changes.')
        else:
            print(f'Installed {len(installed)} skills. Existing skills were preserved.')
            if args.agent == 'claude':
                print('Open Claude Code in your project. Invoke skills with /lenis or /gsap-react.')
            else:
                print('Use a new Codex turn; reload if needed. Type $ to browse skills.')
            print('No npm packages, MCP accounts, hooks, or browser extensions were installed.')
        return 0
    except (OSError, ValueError, subprocess.SubprocessError) as exc:
        print(f'Installation stopped: {exc}', file=sys.stderr)
        return 1


if __name__ == '__main__':
    raise SystemExit(main())
