"""Build a standalone V313 from the released V312 HTML and the Floor 9 deltas."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

here = Path(__file__).resolve().parent
root = here.parents[1]
base = (root / 'MP_SHOOT_V14_6B_312_HELL_ON_FILE.html').read_bytes()
assert sha256(base).hexdigest() == '4b7edf1f32673a4f33284af5ce289fd9809ebbb2ecd41c1cf76d2f56c2f2b807'
doc = base.decode()

def change(old, new):
    global doc
    assert doc.count(old) == 1, old
    doc = doc.replace(old, new)

def section(first, end, new):
    a = doc.index(first)
    change(doc[a:doc.index(end, a)], new)

for key in ['V14.6B.312', 'DEV V312', 'Dev V312', 'Dev_V312', 'V312   /   09']:
    doc = doc.replace(key, key.replace('312', '313'))

# Only the unroofed spans change footprint. Keep each landing and all doorways.
change('Causeway\',-12,-4,4,4,', "Causeway',-12,-2.5,4,2.5,")
change("Approach',16,-4,34,4,", "Approach',16,-2.5,34,2.5,")
change("Service Walk',6,8,12,17,", "Service Walk',7,8,11,17,")
change("Ramp',12,17,30,23,", "Ramp',12,18,30,22,")
change("Ascent',186,-11,206,1,", "Ascent',186,-9,206,-1,")
change('function plan9(){', (here/'spans.js').read_text()+'\nfunction plan9(){')
change('  if(cells.some(s=>s.x<X', '  fitSpan313(r);\n  if(cells.some(s=>s.x<X')
change('function deck9(r){', 'function deck9(r){\n if(r.span)return deck313(r);')
section("   if(!r.roof&&!other?.roof){", '   const high=Math.max(r.roof', '''   // Only the enclosed archive uses rail9. A drop outside is real.
   if(!r.roof&&!other?.roof)continue;
''')
change('[[-12,4,0],[4,16,0],[34,42,3]]', '[[4,16,0],[34,42,3]]')
change('for(const x of [-10,1,7,14,36])', 'for(const x of [7,14,36])')
# Bolt the old freestanding service sign to the first pair of pylons.
section(" box9(6.15,1.41,14,", " cooler9(-1,0,24);", """ box9(9,3.64,8.55,4.82,.19,.23,dark);
 for(const x of [7.61,10.39])box9(x,3.47,8.55,.08,.39,.08,metal);
 sign9(9,3.05,8.55,3.76,.65,'SERVICE WALK  /  A7',false);
""")
change('westChasm312();eastChasm312();','westChasm312();eastChasm312();quarry313();')
# Limit only the facade rock vertices, including the underside of roof caps.
change("const rnd=rand9(seed),faces=[],flow=[];", "const rnd=rand9(seed),faces=[],flow=[];let form=null;const hands=[];")
change("  let n=norm312(cross312(vec312(b,a),vec312(c,a)));", """  if(form){a=form(...a);b=form(...b);c=form(...c);}
  let n=norm312(cross312(vec312(b,a),vec312(c,a)));""")
change("return {rnd,tri,quad,sweep,bank,crag,fall,flush};","return {rnd,tri,quad,sweep,bank,crag,fall,flush,shape:f=>form=f,hands,vertex:()=>faces.length};")
change('o.mesh=mesh9(data);o.inferno312=section;', """o.mesh=mesh9(data);o.inferno312=section;
   if(!mat&&hands.length)o.petitions313=hands;""")
change("  if(f9.enclosed&&o.group9==='building'){","""  if(o.petitions313)grasp313(o);
  if(f9.enclosed&&o.group9==='building'){""")
change('function landscape9(){', (here/'quarry.js').read_text()+'\nfunction landscape9(){')
change('const beforeStep9=playerStep277;', (here/'traffic.js').read_text()+'\nconst beforeStep9=playerStep277;')
section(' if(room9(x,z))return terrainStepOK(ax,az,x,z);','};\nconst beforeFog9=', ' return step313(ax,az,x,z);\n')
section(' if(f9.fall){\n  f9.fall.time+=dt;', ' const y=player.y;updateBefore9(dt);', ''' if(f9.fall){fall313(dt);return;}
 const x0=player.x,z0=player.z;
''')
change('f9.fall={y,time:0};player.y=y;', 'beginFall313(x0,z0,y);')
change(' onArrival9(r);\n hintEl', ' settle313(r,y,dt);\n onArrival9(r);\n hintEl')
change(' if(!room9(X,Z)||blocked(X,Z,.33))',' if(!routeFloor313(X,Z)||blocked(X,Z,.33))')
change('ramps and railings. Build each reverse', 'ramps and open edges. Build each reverse')
change("if(activeLevel!==9||uiPaused||missionDone)return;\n if(e.code==='KeyM'", "if(activeLevel!==9||uiPaused||missionDone||f9.fall)return;\n if(e.code==='KeyM'")
out = root/'MP_SHOOT_V14_6B_313_UNSAFE_PASSAGE.html'
out.write_bytes(doc.encode())
print(out.name,out.stat().st_size,sha256(out.read_bytes()).hexdigest())
folder = 'MP_SHOOT_V313_UNSAFE_PASSAGE'
package = root/'dist'/(folder+'.zip')
with ZipFile(package,'w') as bundle:
    for name, data in [('PLAY_MP_SHOOT.html',out.read_bytes()),
                       ('START_HERE.txt',(here/'START_HERE.txt').read_bytes())]:
        entry = ZipInfo(folder+'/'+name,(2026,1,1,0,0,0))
        entry.external_attr = 0o100644 << 16
        bundle.writestr(entry,data,compress_type=ZIP_DEFLATED,compresslevel=6)
print(package.name,package.stat().st_size,sha256(package.read_bytes()).hexdigest())
