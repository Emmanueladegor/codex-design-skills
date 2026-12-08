#!/usr/bin/env python3
"""Create a clean source archive, excluding installs, secrets and fetched components."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

ROOT=Path(__file__).resolve().parents[1]
FILES=['README.md','CODEX-SETUP.md','CLAUDE-SETUP.md','LICENSE','THIRD-PARTY-NOTICES.md','CHANGELOG.md',
       'MAINTAINING.md','VERSION','install_design_tools.py','upstream.json','.gitignore']
DIRS=['skills','tests','scripts','docs','.github','demo']
EXCLUDE={'node_modules','dist','.git','.agents','.claude','.codex','.impeccable','__pycache__','.DS_Store',
         'test-results','playwright-report','assets'}
version=(ROOT/'VERSION').read_text().strip()
output=ROOT/'release'/f'codex-design-skills-v{version}.zip'
output.parent.mkdir(exist_ok=True)
candidates=[ROOT/f for f in FILES]
for folder in DIRS:
    for file in (ROOT/folder).rglob('*'):
        rel=file.relative_to(ROOT)
        if not file.is_file() or file.is_symlink() or any(part in EXCLUDE for part in rel.parts):continue
        if file.name.startswith('.env') or file.suffix in {'.pyc','.log'}:continue
        if str(rel)=='demo/src/components/SplitText.tsx':continue
        if str(rel)=='demo/public/icons.svg':continue
        candidates.append(file)
with ZipFile(output,'w',ZIP_DEFLATED) as archive:
    for file in sorted(set(candidates)):
        archive.write(file,'codex-design-skills/'+file.relative_to(ROOT).as_posix())
with ZipFile(output) as archive:
    assert archive.testzip() is None
    assert not any('node_modules/' in name or name.endswith('SplitText.tsx') for name in archive.namelist())
    print(f'{output}\n{len(archive.namelist())} files; {output.stat().st_size:,} bytes')
