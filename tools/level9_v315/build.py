"""Build a standalone V315 from the released V314 HTML and the Floor 9 deltas."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

here = Path(__file__).resolve().parent
root = here.parents[1]
base = (root / 'MP_SHOOT_V14_6B_314_FIELD_OFFICE.html').read_bytes()
assert sha256(base).hexdigest() == 'fd965149c98253fee76462a77865628ffa1d5a8b9c5fb07daaabb717c9915a87'
doc = base.decode()

def change(old, new):
    global doc
    assert doc.count(old) == 1, old
    doc = doc.replace(old, new)

def section(first, end, new):
    a = doc.index(first)
    change(doc[a:doc.index(end, a)], new)

def part(name):
    return (here / name).read_text()+'\n'

for key in ['V14.6B.314', 'DEV V314', 'Dev V314', 'Dev_V314', 'V314   /   09']:
    doc = doc.replace(key, key.replace('314', '315'))

# Confine the new materials to Floor 9.
marker = '// Floor 9 natural surfaces.'
change(marker, part('depth.glsl') + marker)
# Leave the labelled lintel of Executive Access free of hanging teeth.
change(' if(header){\n  for(let k=0;k<length*1.6;k++)',
       ' if(header){\n  if(v&&p===102&&lo>=-7&&hi<=-3)return;\n  for(let k=0;k<length*1.6;k++)')
change('function portal9(l){', part('passage.js') + 'function portal9(l){')
change(' if(!l.label)return;\n const {x,z,vertical:v,lock,label}',
       ' if(!l.label)return;\n if(l.a==="exec"&&l.b==="entry")return executive315();\n const {x,z,vertical:v,label}')
section(' if(lock){\n  const door=block(0,h/2,w,h,.3,C9.metal', '\n}\nfunction structure9()', '')
change(' try{renderObj(sky,vp);}finally{gl.depthMask(true);gl.enable(gl.CULL_FACE);}',
       ' try{renderObj(sky,vp);}finally{gl.depthMask(true);gl.enable(gl.CULL_FACE);}\n hallView315(vp);')
# The logical restriction is beyond the entrance. Use it for routing and
# checkpoints. No collision, interaction or visibility proxy seals the opening.
change("link('exec','entry',-5,4,'COMMAND ACCESS',true);", "link('exec','entry',-5,4,'EXECUTIVE ACCESS');")
change("link('entry','corridor',-5,4,'CORRIDOR  09');", "link('entry','corridor',-5,4,'CORRIDOR  09',true);")
section('function unlock9(){', 'function prompt9(){', '''function unlock9(){
 f9.order=true;
 f9.hall.phase=0;
 f9.route=null;
}
''')
change(" if(!f9.order&&Math.hypot(player.x-102,player.z+5)<3)return 'LOCKED  /  VISIT CENTRAL REGISTRY';",
       """ if(!f9.order&&f9.hall.noticed&&f9.last==='entry')return 'M  /  ROUTE TO CENTRAL REGISTRY';""")
change(' const y=player.y;updateBefore9(dt);', ' const y=player.y;updateBefore9(dt);advance315();')
change(" if(r.id==='entry')checkpoint9(107,-5,Math.PI/2);", '')
change(' f9.last=r.id;\n if(f9.seen.has(r.id))return;', ''' f9.last=r.id;
 if(r.id==='entry'&&f9.order)checkpoint9(107,-5,Math.PI/2);
 if(f9.seen.has(r.id))return;''')
change("Executive Access is open. Use the north gallery return.", "Distance reinstated. Take the north gallery to Executive Access.")
change("function objective9(){", """function objective9(){
 if(!f9.order&&f9.hall?.noticed&&f9.last==='entry')return 'TURN BACK  /  COLLECT YOUR POSTING ORDER AT A7';""")
change("function routeFloor313(x,z){", """function routeFloor313(x,z){
 if(!f9.order&&x>landing315)return false;""")
change("  const b=[X(r.x),Z(r.z),s*(r.X-r.x),s*(r.Z-r.z)];", """  const b=r.id==='entry'?[X(r.x),Z(-7),s*(r.X-r.x),s*4]:[X(r.x),Z(r.z),s*(r.X-r.x),s*(r.Z-r.z)];""")
change("ctx.strokeStyle=a.lock&&!f9.order?'#ff734d':'#88ded1';", """if(a.lock&&!f9.order){
   ctx.fillStyle='#ffb476';ctx.font='bold 22px monospace';ctx.textAlign='center';
   ctx.fillText('∞',X(109),Z(-5)+7);ctx.textAlign='left';
  }
  ctx.strokeStyle='#88ded1';""")
change('RED  /  RESTRICTED','∞  /  ORDER REQUIRED')
# Carve holes around the stepped crosswalk. Exposed internal edges have
# the same pitch-following safety rails as the existing upper galleries.
for old,new in [
    ('62,25,76,34,3,-5','62,27,76,31,3,-5'),
    ('76,25,78,34,-2','76,27,78,34,-2'),
    ('78,25,92,34,-2,5','78,27,92,31,-2,5'),
    ('62,34,92,40,-2','62,34,92,39,-2'),
    ('62,40,74,53,-2','71,39,74,53,-2'),
    ("74,40,80,53,-2,5,'z'","74,39,80,53,-2,5,'z'"),
    ('80,40,92,53,-2','80,39,83,53,-2')
]:
    change(',' + old + ');', ',' + new + ');')
change('function deck9(r){', '''function deck9(r){
 // Three flush floor slabs, including a walkable inspection pane over the well.
 if(r.id==='aisle'){
  deck9({...r,id:'aisleWest',X:74});
  deck9({...r,id:'inspection',x:74,X:80});
  deck9({...r,id:'aisleEast',x:80});
  return;
 }''')
change('pitch9(o,along,rise,true);', '''if(r.id==='inspection')o.fp112Material=17;
 pitch9(o,along,rise,zone!=='vault');''')
change('[[.12,.24,C9.dark],[.56,.075,C9.metal],[1.04,.09,C9.gold]]',
       '[[.06,.12,C9.dark],[.53,.039,C9.metal],[.96,.052,C9.gold]]')
change("base=zone==='vault'?-3:Math.min(y,y+rise)-1.2;", "base=zone==='vault'?mid-.38:Math.min(y,y+rise)-1.2;")
change('[[0,-1,0],-p.base],[[-p.a,1,-p.b],p.c]', 'p.underside||[[0,-1,0],-p.base],[[-p.a,1,-p.b],p.c]')
change('o.floor9={x0:x,x1:X,z0:z,z1:Z,a,b,c:y-a*x-b*z,base};', '''o.floor9={x0:x,x1:X,z0:z,z1:Z,a,b,c:y-a*x-b*z,base};
 if(zone==='vault'&&rise)o.floor9.underside=[[a,-1,b],.38-o.floor9.c];''')
change(' if(roof){\n  box9(x+w/2,roof+.18', " if(roof&&zone!=='vault'){\n  box9(x+w/2,roof+.18")
change("   if(same){\n    if(join)continue;", """   if(A&&!other&&(v?p>54&&p<100:p>15&&p<61)){
    rail9(v,p,lo,hi,y0,y1);continue;
   }
   if(same){
    if(join)continue;""")
section('function archives9(){', 'function perimeter9(){', part('archives.js'))

out = root/'MP_SHOOT_V14_6B_315_IN_PERPETUITY.html'
out.write_bytes(doc.encode())
print(out.name,out.stat().st_size,sha256(out.read_bytes()).hexdigest())
folder = 'MP_SHOOT_V315_IN_PERPETUITY'
package = root/'dist'/(folder+'.zip')
with ZipFile(package,'w') as bundle:
    for name, data in [('PLAY_MP_SHOOT.html',out.read_bytes()),
                       ('START_HERE.txt',(here/'START_HERE.txt').read_bytes())]:
        entry = ZipInfo(folder+'/'+name,(2026,1,1,0,0,0))
        entry.external_attr = 0o100644 << 16
        bundle.writestr(entry,data,compress_type=ZIP_DEFLATED,compresslevel=6)
print(package.name,package.stat().st_size,sha256(package.read_bytes()).hexdigest())
