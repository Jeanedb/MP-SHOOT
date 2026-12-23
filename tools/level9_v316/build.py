"""Build a standalone V316 from the released V315 HTML and the Floor 9 deltas."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

here = Path(__file__).resolve().parent
root = here.parents[1]
base = (root / 'MP_SHOOT_V14_6B_315_IN_PERPETUITY.html').read_bytes()
assert sha256(base).hexdigest() == 'cb93eb03a63a8038649647dbefc4560ce7147a538459dc19b05dee6d1e950a83'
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

for key in ['V14.6B.315','DEV V315','Dev V315','Dev_V315','V315   /   09']:
    doc = doc.replace(key, key.replace('315','316'))

# The north and south routes close back on existing rooms. Append their cells
# to keep the per-room seeds of the earlier rock formations unchanged.
change(' function link(a,b,mid,w,label,lock=false){', """ cell('appeals','Grievances • Waiting Room',-29,19,-13,35,2,10);
 cell('disposal','Final Disposition',-43,19,-29,35,2,12);
 cell('queue','The Queue',-20,8,-16,19,0,0,'air',2,'z');
 cell('denied','Denial Bridge',-13,20,-3,24,2,0,'air',-2);
 cell('omens','Office of Omens',45,-74,65,-60,5,16);
 cell('radio','Listening Station',80,-74,98,-60,5,13);
 cell('forecast','Forecast Approach',58,-60,62,-48,5,0,'air',-2,'z');
 cell('wire','The Dead Line',65,-69,80,-65,5,0,'air');
 cell('signal','Signal Return',82,-60,86,-36,5,0,'air',-2,'z');
 function link(a,b,mid,w,label,lock=false){""")
change(" return {cells,index,links};", """ link('view','queue');link('queue','appeals',-18,4,'GRIEVANCES');
 link('appeals','disposal',28,4,'FINAL DISPOSITION');
 link('appeals','denied',22,4,'STYX OVERLOOK');link('denied','lookout');
 link('risk','forecast',60,4,'FORECAST');link('forecast','omens',60,4,'OMENS');
 link('omens','wire',-67,4,'DEAD LINE');link('wire','radio',-67,4,'SIGNALS');
 link('radio','signal',84,4,'BRIEFING');link('signal','brief',84,4,'LISTENING');
 return {cells,index,links};""")
change("walk:1.05,ascent:1.1", "walk:1.05,ascent:1.1,queue:.64,denied:.56,forecast:.78,wire:1.16,signal:1.53")
change("const h=r.id!=='branch',L=", "const h=r.along==='x'&&r.id!=='branch',L=")
change("const g=forge312(end?'east':'west',290+L*31)", "const g=forge312(end?'east':r.z< -35?'north':'west',290+L*31)")
change('minZ:-49,maxX:221','minZ:-76,maxX:221')
change('bounds=[-101,-65,336,140]', 'bounds=[-101,-80,336,155]')
change('const key=(x,z)=>(x+68)*150+z+70;', 'const key=(x,z)=>(x+110)*192+z+80;')
change('const s=full?4.08:5.25','const s=full?3.89:5.25')
change('z-(full?4:player.z)', 'z-(full?-5:player.z)')
change("[55,-53,'INTELLIGENCE']", "[54,-32,'INTELLIGENCE'],[55,-78,'OMENS'],[89,-78,'SIGNALS'],[-31,40,'GRIEVANCES']")
change('if(section===\'gorge\')return player.x< -27;', "if(section==='gorge')return player.x< -27&&player.z<15;")
change("const z=side*(86+far.rnd()*37)", "const z=side*((side<0?118:86)+far.rnd()*37)")
change('g.bank(-21,24,-32,24,9,2,-4);', 'g.bank(-37,51,-32,24,7,2,-2);')
change('chain312(g,[-21,13,22]', 'chain312(g,[-37,21,51]')
change('[-23,21,10,6],[-22,11,23,10]', '[-26,21,10,5],[-33,14,12,4]')
change('cooler9(-1,0,24);','cooler9(2.9,0,24.8);')
change("sign9(x,h.id==='intel'?8.5", "sign9(h.id==='risk'?53:h.id==='brief'?80.24:x,h.id==='intel'?8.5")
change("h.z+1.29,w,1,name,false", "h.z+1.29,h.id==='brief'?3.15:w,1,name,false")
change("if(!other&&r.id==='exec'&&v&&p===X){", """if(!other&&!v&&p===z&&['omens','radio'].includes(r.id)){
    edge(y0-.55,y0+1.12,wall,C9.white);edge(y0+4.1,high,wall,C9.white);
    edge(y0+1.12,y0+4.1,art9().plain,[.5,.84,1,.01],true,.09);
    for(let k=lo+.2;k<=hi;k+=3.4)box9(k,y0+2.59,z,.18,3.04,.33,C9.brass);
    continue;
   }
   if(!other&&r.id==='exec'&&v&&p===X){""")
change("return {rnd,tri,quad,sweep,bank,crag,fall,flush,", "return {faces,rnd,tri,quad,sweep,bank,crag,fall,flush,")
change('function landscape9(){',part('islands.js')+'function landscape9(){\n islands316();')
# Shorten only the stalactites over the signs and the crown.
change('function ceiling314(g,x,z,X,Z,y,depth){', 'function ceiling314(g,x,z,X,Z,y,depth,room){')
change('ceiling314(f9.rock,x,z,X,Z,roof,Math.min(6,(roof-y-2.8)*.39));',
       'ceiling314(f9.rock,x,z,X,Z,roof,Math.min(6,(roof-y-2.8)*.39),r.id);')
change('h=depth*(.56+1.54*g.rnd());', '''length=depth*(.56+1.54*g.rnd());
  const h=Math.min(length,
   room==='appeals'&&b>29?2.78:
   room==='radio'&&a>91?2.04:
   room==='exec'&&a>87&&(b< -10||a>94)?1.78:Infinity);''')
# Recess the cave wall around each gate so stalactites and rock relief
# cannot obscure its lintel or the destination sign on either face.
change(' const rnd=g.rnd, length=hi-lo, h=top-base;', ''' const rnd=g.rnd, length=hi-lo, h=top-base;
 const framed=header&&plan311.links.some(l=>gated316(l)&&l.vertical===v&&l.p===p&&lo>=l.lo&&hi<=l.hi);''')
change('const relief=.23+high*.94;', 'const relief=framed&&y<base+1.55?.16:.23+high*.94;')
change('if(v&&p===102&&lo>=-7&&hi<=-3)return;', 'if(framed||(v&&p===102&&lo>=-7&&hi<=-3))return;')
change('lamp9(90,-4,12,7,5);', 'for(const z of [-7.8,-.2])lamp9(90,z,12,7.62,4.4);')
change("function portal9(l){",part('foundry.js')+part('gates.js')+part('chute.js')+part('chair.js')+part('offices.js')+"function portal9(l){")
change('function portal9(l){\n if(!l.label)return;', '''function portal9(l){
 if(!l.label)return;
 if(gated316(l))return gate316(l);''')
change('function structure9(){\n f9.highRock', 'function structure9(){\n f9.gates=[];\n f9.highRock')
change('structure9();landmarks9();relics312();','structure9();landmarks9();relics312();chute316();chair316();offices316();')
change('// Dedicated Floor 9 materials.',part('gate.glsl')+'// Dedicated Floor 9 materials.')
change(' dt=Math.min(.05,dt);f9.clock+=dt;', ' dt=Math.min(.05,dt);f9.clock+=dt;gates316(dt);')
change("const x=x0+5+j*9.3,b=", "const x=x0+(!east&&j===0?9.5:5)+j*9.3,b=")
change('arrival:.63,fall:null','arrival:1,fall:null')
change('x:-94,z:0,y:5.12,yaw:Math.PI/2,pitch:0', 'x:-94,z:0,y:13.62,yaw:Math.PI/2,pitch:-1.22')
change("player.y=1.62+3.5*(1-(1-f9.arrival/.63)**2);", """player.y=1.62+12*(1-(1-f9.arrival)**2);
  const aim=t=>{const u=Math.min(1,t/.38);return u*u*(3-2*u);};
  player.pitch=Math.min(PITCH_LIMIT184,player.pitch+1.22*(aim(f9.arrival+dt)-aim(f9.arrival)));""")
change('function route9(){','''// A closed automatic gate must remain a valid destination on the plan.
function routeBlocked316(x,z,r){
 return nearbyCollision(x,z,r).some(o=>!o.gate316&&colliderContains(o,x,z,r));
}
function route9(){''')
change('!routeFloor313(X,Z)||blocked(X,Z,.33)', '!routeFloor313(X,Z)||routeBlocked316(X,Z,.33)')
change('>.51||blocked((x+X)/2,(z+Z)/2,.34)', '>.51||routeBlocked316((x+X)/2,(z+Z)/2,.34)')

change("ctx.strokeStyle='#88ded1';ctx.lineWidth=2.8;", "ctx.strokeStyle=gated316(a)?'#ef8550':'#88ded1';ctx.lineWidth=2.8;")
change('TEAL  /  PASSAGE      ∞', 'ORANGE  /  AUTO GATE      ∞')

out = root/'MP_SHOOT_V14_6B_316_THE_CHAIR.html'
out.write_bytes(doc.encode())
print(out.name,out.stat().st_size,sha256(out.read_bytes()).hexdigest())
folder = 'MP_SHOOT_V316_THE_CHAIR'
package = root/'dist'/(folder+'.zip')
with ZipFile(package,'w') as bundle:
    for name, data in [('PLAY_MP_SHOOT.html',out.read_bytes()),
                       ('START_HERE.txt',(here/'START_HERE.txt').read_bytes())]:
        entry = ZipInfo(folder+'/'+name,(2026,1,1,0,0,0))
        entry.external_attr = 0o100644 << 16
        bundle.writestr(entry,data,compress_type=ZIP_DEFLATED,compresslevel=6)
print(package.name,package.stat().st_size,sha256(package.read_bytes()).hexdigest())
