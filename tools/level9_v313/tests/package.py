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
source = root / 'MP_SHOOT_V14_6B_312_HELL_ON_FILE.html'
page = root / 'MP_SHOOT_V14_6B_313_UNSAFE_PASSAGE.html'
archive = root / 'dist/MP_SHOOT_V313_UNSAFE_PASSAGE.zip'


def assets(data):
    return [sha256(v).digest() for v in re.findall(rb'data:[a-zA-Z0-9.+-]+/[^\s"\'<>\x60]+', data)]


html = page.read_bytes()
prior = source.read_bytes()
assert len(assets(prior)) > 100 and assets(prior) == assets(html)
# Fixtures, furnishings and materials stay identical inside the occupied rooms.
for start, end in [(b'function lamp9(', b' for(const z of [-9,7])'),
                   (b'function ops9(', b'function landmarks9()'),
                   (b'const C9={', b'function deck9('),
                   (b'function portal9(', b'function horizon9()'),
                   (b'function relics312(', b'function lamp9(')]:
    def fragment(data):
        i = data.index(start)
        return data[i:data.index(end, i)]
    assert fragment(prior) == fragment(html), start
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
