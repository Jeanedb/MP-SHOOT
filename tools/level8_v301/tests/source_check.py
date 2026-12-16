from pathlib import Path
import re,hashlib,subprocess,tempfile
root=Path(__file__).resolve().parents[3]
a=(root/'MP_SHOOT_V14_6B_300_SERGEANT_MAJOR.html').read_text();p=root/'MP_SHOOT_V14_6B_301_STANDARDS_AND_STATUARY.html';b=p.read_text()
old='for(const d of doors)d.open+=(d.target-d.open)*Math.min(1,dt*6);'
new='for(const d of doors){if(activeLevel===8&&d.f8Heavy301)d.open=f8HeavyStep301(d,d.open,dt);else d.open+=(d.target-d.open)*Math.min(1,dt*6);}'
i=a.index('// V300 — Floor 8');j=b.index('// V300 — Floor 8')
assert a[:i].replace('V14.6B.300','V14.6B.301').replace('V14.6B.301 Sergeant Major','V14.6B.301 Standards and Statuary')==b[:j].replace(new,old)
print('PASS earlier source byte-preserved except metadata and one guarded Floor8 door branch')
for start,end in [('const F8_ROOMS294=','const F8_REVIEW295='),('function f8Floor295','function f8Art294'),('function f8Capture294','function f8Fail294'),('const F8_TIMES296=','function f8SpawnBoss296'),('function f8BuildBridges298','function f8Grate298'),('const SGT_ATLAS300=','})();')]:
 x=a.index(start);y=a.index(end,x);chunk=a[x:y]
 assert chunk in b,start
print('PASS layout, IDs, guards, lava, timing/controller, checkpoint format, bridges and entire V300 boss/atlas integration preserved')
assert 'window.__test={run:' not in b
with tempfile.NamedTemporaryFile(mode='w',suffix='.js') as f:
 f.write('\n'.join(re.findall(r'<script[^>]*>([\s\S]*?)</script>',b)));f.flush();subprocess.run(['node','--check',f.name],check=True)
print('PASS shipping JavaScript syntax and absence of test bridge')
before=p.read_bytes();subprocess.run(['python',str(root/'tools/level8_v301/build.py')],check=True,cwd=root);assert p.read_bytes()==before
print('PASS deterministic rebuild from retained V300')
print('HTML',len(before),'bytes SHA256',hashlib.sha256(before).hexdigest())
