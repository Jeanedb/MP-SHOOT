"""Verify the alpha contains the inspected game assets and an intact offline package."""
from hashlib import sha256
from pathlib import Path
import re
import subprocess
import sys
import tempfile
from zipfile import ZipFile

root = Path(__file__).resolve().parents[3]
old = (root / 'MP_SHOOT_V14_6B_307_FINAL_INSPECTION.html').read_text()
file = root / 'MP_SHOOT_V14_6B_308_HOLIDAY_ALPHA.html'
new = file.read_text()
scripts = lambda s: re.findall(r'<script[^>]*>([\s\S]*?)</script>', s)
a, = scripts(old)
boot, b = scripts(new)
a = a.replace('V14.6B.307', 'V14.6B.308')
a = a.replace("if(!gl){alert('WebGL unavailable');throw new Error('WebGL unavailable')}",
              'if(!gl){window.mpsAlpha308.showGraphicsError();return;}')
a = a.replace("e.target.matches('input[type=range],input[type=file],select')",
              "e.target.matches('input,textarea,select')")
a = a.replace('button,input:not([type=hidden]):not([type=file]),select,summary,a[href]',
              'button,input:not([type=hidden]):not([type=file]),textarea,select,summary,a[href]')
assert a[:a.rindex('})();')] == b[:b.index('\n// V308 — Holiday Alpha')]
assets = lambda s: [sha256(v.encode()).digest() for v in re.findall(r'data:[^\s"\'<>\x60]+', s)]
assert assets(old) == assets(new)
assert 'window.__test' not in new
print('PASS original campaign, rendering, combat, level source and embedded assets preserved')
with tempfile.TemporaryDirectory() as d:
    for i, script in enumerate([boot, b]):
        p = Path(d) / f'script{i}.js'
        p.write_text(script)
        subprocess.run(['node', '--check', p], check=True)
archive = root / 'dist/MP_SHOOT_ALPHA_V308.zip'
with ZipFile(archive) as bundle:
    assert bundle.testzip() is None
    assert len(bundle.namelist()) == 3
    assert bundle.read('MP_SHOOT_ALPHA_V308/PLAY_MP_SHOOT.html') == file.read_bytes()
    for name in ['START_HERE.txt', 'FEEDBACK.txt']:
        assert bundle.read('MP_SHOOT_ALPHA_V308/' + name) == (root / 'tools/alpha_v308' / name).read_bytes()
print('PASS shipping JavaScript parses and the ZIP contains the exact HTML and two tester guides')
before = [sha256(p.read_bytes()).digest() for p in [file, archive]]
subprocess.run([sys.executable, str(root / 'tools/alpha_v308/build.py')], check=True)
assert before == [sha256(p.read_bytes()).digest() for p in [file, archive]]
print('PASS both deliverables rebuild byte for byte')
