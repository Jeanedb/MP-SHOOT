from pathlib import Path
import re,hashlib,subprocess,tempfile
root=Path(__file__).resolve().parents[3]
a=(root/'MP_SHOOT_V14_6B_302_ADMINISTRATION_AND_JOINS.html').read_text();p=root/'MP_SHOOT_V14_6B_303_AUTHORITY_AND_REPAIR.html';b=p.read_text()
normalize=lambda s:s.replace('V14.6B.302','V14.6B.303').replace('V14.6B.303 Administration and Joins','V14.6B.303 Authority and Repair')
i=a.index('const F8_ROOMS294=');j=b.index('const F8_ROOMS294=');assert normalize(a[:i])==b[:j]
print('PASS shared rendering, physics, earlier floors and pre-Level8 source byte-preserved except build metadata')
for start,end in [('const F8_ROOMS294=','const F8_REVIEW295='),('function f8Capture294','function f8Fail294'),('const F8_TIMES296=','function f8SpawnBoss296'),('function f8BuildBridges298','function f8Grate298'),('const SGT_ATLAS300=','// V301 —'),('function f8Statue301','const F8_CELLS301=')]:
 x=a.index(start);y=a.index(end,x);assert a[x:y] in b,start
print('PASS authored campaign footprint/IDs/guards, checkpoint format, containment controller, bridges, entire boss/atlas and centered court monument preserved')
for name in ['geometry.js','cells.js','doors.js']:
 assert (root/'tools/level8_v301'/name).read_text().strip() in b,name
for name in ['walls.js','office.js']:
 assert (root/'tools/level8_v302'/name).read_text().strip() in b,name
print('PASS original cells/PA audio anchors/weighted doors, V302 structural union and office constructors retained; repairs are scoped to Level8 construction')
assert 'window.__test={run:' not in b
with tempfile.NamedTemporaryFile(mode='w',suffix='.js') as f:
 f.write('\n'.join(re.findall(r'<script[^>]*>([\s\S]*?)</script>',b)));f.flush();subprocess.run(['node','--check',f.name],check=True)
print('PASS shipping JavaScript syntax and no test bridge')
before=p.read_bytes();subprocess.run(['python',str(root/'tools/level8_v303/build.py')],check=True,cwd=root);assert p.read_bytes()==before
print('PASS deterministic rebuild from retained V302')
print('HTML',len(before),'bytes SHA256',hashlib.sha256(before).hexdigest())
