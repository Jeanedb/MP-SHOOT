"""Layer the exterior art pass onto the released V311 walkthrough."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

here = Path(__file__).resolve().parent
root = here.parents[1]
prev = here.parent / 'level9_v311'
base = (root / 'MP_SHOOT_V14_6B_311_BEYOND_JURISDICTION.html').read_bytes()
assert sha256(base).hexdigest() == '93686fb12aa19a39bf628975ea06db4b95e29f723e442cce60859fbe7630324d'
doc = base.decode()

def change(old, new):
    global doc
    assert doc.count(old) == 1, old
    doc = doc.replace(old, new)

for key in ['V14.6B.311', 'DEV V311', 'Dev V311', 'Dev_V311', 'V311   /   09']:
    doc = doc.replace(key, key.replace('311','312'))
change('Dev V312 — Holiday Playtest', 'Dev V312 — Beyond Jurisdiction')
original = (prev/'horizon.js').read_text()
scene = '\n'.join((here/p).read_text() for p in ('stone.js','bones.js','inferno.js'))
change(original[original.index('function landscape9()'):], scene)
# Keep the original sky, eclipse and the distant embers. Break up the regular
# antenna towers on the horizon without changing the backdrop's random stream.
change("q.lineTo(j+w*.52,edge-h);","q.lineTo(j+w*.52,Math.abs(j+w*.52-x)<48?Math.max(464,edge-h):edge-h);")
old = original[original.index('q.fillStyle=c;q.fillRect(X,Y'):original.index('  }\n }\n q.fillStyle=')]
change(old,(here/'skyline.js').read_text())
change('if(f9.enclosed)return;', "if(f9.enclosed||f9.inStacks)return;")
change("f9.enclosed=r?.id==='transfer'||r?.id==='guard';",
       """// The two offset doorways at x=-32 and -24 block every exterior
  // sightline west of x=-46, even from the south wall of reception.
  f9.enclosed=player.x< -46||r?.id==='guard';f9.inStacks=r?.zone==='vault';""")
change("if(o.group9==='landscape'&&f9.enclosed)return;", """if(o.group9==='landscape'&&(f9.enclosed||f9.inStacks))return;
  if(o.inferno312&&!visible312(o.inferno312))return;
  if(f9.enclosed&&o.group9==='building'){
   const minX=o.x+(o.mesh?.bounds?.[0]??-.5)*o.sx;
   if(minX> -23)return;
  }""")
change('structure9();landmarks9();','structure9();landmarks9();relics312();')
change('2.14,z,.29,.4,.29,cyan,false,1','2.14,z,.23,.36,.24,[1,.51,.17,1],false,1')
change('box9(40.58,9,z,.18,12,.26,gold,false,.84)','box9(40.58,9,z,.18,12,.26,gold,false,.5)')
change("lock?C9.warm:C9.cyan,1", "lock?C9.warm:C9.paper,1")
out = root/'MP_SHOOT_V14_6B_312_HELL_ON_FILE.html'
out.write_bytes(doc.encode())
print(out.name,out.stat().st_size,sha256(out.read_bytes()).hexdigest())
folder = 'MP_SHOOT_V312_HELL_ON_FILE'
package = root/'dist'/(folder+'.zip')
package.parent.mkdir(exist_ok=True)
with ZipFile(package,'w') as bundle:
    for name, data in [('PLAY_MP_SHOOT.html',out.read_bytes()),
                       ('START_HERE.txt',(here/'START_HERE.txt').read_bytes())]:
        entry = ZipInfo(folder+'/'+name,(2026,1,1,0,0,0))
        entry.external_attr = 0o100644 << 16
        bundle.writestr(entry,data,compress_type=ZIP_DEFLATED,compresslevel=6)
print(package.name,package.stat().st_size,sha256(package.read_bytes()).hexdigest())
