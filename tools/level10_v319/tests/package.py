"""Check embedded assets, JavaScript, ZIP payload, and reproducibility."""
from hashlib import sha256
from pathlib import Path
import re
import subprocess
import sys
import tempfile
from zipfile import ZipFile

here = Path(__file__).resolve().parents[1]
root = here.parents[1]
source = root / 'MP_SHOOT_V14_6B_318_THE_CHAIN_OF_COMMAND.html'
page = root / 'MP_SHOOT_V14_6B_319_COMPASSIONATE_LEAVE.html'
archive = root / 'dist/MP_SHOOT_V319_COMPASSIONATE_LEAVE.zip'


def assets(data):
    return [sha256(v).digest() for v in re.findall(rb'data:[a-zA-Z0-9.+-]+/[^\s"\'<>\x60]+', data)]


html = page.read_bytes()
prior = source.read_bytes()
assert len(assets(prior)) > 100 and assets(prior) == assets(html)
assert b'window.__test' not in html
with tempfile.TemporaryDirectory() as d:
    scripts = re.findall(rb'<script[^>]*>([\s\S]*?)</script>', html)
    assert len(scripts) == 2
    for i, js in enumerate(scripts):
        path = Path(d) / f'script{i}.js'
        path.write_bytes(js)
        subprocess.run(['node', '--check', str(path)], check=True)
with ZipFile(archive) as bundle:
    assert bundle.testzip() is None
    assert bundle.read(archive.stem + '/PLAY_MP_SHOOT.html') == html
    assert bundle.read(archive.stem + '/START_HERE.txt') == (here / 'START_HERE.txt').read_bytes()
before = [sha256(p.read_bytes()).digest() for p in (page, archive)]
subprocess.run([sys.executable, str(here / 'build.py')], check=True)
assert before == [sha256(p.read_bytes()).digest() for p in (page, archive)]
print('PASS unchanged assets, script syntax, ZIP integrity, launch instructions and identical rebuild')
