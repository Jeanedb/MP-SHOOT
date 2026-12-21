"""Build a standalone V314 from the released V313 HTML and the Floor 9 deltas."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

here = Path(__file__).resolve().parent
root = here.parents[1]
base = (root / 'MP_SHOOT_V14_6B_313_UNSAFE_PASSAGE.html').read_bytes()
assert sha256(base).hexdigest() == 'bf5f9f8e20b063c9f8420d160d8fe86ed32349da92f0e4d246f4a7d8069fa95b'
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

for key in ['V14.6B.313', 'DEV V313', 'Dev V313', 'Dev_V313', 'V313   /   09']:
    doc = doc.replace(key, key.replace('313', '314'))

# Only new materials 12–14 use the Floor 9 lighting branch.
change('void main(){vec2 uv=vUV;if(uMaterial112', 'void main(){\n'+part('basalt.glsl')+'vec2 uv=vUV;if(uMaterial112')
change("function plan9(){", part('rock.js')+part('passage.js')+'function plan9(){')
change("Reception',-64,-5,-52,5,0,8", "Reception',-98,-3,-52,3,0,0,'air'")
change('Involuntary Personnel Reception', 'The Unclaimed')
change("Visitor Screening',-32","The Blind Turn',-32")
change("Endless Corridor • Reserved',112,-8,140,-2,3,7","The Narrows',112,-7,140,-3,3,0,'air'")
change('function room9(x,z){return plan311.cells.find', '''function room9(x,z){
 if(x< -52&&x>=-98&&(z<edge314(x,-1)||z>edge314(x,1)))return;
 return plan311.cells.find''')
change('minX:-65,minZ:-49,maxX:221','minX:-99,minZ:-49,maxX:221')
change('x:-60,z:0,y:5.12','x:-94,z:0,y:5.12')
change('checkpoint9(-60,0,','checkpoint9(-94,0,')
change('bounds=[-66,-65,300,140]','bounds=[-101,-65,336,140]')
change('full?4.56:5.25','full?4.08:5.25')
change('full?78:player.x','full?61:player.x')
change("  const b=[X(r.x),Z(r.z),s*(r.X-r.x),s*(r.Z-r.z)];", """  if(r.id==='transfer'){
   ctx.beginPath();
   for(let i=-98;i<=-52;i+=.5)ctx.lineTo(X(i),Z(edge314(i,-1)));
   for(let i=-52;i>=-98;i-=.5)ctx.lineTo(X(i),Z(edge314(i,1)));
   ctx.closePath();ctx.fill();ctx.strokeStyle='#9faba9';ctx.stroke();continue;
  }
  const b=[X(r.x),Z(r.z),s*(r.X-r.x),s*(r.Z-r.z)];""")
change("Guardrails are pending budget approval. Stay on the planks.", "Guardrails are pending budget approval. Watch your step.")
change("RECEPTION  /  REACH THE OBSERVATION GALLERY","FIND A WAY THROUGH THE CHASM")
change("EXECUTIVE ACCESS  /  FOLLOW THE CORRIDOR","EXECUTIVE ACCESS  /  CROSS THE NARROWS")
change(" if(r.id==='view')checkpoint9", """ if(r.id==='lobby')checkpoint9(-49,0,Math.PI/2);
 if(r.id==='view')checkpoint9""")
change('if(f9.enclosed||f9.inStacks)return;\n const sky=f9.sky;', '''gl.uniform1f(lavaTime235,f9.clock);
 if(f9.enclosed||f9.inStacks)return;
 const sky=f9.sky;''')
change("function visible312(section){", """function visible312(section){
 if(section==='stone')return true;
 if(section==='gorge')return player.x< -27;
 if(section==='narrows')return player.x>72&&!f9.inStacks;""")
change(' function flush(){\n  const t=atlas312();', ' function flush(material=0){\n  const t=atlas312();')
change('[[faces,t.paint,0],[flow,t.lava,11]]','[[faces,material?basalt314():t.paint,material],[flow,t.lava,11]]')
change('if(!mat&&hands.length)o.petitions313=hands;', 'if(hands.length&&data===faces)o.petitions313=hands;')
change('if(o.tick313===tick||player.x>50)return;',"""if(o.tick313===tick)return;
 const b=o.mesh.bounds;
 if(player.x<b[0]-24||player.x>b[3]+24)return;""")
section('function petitioner313(', 'function petitions313(', part('hands.js'))
# Interpolate only the skin normals. Basalt and iron retain their faceted edges.
change("   faces.push(...p,(col+(flip?1-u:u))/16,(pal+v)/8,...n);",
       "   faces.push(...p,(col+(flip?1-u:u))/16,(pal+v)/8,...(p.soft314||n));")
change("    ring.push(u.map((d,i)=>p[i]+d*c+w[i]*s));", '''    const point=u.map((d,i)=>p[i]+d*c+w[i]*s);
    if(pal===6)point.soft314=norm312(vec312(point,p));
    ring.push(point);''')
change("  q.fillStyle=i?'#efead7':ink;q.fillText(s,256,", "  q.fillStyle=i&&bg!=='#e4dab6'?'#efead7':ink;q.fillText(s,256,")
change(' hands.flush();g.flush();',' hands.flush(13);g.flush(12);')
change("[126,-14,'CORRIDOR']", "[126,-14,'THE NARROWS']")
change("[[-47,-21,'RECEPTION']", "[[-79,-8,'THE UNCLAIMED'],[-47,-21,'RECEPTION']")
change(" if(!f9.seen.has('view'))return 'FIND A WAY THROUGH THE CHASM'", " if(!f9.seen.has('view'))return f9.seen.has('lobby')?'RECEPTION  /  REACH THE OBSERVATION GALLERY':'FIND A WAY THROUGH THE CHASM'")
# Bake a contact mask in the unused alpha of the Floor 9 light map.
change("const N=256,bounds=[-101,-65,336,140]", "const N=512,bounds=[-101,-65,336,140]")
change("seen:new Set(),vaultBuild:false","seen:new Set(),shadows:[],vaultBuild:false")
change("  const k=(j*N+i)*4;px.set([...rgb.map(q=>Math.min(255,q*255)),255],k);","""  let contact=1;
  for(const [a,b,w,d] of f9.shadows){
   const u=Math.max(0,Math.abs(a-x)-w),v=Math.max(0,Math.abs(b-z)-d);
   if(u<1&&v<1)contact=Math.min(contact,.18+1.3*(u*u+v*v));
  }
  const k=(j*N+i)*4;px.set([...rgb.map(q=>Math.min(255,q*255)),255*contact],k);""")
change('if(r.span)return deck313(r);','''if(r.span)return deck313(r);
 if(r.id==='transfer')return cause314();''')
change("C9.white,true,.18,rise?art9().steps:art9().deck,1","C9.white,true,1,basalt314(),12")
change(" if(roof)box9(x+w/2,roof+.18,z+d/2,w+.01,.36,d+.01,C9.metal,false,.23,art9().steps,1);",""" if(roof){
  box9(x+w/2,roof+.18,z+d/2,w+.01,.36,d+.01,C9.white,false,1,basalt314(),12);
  ceiling314(f9.rock,x,z,X,Z,roof,Math.min(6,(roof-y-2.8)*.39));
 }""")
change('solid,.22,t,t===art9().plain?0:3','solid,1,t,t===art9().plain?0:12')
change("const wall=high>=13?art9().clad:art9().wall;",'const wall=basalt314();')
section("    for(let u=lo;u<hi;u+=3)box9(p,7.1", "   if(cap>bottom)", """    face314(f9.rock,v,p,lo,hi,2.5,3.86,-1);
    face314(f9.rock,v,p,lo,hi,10.6,12,-1,true);
    edge(3.86,10.6,art9().plain,[.56,.83,1,.01],true,.08);continue;
   }
   const sculpt=(a,b)=>{
    if(b<=a)return;
    face314(f9.rock,v,p,lo,hi,a,b,-dir,!!join);
    if(other||p===42||p===150)face314(f9.rock,v,p,lo,hi,a,b,dir,!!join);
   };
   sculpt(bottom,cap);
""")
change('edge(cap,high,wall,C9.white);f9.vaultBuild=save;', '''edge(cap,high,wall,C9.white);
    face314(f9.highRock,v,p,lo,hi,cap,high,A?-dir:dir);
    f9.vaultBuild=save;''')
section('   if(!join&&len>.51&&!r.rise', '  }\n }\n}\nfunction portal9', '')
section(' for(const side of [-1,1]){\n  block(side*w/2', ' if(lock){\n  const door=block', """ if(['transfer','lobby','turn','entry','corridor','exit'].includes(l.a))return;
 // Two small boards bolted into the rock above working passages.
 for(const side of [-1,1]){
  sign9(x+(v?side*1.33:0),y+h+.49,z+(v?0:side*1.33),w,.62,label,v);
 }
 block(0,h+.49,w-.15,.35,2.617,C9.dark);
""")
change('function structure9(){','''function structure9(){
 f9.highRock=forge312('stone',111);
''')
change('  deck9(r);edges9(r);','''  f9.rock=forge312('stone',plan311.cells.indexOf(r)+234);
  deck9(r);edges9(r);f9.rock.flush(12);
  f9.rock=null;''')
change(' f9.vaultBuild=false;\n for(const a of plan311.links)portal9(a);', ''' f9.vaultBuild=true;f9.highRock.flush(12);f9.highRock=null;
 f9.vaultBuild=false;
 for(const a of plan311.links)portal9(a);
 abyss314(false);abyss314(true);''')
change('[-42,0,35,18,0]', '[-42,0,18,14,0]')
change('[110,-5,4,6,3]', '[107,-5,4,6,3]')
change('[.52,.40,.34,1],false,.56,art9().clad,3','C9.white,false,1,basalt314(),12')
section(' // An occupied observation slit', ' g.bank(48,35', '')
section('function desk9(', 'function terminal9(', '')
section('function reception9(){', ' box9(9,3.64,8.55', part('office.js'))
section(' for(const x of [47,67])for(const z of [-10,10])', ' box9(57,3.55,0', ''' for(const x of [47,67])for(const z of [-10,10])spur314(x,z,3,1.24,15);
 for(const z of [-9,9]){desk9(57,z,3,4.1,-Math.sign(z));lamp9(57,z,17,6.42,3);}
 cooler9(60,3,9);coffee314(54,3,9,-1);
 cabinet314(57,3,-13.72,1,5);
 // Officers have brought down their planning table.
''')
section(' box9(57,10,0,8,4.25,10,dark);', ' sign9(61,5,14.78', ''' lamp9(57,0,17,8.61,5.2);
''')
change("sign9(61,5,14.78", "sign9(61,5,14.37")
change("desk9(x,z,3,w);lamp9(x,z,room9(x,z).roof,7.3,w*.75);","desk9(x,z,3,3.68,z===-17?-1:1);lamp9(x,z,room9(x,z).roof,6.62,2.7);")
change("h.z+.21,w,1,name", "h.z+1.29,w,1,name")
change('sign9(48.21,5.3,-42','sign9(48.71,5.3,-42')
change('lamp9(90,-4,12,8,13);','lamp9(90,-4,12,7,5);')
change('94,7.1,-14.75','94,7.1,-13.55')
change('48,5.2,26.75','48,5.2,26.3')
section(' for(const z of [26,38,51])for(const h of [12,22,31])', ' for(const x of [59,77,95])', '')
section(' for(const x of [107,115,122,129,136,145])', ' // Concentric segmented rings', ''' // The first thing delivered to Last Parade was drinking water.
 cooler9(146,3,-8.6,1);
 for(const z of [-17,7])for(const x of [158,178])spur314(x,z,3,1.8,10);
 for(const z of [-12,2])spur314(168,z,3,1.53,3.31);
''')
change('[.55,.51,.41]:r.zone===\'end\'?[.71,.48,.72]:[.54,.62,.66]',"[.67,.50,.39]:r.zone==='end'?[.71,.48,.72]:[.60,.42,.36]")

# Capture while the browser still recognizes the click, before generating
# rock meshes. On a denied request, the existing canvas click retries it.
change('function startLevel9(entry=null,developer=true){', """function startLevel9(entry=null,developer=true){
 if(document.pointerLockElement!==canvas)canvas.requestPointerLock()?.catch(()=>{
  if(activeLevel===9&&!uiPaused)hintEl.textContent='CLICK THE GAME TO CAPTURE THE MOUSE';
 });""")
change('syncTitleMusic();canvas.requestPointerLock();recordEntry191();updatePresentationHud();drawMap();',
       'syncTitleMusic();if(!building9)canvas.requestPointerLock();recordEntry191();updatePresentationHud();drawMap();')
doc = doc.replace(" hintEl.textContent=prompt9()||'SHIFT SPRINT", """ hintEl.textContent=document.pointerLockElement!==canvas?'CLICK THE GAME TO CAPTURE THE MOUSE':prompt9()||'SHIFT SPRINT""")
out = root/'MP_SHOOT_V14_6B_314_FIELD_OFFICE.html'
out.write_bytes(doc.encode())
print(out.name,out.stat().st_size,sha256(out.read_bytes()).hexdigest())
folder = 'MP_SHOOT_V314_FIELD_OFFICE'
package = root/'dist'/(folder+'.zip')
with ZipFile(package,'w') as bundle:
    for name, data in [('PLAY_MP_SHOOT.html',out.read_bytes()),
                       ('START_HERE.txt',(here/'START_HERE.txt').read_bytes())]:
        entry = ZipInfo(folder+'/'+name,(2026,1,1,0,0,0))
        entry.external_attr = 0o100644 << 16
        bundle.writestr(entry,data,compress_type=ZIP_DEFLATED,compresslevel=6)
print(package.name,package.stat().st_size,sha256(package.read_bytes()).hexdigest())
