"""Exercise published PR source identity through the real CLI and Git objects."""
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / 'scripts/ci/release_contract.py'


class PrReleaseIdentityTests(unittest.TestCase):
    def setUp(self):
        temporary = tempfile.TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        self.root = Path(temporary.name)
        self.env = {k: v for k, v in os.environ.items() if not k.startswith('GIT_')}
        self.env.update(GIT_CONFIG_NOSYSTEM='1', GIT_CONFIG_GLOBAL=os.devnull)
        self.git('init', '--quiet')
        (self.root / 'LICENSE').write_text('MIT License\n', encoding='utf8')
        (self.root / 'VERSION').write_text('5.9.0\n', encoding='utf8')
        (self.root / 'CHANGELOG.md').write_text('# Changelog\n\n## v5.9.0\n\n- Initial release.\n', encoding='utf8')
        self.git('add', '.')
        self.git('commit', '--quiet', '-m', 'Base')
        self.base = self.git('rev-parse', 'HEAD')
        (self.root / 'VERSION').write_text('5.9.1\n', encoding='utf8')
        (self.root / 'CHANGELOG.md').write_text('# Changelog\n\n## v5.9.1\n\n- Correct terminal sizing.\n', encoding='utf8')
        self.git('add', '.')
        self.git('commit', '--quiet', '-m', 'Published source')
        self.source = self.git('rev-parse', 'HEAD')
        self.git('tag', 'v5.9.1')
        tree = self.git('rev-parse', 'HEAD^{tree}')
        merge = self.git('commit-tree', tree, '-p', self.base, '-p', self.source, '-m', 'Synthetic PR merge')
        self.git('checkout', '--quiet', '--detach', merge)

    def git(self, *args):
        return subprocess.check_output(['git', '-c', 'user.name=Fixture', '-c',
            'user.email=fixture@example.invalid', '-c', 'commit.gpgSign=false', *args],
            cwd=self.root, env=self.env, text=True, timeout=15).strip()

    def check(self, *args):
        return subprocess.run([sys.executable, '-B', str(SCRIPT), 'check', '--root',
            str(self.root), *args], env=self.env, text=True, capture_output=True, timeout=15)

    def test_published_source_can_be_validated_from_a_synthetic_merge_checkout(self):
        result = self.check('--base-ref', self.base, '--head-sha', self.source)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(json.loads(result.stdout)['head_sha'], self.source)
        self.assertTrue(json.loads(result.stdout)['tag_exists'])
        self.assertEqual(self.git('rev-parse', 'v5.9.1'), self.source)

    def test_default_publication_check_still_rejects_a_different_checkout(self):
        result = self.check()
        self.assertEqual(result.returncode, 2)
        self.assertIn('already exists and points to', result.stderr)

    def test_pr_source_option_requires_a_base_and_a_full_commit_identity(self):
        for args in [('--head-sha', self.source),
                     ('--base-ref', self.base, '--head-sha', 'HEAD')]:
            with self.subTest(args=args):
                result = self.check(*args)
                self.assertEqual(result.returncode, 2)
                self.assertIn('ERROR RELEASE:', result.stderr)

    def test_wrong_or_unrelated_source_cannot_bypass_tag_identity(self):
        tree = self.git('rev-parse', 'HEAD^{tree}')
        unrelated = self.git('commit-tree', tree, '-m', 'Unrelated source')
        for sha in (self.base, unrelated):
            with self.subTest(sha=sha):
                result = self.check('--base-ref', self.base, '--head-sha', sha)
                self.assertEqual(result.returncode, 2)
                self.assertIn('ERROR RELEASE:', result.stderr)


if __name__ == '__main__':
    unittest.main()
