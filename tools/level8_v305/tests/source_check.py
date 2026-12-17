from pathlib import Path
import re,hashlib,subprocess,tempfile
root=Path(__file__).resolve().parents[3]
a=(root/'MP_SHOOT_V14_6B_304_STRUCTURAL_ENCLOSURES.html').read_text();p=root/'MP_SHOOT_V14_6B_305_DOWNWARD_REASSIGNMENT.html';b=p.read_text()
normalize=lambda s:s.replace('V14.6B.304','V14.6B.305').replace('V14.6B.305 Structural Enclosures','V14.6B.305 Downward Reassignment')
assert normalize(a[:a.index('const F8_ROOMS294=')])==b[:b.index('const F8_ROOMS294=')]
print('PASS shared engine/earlier-floor source preserved except version metadata')
for start,end in [('const F8_TIMES296=','function f8SpawnBoss296'),('function f8BuildBridges298','function f8Grate298'),('const SGT_ATLAS300=','// V301 —'),('function f8Statue301','const F8_CELLS301=')]:
 x=a.index(start);y=a.index(end,x);assert a[x:y] in b,start
for version,names in [('v301',['geometry.js','cells.js','doors.js']),('v302',['walls.js','office.js']),('v304',['enclosures.js','foundations.js'])]:
 for name in names:assert (root/('tools/level8_'+version)/name).read_text().strip() in b,name
print('PASS complete boss/atlas, containment, bridges, statue, cells/PA, weighted doors, offices and structural repairs retained')
extract=lambda s,name:re.search(r'const '+name+r'=(\[.*?\]);',s).group(1)
import json
before=json.loads(extract(a,'F8_ROOMS294'));after=json.loads(extract(b,'F8_ROOMS294'))
for r in before:
 if r[0]=='Extraction':r[0]='Personnel transfer'
assert before==after
assert extract(a,'F8_GUARDS294')==extract(b,'F8_GUARDS294')
assets=lambda s:sorted(hashlib.sha256(v.encode()).hexdigest() for v in re.findall(r'data:[^\s\"\'<>`]+',s))
assert assets(a)==assets(b)
print('PASS room footprint (one renamed exit room), guards and embedded assets unchanged')
assert 'window.__test={run:' not in b
with tempfile.NamedTemporaryFile(mode='w',suffix='.js') as f:
 f.write('\n'.join(re.findall(r'<script[^>]*>([\s\S]*?)</script>',b)));f.flush();subprocess.run(['node','--check',f.name],check=True)
print('PASS JavaScript syntax and no shipping test bridge')
before=p.read_bytes();subprocess.run(['python',str(root/'tools/level8_v305/build.py')],check=True,cwd=root);assert p.read_bytes()==before
print('PASS deterministic rebuild from retained V304')
print('HTML',len(before),'bytes SHA256',hashlib.sha256(before).hexdigest())
