from pathlib import Path
from hashlib import sha256
from zipfile import ZipFile
import re
import subprocess
import sys
import tempfile

root = Path(__file__).resolve().parents[3]
file = root / 'MP_SHOOT_V14_6B_310_ALPHA_LOADOUT.html'
archive = root / 'dist/MP_SHOOT_ALPHA_V310.zip'
old = (root / 'MP_SHOOT_V14_6B_309_EMAIL_ALPHA.html').read_text()
new = file.read_text()
scripts = lambda s: re.findall(r'<script[^>]*>([\s\S]*?)</script>', s)
baseline = scripts(old)[1].replace('V14.6B.309', 'V14.6B.310').replace('Alpha V309', 'Alpha V310')
baseline = baseline.replace('ALPHA V309', 'ALPHA V310').replace('Alpha_V309', 'Alpha_V310')
assert baseline[:baseline.rindex('})();')] == scripts(new)[1].split('\n// V310 — Alpha starting equipment')[0]
assets = lambda s: [sha256(v.encode()).digest() for v in re.findall(r'data:[^\s"\'<>\x60]+', s)]
assert assets(old) == assets(new)
assert 'window.__test' not in new
with tempfile.TemporaryDirectory() as d:
    for i, script in enumerate(scripts(new)):
        p = Path(d) / f'script{i}.js'
        p.write_text(script)
        subprocess.run(['node', '--check', p], check=True)
with ZipFile(archive) as bundle:
    assert bundle.testzip() is None
    assert bundle.read('MP_SHOOT_ALPHA_V310/PLAY_MP_SHOOT.html') == file.read_bytes()
    assert b'START WITH ALL WEAPONS' in bundle.read('MP_SHOOT_ALPHA_V310/START_HERE.txt')
print('PASS unchanged existing game source/assets, shipping JavaScript syntax and packaged HTML/guide')
before = [sha256(p.read_bytes()).digest() for p in [file, archive]]
subprocess.run([sys.executable, str(root / 'tools/alpha_v310/build.py')], check=True)
assert before == [sha256(p.read_bytes()).digest() for p in [file, archive]]
print('PASS byte-identical HTML and ZIP rebuild')
