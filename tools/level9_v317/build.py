"""V317 Proof of Life. Build on the last released standalone Floor 9."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import sys

here = Path(__file__).resolve().parent
root = here.parents[1]
base = (root / 'MP_SHOOT_V14_6B_316_THE_CHAIR.html').read_bytes()
assert sha256(base).hexdigest() == 'f498733a27a682a8622fad631c0f9562b66d15a8e0ab6e77b3a2e13645af5634'
prefix, floor = base.decode().split('let f9=null')
floor = 'let f9=null'+floor

def change(old, new):
    global floor
    assert floor.count(old) == 1, old
    floor = floor.replace(old,new)

def replace_section(a,b,src):
    start=floor.index(a)
    change(floor[start:floor.index(b,start)],src+'\n')

def part(name):
    return (here/name).read_text()+'\n'

change("sign9(-15.88,3.824,24.74,1.54,.386,'TAKE A NUMBER',false);", "box9(-15.88,3.88,24.79,.12,.63,.08,brass);")
change("'Turn back. Collect your posting order at Central Registry.'", "clearance317()?'Turn back. Collect your posting order at Central Registry.':'Turn back. File both proofs of life first.'")
change('chute316();chair316();offices316();','chute316();chair316();offices316();desks317();')
change("link('court','ascent');", "link('court','ascent',-5,8,'THRESHOLD');")
change("!!l.label&&(gatesOn316", "!!l.label&&(l.a==='court'||gatesOn316")
change("h=l.label==='STRATEGIC COMMAND'?6:3.45", "h=l.a==='court'||l.label==='STRATEGIC COMMAND'?6:3.45")
change("if(close)a.hold=1.35;", """if(a.muster)a.hold=f9.duty?.stage==='clear'?1:0;
  else if(close)a.hold=1.35;""")
change('w-.08,.54,destination316(l,s),v,', "w-.08,.54,l.a==='court'?'COMMAND   /   THE THRESHOLD':destination316(l,s),v,")
change('v,leaf,body,amount:0', "v,leaf,body,muster:l.a==='court',amount:0")
change("f9.last='transfer';f9.seen.add('transfer');checkpoint9", "deploy317();f9.last='transfer';f9.seen.add('transfer');checkpoint9")
replace_section("function objective9(){","function finish9(){",part('detail.js')+part('orders.js'))
change("onArrival9(r);", "if(!missionDone){onArrival9(r);parade317();}")
change("f9.last=room9(cp.x,cp.z).id;", "restore317(cp);f9.last=room9(cp.x,cp.z).id;")
replace_section(" const goal=f9.order?[214", " const key=(x,z)=>(x+110)", """ const goal=target317(),[ox,gz]=goal,token=ox+','+gz;""")
change(" ctx.save();ctx.translate(X(player.x)", " markers317(ctx,X,Z,full);\n ctx.save();ctx.translate(X(player.x)")
change("GOLD  /  CURRENT ROUTE      ORANGE  /  AUTO GATE      ∞  /  ORDER REQUIRED","GOLD  /  ROUTE    VIOLET  /  OPTIONAL    RED  /  THREAT    +  /  FIRST AID    ∞  /  ORDER REQUIRED")
change("keysEl.textContent=f9.order?'ORDER ISSUED':'ORDER PENDING';", """keysEl.textContent=f9.duty?.stage==='clear'?'CLEARED':f9.order?'ORDER ISSUED':'PROOF '+(Number(f9.duty.appeal)+Number(f9.duty.signal))+'/2';
 threatsEl.textContent=enemies.filter(e=>e.alive).length;""")
change('09 ARCHITECTURE PREVIEW','09 COMBAT PREVIEW')
change("el.querySelector('.debriefMission').textContent='END OF ARCHITECTURE PREVIEW';","el.querySelector('.debriefMission').textContent='LAST PARADE   /   CLEARED';")
replace_section(" document.getElementById('summary').innerHTML=", " for(const b of el.querySelectorAll('.completeActions", """ document.getElementById('summary').innerHTML='<div class="debriefStatus"><b>PROOF OF LIFE ACCEPTED</b><p>'+kills+' threats eliminated &nbsp; / &nbsp; '+score+' points &nbsp; / &nbsp; '+(f9.duty.burn?'Reserve roster incinerated':'Relief detail dismissed')+'</p><p>Command regrets the error and has scheduled a second opinion.</p></div><div class="debriefQuip">Floor 10 is in development. Your campaign save is unchanged.</div>';""")
change('EXPLORE AGAIN','REPLAY FLOOR 9')
change('continue into the walkthrough. Stage 1 never records a Floor 9 victory.', 'continue into the combat preview. No Floor 10 save is written.')
change('failureRestartBtnEl.onclick=()=>{',"""const failureBefore317=showFailure;
showFailure=()=>{
 failureBefore317();
 if(activeLevel===9&&!f9.fall){
  failureScreen.querySelector('h2').textContent='DEATH CONFIRMED';
  failureScreen.querySelector('p').textContent='Your appeal has been returned for lack of supporting evidence.';
 }
};
failureRestartBtnEl.onclick=()=>{""")

# Use the engine's multi-elevation tracer, including the lower archive stacks.
ray='if(activeLevel!==5&&activeLevel!==6)return rayBefore207(yawOffset,pitchOffset);'
assert prefix.count(ray)==1
prefix=prefix.replace(ray,ray.replace('!==6)','!==6&&activeLevel!==9)'))
doc=prefix+floor
for key in ['V14.6B.316','DEV V316','Dev V316','Dev_V316','V316   /   09']:
    doc=doc.replace(key,key.replace('316','317'))
for old,new in [
 ('Architecture preview · Explore the HQ in Hell. No enemies or collectibles yet.', 'Combat preview · Dispute your death, collect your posting order and break through Last Parade.'),
 ('Floor 9 is a walkthrough. Use E at terminals and M for the plan.', 'Floor 9 combat preview. Use E at objectives and M for the route. Checkpoints last for this session.'),
 ('The architecture preview leaves','The combat preview leaves'),
 ('Choose a Floor to explore the Floor 9 preview.', 'Choose a Floor to play Floor 9 · Proof of Life.')]:
    assert old in doc
    doc=doc.replace(old,new)

out=root/'MP_SHOOT_V14_6B_317_PROOF_OF_LIFE.html'
out.write_bytes(doc.encode())
print(out.name,out.stat().st_size,sha256(out.read_bytes()).hexdigest())
if '--quick' in sys.argv:
    sys.exit(0)
folder='MP_SHOOT_V317_PROOF_OF_LIFE'
package=root/'dist'/(folder+'.zip')
with ZipFile(package,'w') as bundle:
    for name,data in [('PLAY_MP_SHOOT.html',out.read_bytes()),('START_HERE.txt',(here/'START_HERE.txt').read_bytes())]:
        entry=ZipInfo(folder+'/'+name,(2026,1,1,0,0,0))
        entry.external_attr=0o100644 << 16
        bundle.writestr(entry,data,compress_type=ZIP_DEFLATED,compresslevel=6)
print(package.name,package.stat().st_size,sha256(package.read_bytes()).hexdigest())
