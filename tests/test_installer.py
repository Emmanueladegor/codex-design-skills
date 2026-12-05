import importlib.util
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

spec=importlib.util.spec_from_file_location('installer',Path(__file__).resolve().parents[1]/'install_design_tools.py')
installer=importlib.util.module_from_spec(spec)
spec.loader.exec_module(installer)

class InstallTests(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.dest=Path(self.temp.name)/'skills with spaces'
    def test_preview_has_no_side_effects_or_fetches(self):
        with patch.object(installer,'fetch') as fetch:
            installer.install(['lenis','impeccable'],self.dest,installer.catalog(),True)
        fetch.assert_not_called()
        self.assertFalse(self.dest.exists())
    def test_local_install_and_rerun_preserves_edits(self):
        self.assertEqual(installer.install(['lenis'],self.dest,installer.catalog()),['lenis'])
        file=self.dest/'lenis/SKILL.md'
        file.write_text(file.read_text()+'\nUser customization\n')
        before=file.read_bytes()
        self.assertEqual(installer.install(['lenis'],self.dest,installer.catalog()),[])
        self.assertEqual(file.read_bytes(),before)
    def test_download_failure_writes_no_skills(self):
        with patch.object(installer,'fetch',side_effect=OSError('offline')):
            with self.assertRaises(OSError):
                installer.install(['lenis','impeccable'],self.dest,installer.catalog())
        self.assertFalse(self.dest.exists())
    def test_write_failure_rolls_back_new_skills(self):
        original=installer.shutil.copytree
        calls=0
        def fail_second(*args,**kwargs):
            nonlocal calls
            calls+=1
            if calls==2: raise OSError('disk full')
            return original(*args,**kwargs)
        with patch.object(installer.shutil,'copytree',side_effect=fail_second):
            with self.assertRaises(OSError):
                installer.install(['lenis','motion-react'],self.dest,installer.catalog())
        self.assertEqual(list(self.dest.iterdir()),[])
    def test_existing_invalid_directory_is_preserved(self):
        (self.dest/'lenis').mkdir(parents=True)
        sentinel=self.dest/'lenis/keep.txt'; sentinel.write_text('keep')
        with self.assertRaises(OSError):
            installer.install(['lenis'],self.dest,installer.catalog())
        self.assertEqual(sentinel.read_text(),'keep')
    def test_existing_symlink_is_not_followed(self):
        self.dest.mkdir();other=Path(self.temp.name)/'other';other.mkdir()
        try:(self.dest/'lenis').symlink_to(other,target_is_directory=True)
        except OSError:self.skipTest('Symlinks not supported for this account')
        with self.assertRaises(ValueError):installer.install(['lenis'],self.dest,installer.catalog())
        self.assertEqual(list(other.iterdir()),[])
    def test_all_bundled_skills_are_valid(self):
        for name in installer.LOCAL:installer.valid_skill(installer.ROOT/'skills'/name)
    def test_project_scope_does_not_touch_home(self):
        project=Path(self.temp.name)/'project'
        with patch.dict('os.environ',{'CODEX_HOME':str(Path(self.temp.name)/'home')}):
            self.assertEqual(installer.main(['--project',str(project),'--only','lenis']),0)
        self.assertTrue((project/'.agents/skills/lenis/SKILL.md').is_file())
        self.assertFalse((Path(self.temp.name)/'home').exists())

if __name__=='__main__':unittest.main()
