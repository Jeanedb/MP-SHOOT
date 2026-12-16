from pathlib import Path
import re,hashlib,subprocess,tempfile
root=Path(__file__).resolve().parents[3]
a=(root/'MP_SHOOT_V14_6B_301_STANDARDS_AND_STATUARY.html').read_text();p=root/'MP_SHOOT_V14_6B_302_ADMINISTRATION_AND_JOINS.html';b=p.read_text()
normalize=lambda s:s.replace('V14.6B.301','V14.6B.302').replace('V14.6B.302 Standards and Statuary','V14.6B.302 Administration and Joins')
i=a.index('const F8_ROOMS294=');j=b.index('const F8_ROOMS294=');assert normalize(a[:i])==b[:j]
print('PASS source before Level8 byte-preserved except build metadata: earlier floors, shared rendering, collision and jump/door branches')
for start,end in [('const F8_ROOMS294=','const F8_REVIEW295='),('function f8Floor295','function f8Art294'),('function f8Capture294','function f8Fail294'),('const F8_TIMES296=','function f8SpawnBoss296'),('function f8BuildBridges298','function f8Grate298'),('const SGT_ATLAS300=','// V301 —')]:
 x=a.index(start);y=a.index(end,x);chunk=a[x:y];assert chunk in b,start
print('PASS authored footprint, IDs, guards, lava, progression, checkpoint format, lockdown controller, bridges and entire boss/atlas preserved')
for name in ['geometry.js','cells.js','dressing.js','doors.js']:
 chunk=(root/'tools/level8_v301'/name).read_text().strip();assert chunk in b,name
print('PASS V301 cells, speaker system and heavy doors preserved')
assert 'window.__test={run:' not in b
with tempfile.NamedTemporaryFile(mode='w',suffix='.js') as f:
 f.write('\n'.join(re.findall(r'<script[^>]*>([\s\S]*?)</script>',b)));f.flush();subprocess.run(['node','--check',f.name],check=True)
print('PASS shipping JavaScript syntax and absence of test bridge')
before=p.read_bytes();subprocess.run(['python',str(root/'tools/level8_v302/build.py')],check=True,cwd=root);assert p.read_bytes()==before
print('PASS deterministic rebuild from retained V301')
print('HTML',len(before),'bytes SHA256',hashlib.sha256(before).hexdigest())
