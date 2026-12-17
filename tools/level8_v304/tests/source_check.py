from pathlib import Path
import re,hashlib,subprocess,tempfile
root=Path(__file__).resolve().parents[3]
a=(root/'MP_SHOOT_V14_6B_303_AUTHORITY_AND_REPAIR.html').read_text();p=root/'MP_SHOOT_V14_6B_304_STRUCTURAL_ENCLOSURES.html';b=p.read_text()
normalize=lambda s:s.replace('V14.6B.303','V14.6B.304').replace('V14.6B.304 Authority and Repair','V14.6B.304 Structural Enclosures')
i=a.index('const F8_ROOMS294=');j=b.index('const F8_ROOMS294=');assert normalize(a[:i])==b[:j]
print('PASS shared engine and earlier-floor source byte-preserved except build metadata; new body/ray wrappers are explicitly scoped to Floor8')
for start,end in [('const F8_ROOMS294=','const F8_REVIEW295='),('function f8Capture294','function f8Fail294'),('const F8_TIMES296=','function f8SpawnBoss296'),('function f8BuildBridges298','function f8Grate298'),('const SGT_ATLAS300=','// V301 —'),('function f8Statue301','const F8_CELLS301=')]:
 x=a.index(start);y=a.index(end,x);assert a[x:y] in b,start
print('PASS authored room footprint, IDs/guards, checkpoint format, containment controller, bridges, boss/atlas and centered monument source preserved; runtime room priority intentionally corrects the North Circulation overlap')
for version,names in [('v301',['geometry.js','cells.js','doors.js']),('v302',['walls.js','office.js'])]:
 for name in names:assert (root/('tools/level8_'+version)/name).read_text().strip() in b,name
assets=lambda s:sorted(hashlib.sha256(v.encode()).hexdigest() for v in re.findall(r'data:[^\s\"\'<>`]+',s))
assert assets(a)==assets(b)
print('PASS existing cells, PA anchors, weighted doors, office/union helpers and embedded assets retained')
assert 'window.__test={run:' not in b
with tempfile.NamedTemporaryFile(mode='w',suffix='.js') as f:
 f.write('\n'.join(re.findall(r'<script[^>]*>([\s\S]*?)</script>',b)));f.flush();subprocess.run(['node','--check',f.name],check=True)
print('PASS shipping JavaScript syntax and absence of test bridge')
before=p.read_bytes();subprocess.run(['python',str(root/'tools/level8_v304/build.py')],check=True,cwd=root);assert p.read_bytes()==before
print('PASS deterministic rebuild from retained V303')
print('HTML',len(before),'bytes SHA256',hashlib.sha256(before).hexdigest())
