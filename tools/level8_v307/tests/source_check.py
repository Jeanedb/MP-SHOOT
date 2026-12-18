"""Guard the retained assets and earlier campaign floors when packaging Floor 8."""
from pathlib import Path
import hashlib
import re
import json
import subprocess
import sys
import tempfile

root = Path(__file__).resolve().parents[3]
baseline = root / 'MP_SHOOT_V14_6B_306_ENCLOSED_COURT.html'
candidate = root / 'MP_SHOOT_V14_6B_307_FINAL_INSPECTION.html'
a, b = baseline.read_text(), candidate.read_text()
head = 'const F8_ROOMS294='
before = a.split(head)[0].replace('V14.6B.306', 'V14.6B.307').replace(
    'V14.6B.307 Enclosed Court', 'V14.6B.307 Final Inspection')
css = '#objectiveStrip.floor8:before{left:10px}#objectiveStrip.floor8:after{right:10px}\n'
assert b.split(head)[0].replace(css, '') == before
print('PASS shared engine and earlier campaign source preserved except version and Floor 8 scoped CSS')

for start, end in [
    ('const F8_TIMES296=', 'function f8StartLock296'),
    ('function f8Passed296', 'function f8SpawnBoss296'),
    ('function f8BuildBridges298', 'function f8Grate298'),
    ('const SGT_ATLAS300=', '// V301 —'),
    ('// V305 —', '// V306 —'),
]:
    i = a.index(start)
    assert a[i:a.index(end, i)].strip() in b, start

court = (root / 'tools/level8_v306/court.js').read_text().strip()
assert court.replace("['ADDRESS ROSTRUM',23.2,-20.0]", "['ROSTRUM',23.2,-19.7]") in b
for name in ['F8_ROOMS294', 'F8_GUARDS294', 'F8_LAYOUT297']:
    pattern = r'const ' + name + r'=(.*?);\n'
    x, y = (re.search(pattern, game).group(1) for game in (a, b))
    if name == 'F8_LAYOUT297':
        # Only the two crowded map labels can change position here.
        x, y = json.loads(x), json.loads(y)
        x['labels'] = [{'HOLDING': ['HOLDING', 1.6, -42.6],
                        'PRESSURE / +3 m': ['PRESSURE +3 m', 17.5, 71.2]}.get(row[0], row)
                       for row in x['labels']]
    assert x == y, name

def assets(text):
    return [hashlib.sha256(v.encode()).digest() for v in re.findall(r'data:[^\s"\'<>\x60]+', text)]

assert assets(a) == assets(b)
print('PASS map footprints, spawns, containment deadlines and physics, bridges, boss, ending and embedded assets')

assert 'window.__test={run:' not in b
with tempfile.NamedTemporaryFile(mode='w', suffix='.js') as f:
    f.write('\n'.join(re.findall(r'<script[^>]*>([\s\S]*?)</script>', b)))
    f.flush()
    subprocess.run(['node', '--check', f.name], check=True)
print('PASS shipping JavaScript syntax with no test bridge')
digest = hashlib.sha256(candidate.read_bytes()).digest()
subprocess.run([sys.executable, str(root / 'tools/level8_v307/build.py')], check=True, cwd=root)
assert hashlib.sha256(candidate.read_bytes()).digest() == digest
print('PASS deterministic rebuild from V306')
