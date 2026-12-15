"""Preservation, original asset identity, syntax and reproducible offline build checks."""
from pathlib import Path
import base64,hashlib,json,re,subprocess,tempfile
root=Path(__file__).resolve().parents[3]
a=(root/'MP_SHOOT_V14_6B_299_RELAY_BULKHEAD.html').read_text()
p=root/'MP_SHOOT_V14_6B_300_SERGEANT_MAJOR.html'; b=p.read_text()
i=a.index('// V299 — Floor 8');j=b.index('// V300 — Floor 8')
assert a[:i].replace('V14.6B.299','V14.6B.300').replace('V14.6B.300 Relay Bulkhead','V14.6B.300 Sergeant Major')==b[:j]
print('PASS earlier engine/Floors 1–7 byte preserved except title/version metadata')
for begin,end in [('const F8_ROOMS294=','const F8_LAYOUT297='),('const F8_LAYOUT297=','const F8_REVIEW295='),('function f8Floor295','function f8Art294'),('function f8Build294','function startLevel8'),('function f8Capture294','function f8Fail294'),('function f8StartLock296','function f8SpawnBoss296'),('function f8BuildBridges298','function f8Grate298')]:
 part=a[a.index(begin):a.index(end,a.index(begin))];assert part in b,begin
print('PASS authored map, enemies, IDs, environmental lava, checkpoint format, six-leaf lockdown and moving bridges preserved')
asset=(root/'assets/bosses/sergeant_major/sgt_major_full_atlas.webp').read_bytes()
assert hashlib.sha256(asset).hexdigest()=='f47c118fd8d271c94e6ab2fa1cde2a65652c3cf2d75c5906f300091924e20e90'
encoded=re.search(r'const SGT_IMAGE300="data:image/webp;base64,([^"]+)";',b)
assert base64.b64decode(encoded[1])==asset
assert b.count('const SGT_IMAGE300=')==1
assert 'window.__test={run:' not in b
print('PASS exact supplied WebP embedded once; no shipped test hook or external asset dependency')
scripts=re.findall(r'<script[^>]*>([\s\S]*?)</script>',b)
with tempfile.NamedTemporaryFile(suffix='.js',mode='w') as f:
 f.write('\n'.join(scripts));f.flush();subprocess.run(['node','--check',f.name],check=True)
print('PASS generated JavaScript syntax')
before=p.read_bytes();subprocess.run(['python',str(root/'tools/level8_v300/build.py')],cwd=root,check=True);assert p.read_bytes()==before
print('PASS deterministic rebuild from retained V299 and supplied runtime files')
print('HTML',len(before),'bytes SHA256',hashlib.sha256(before).hexdigest())
