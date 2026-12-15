from pathlib import Path
import hashlib,json,subprocess
root=Path(__file__).resolve().parents[3]
old=(root/'MP_SHOOT_V14_6B_297_DISCIPLINARY_COMPLEX.html').read_text()
p=root/'MP_SHOOT_V14_6B_298_CEREMONIAL_INFERNO.html';new=p.read_text()
a=old[:old.index('// V297 — Floor 8')].replace('V14.6B.297','V14.6B.298').replace('V14.6B.298 Disciplinary Complex','V14.6B.298 Ceremonial Inferno').replace('gl.uniform1f(finishU277,activeLevel===7?1:0)','gl.uniform1f(finishU277,activeLevel===7||activeLevel===8?1:0)')
assert a==new[:new.index('// V298 — Floor 8')]
assert new.count('gl.uniform1f(finishU277,activeLevel===7||activeLevel===8?1:0)')==1
assert 'window.__test' not in new
assert "f8Gate294('sectorNorth296'" not in new
assert "f8Gate294('sectorSouth296'" not in new
script=new[new.index('<script>')+8:new.rindex('</script>')]
t=Path('/tmp/mp-shoot-v298-syntax.js');t.write_text(script);subprocess.run(['node','--check',str(t)],check=True)
digest=hashlib.sha256(p.read_bytes()).hexdigest()
subprocess.run(['python',str(root/'tools/level8_v298/build.py')],check=True,cwd=root)
assert digest==hashlib.sha256(p.read_bytes()).hexdigest()
result={'file':p.name,'bytes':p.stat().st_size,'sha256':digest,'earlier_source':'byte-identical after version/title and one Level 8 material-enable guard normalization','syntax':True,'reproducible':True,'shipping_test_hook':False}
(root/'docs/level8-v298/validation.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps(result,indent=2))
