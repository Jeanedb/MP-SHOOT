from pathlib import Path
import hashlib
import re
import subprocess
import sys
import tempfile

root = Path(__file__).resolve().parents[3]
baseline = root / 'MP_SHOOT_V14_6B_305_DOWNWARD_REASSIGNMENT.html'
candidate = root / 'MP_SHOOT_V14_6B_306_ENCLOSED_COURT.html'
a, b = baseline.read_text(), candidate.read_text()
normalize = lambda s: s.replace('V14.6B.305', 'V14.6B.306').replace(
    'V14.6B.306 Downward Reassignment', 'V14.6B.306 Enclosed Court')
assert normalize(a[:a.index('const F8_ROOMS294=')]) == b[:b.index('const F8_ROOMS294=')]
print('PASS shared engine and earlier-floor source preserved except build metadata')

for start, end in [
    ('const F8_TIMES296=', 'function f8SpawnBoss296'),
    ('function f8BuildBridges298', 'function f8Grate298'),
    ('const SGT_ATLAS300=', '// V301 —'),
]:
    x = a.index(start)
    assert a[x:a.index(end, x)] in b, start
for version, names in [
    ('v301', ['geometry.js', 'cells.js', 'doors.js']),
    ('v302', ['walls.js', 'office.js']),
    ('v305', ['station.js', 'ending.js']),
]:
    for name in names:
        assert (root / ('tools/level8_' + version) / name).read_text().strip() in b, name
assert (root / 'tools/level8_v306/court.js').read_text().strip() in b
print('PASS complete boss/atlas, containment, bridges, cell interiors/PA, weighted doors, offices and chute ending retained')

extract = lambda s, name: re.search(r'const ' + name + r'=(\[.*?\]);', s).group(1)
for name in ['F8_ROOMS294', 'F8_GUARDS294']:
    assert extract(a, name) == extract(b, name), name
assert "F8_ROOMS294.unshift(F8_ROSTRUM306.slice())" in b
assert "F8_LAYOUT297.rooms.unshift(F8_ROSTRUM306.slice())" in b
assets = lambda s: sorted(hashlib.sha256(v.encode()).hexdigest() for v in re.findall(r'data:[^\s\"\'<>`]+', s))
assert assets(a) == assets(b)
print('PASS original room footprints, guard placements and embedded assets unchanged; supported rostrum added to both room consumers')

assert 'window.__test={run:' not in b
with tempfile.NamedTemporaryFile(mode='w', suffix='.js') as f:
    f.write('\n'.join(re.findall(r'<script[^>]*>([\s\S]*?)</script>', b)))
    f.flush()
    subprocess.run(['node', '--check', f.name], check=True)
print('PASS shipping JavaScript syntax and no injected test bridge')

before = candidate.read_bytes()
subprocess.run([sys.executable, str(root / 'tools/level8_v306/build.py')], check=True, cwd=root)
assert candidate.read_bytes() == before
print('PASS deterministic rebuild from retained V305')
print('HTML', len(before), 'bytes SHA256', hashlib.sha256(before).hexdigest())
