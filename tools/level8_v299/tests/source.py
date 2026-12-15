from pathlib import Path
import hashlib,json,subprocess
root=Path(__file__).resolve().parents[3]
old=(root/'MP_SHOOT_V14_6B_298_CEREMONIAL_INFERNO.html').read_text();p=root/'MP_SHOOT_V14_6B_299_RELAY_BULKHEAD.html';new=p.read_text()
normalize=lambda s:s.replace('V14.6B.298','V14.6B.299').replace('V14.6B.299 Ceremonial Inferno','V14.6B.299 Relay Bulkhead')
assert normalize(old[:old.index('// V298 — Floor 8')])==new[:new.index('// V299 — Floor 8')]
a=old.index('function f8TickDoors296');b=new.index('function f8TickDoors296');assert normalize(old[a:])==new[b:]
rooms=lambda s:json.loads(s.split('const F8_ROOMS294=',1)[1].split(';',1)[0])
x,y=rooms(old),rooms(new);assert len(x)==len(y)
for a,b in zip(x,y):
 if a[0] not in ['Emergency catwalk','Catwalk descent']:assert a==b
for term in ['const F8_GUARDS294=',' const items='," for(const [type,x,z,tag]of [['health_small',99,5"]:
 assert old[old.index(term):].split('\n',1)[0]==new[new.index(term):].split('\n',1)[0]
assert 'window.__test' not in new
script=new[new.index('<script>')+8:new.rindex('</script>')];tmp=Path('/tmp/mp-shoot-v299-syntax.js');tmp.write_text(script);subprocess.run(['node','--check',str(tmp)],check=True)
digest=hashlib.sha256(p.read_bytes()).hexdigest();subprocess.run(['python',str(root/'tools/level8_v299/build.py')],cwd=root,check=True);assert digest==hashlib.sha256(p.read_bytes()).hexdigest()
assert hashlib.sha256((root/'MP_SHOOT_V14_6B_298_CEREMONIAL_INFERNO.html').read_bytes()).hexdigest()=='bbee840fbd694fdb86ac411b9d5d3e1ab20e36dcd7d2010f2f7de6bfe7d66b85'
v={'file':p.name,'bytes':p.stat().st_size,'sha256':digest,'reproducible':True,'syntax':True,'pre_floor8_source':'identical except version/title','containment_boss_dressing_suffix':'byte-identical from f8TickDoors296 onwards','pickups_guards_and_other_rooms':'unchanged','checkpoint_schema':298,'shipping_test_hook':False};(root/'docs/level8-v299/validation.json').write_text(json.dumps(v,indent=2)+'\n');print(json.dumps(v,indent=2))
