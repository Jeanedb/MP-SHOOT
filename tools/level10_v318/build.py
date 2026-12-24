"""Assemble the V318 offline campaign from released V317 and Floor 10 sources."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import sys

here = Path(__file__).resolve().parent
root = here.parents[1]
name = "MP_SHOOT_V14_6B_318_THE_CHAIN_OF_COMMAND"
base = (root / "MP_SHOOT_V14_6B_317_PROOF_OF_LIFE.html").read_bytes()
assert sha256(base).hexdigest() == "eecfd3fe2275d9d3f99492b80f7ed5ea1da6daa6ebe6968ed27461d719daff89"
page, late = base.decode().split('let f9=null, building9=false;')

def change(a,b):
    global late
    assert late.count(a)==1,a
    late=late.replace(a,b)

def early(a,b):
    global page
    assert page.count(a)==1,a
    page=page.replace(a,b)

def section(a,b,s):
    pos=late.index(a)
    change(late[pos:late.index(b,pos)],s+'\n')

# Keep the existing alpha slot, equipment choices and the 80 authored IDs.
early('value.resumeFloor<=8','value.resumeFloor<=10')
early('Math.min(8,campaign.resumeFloor','Math.min(10,campaign.resumeFloor')
early(' / 8 FLOORS COMPLETED',' / 10 FLOORS COMPLETED')
early('8 FLOORS + 09 PREVIEW','10 FLOORS')
early('8 FLOORS + 1 PREVIEW','10 FLOORS')
early("Combat preview · Dispute your death, collect your posting order and break through Last Parade.']", """Dispute your death and break through Last Parade.'],
 ['The Chain of Command','Break three chains and face the Detachment Commander.']""")
early("Choose a Floor to play Floor 9 · Proof of Life.", "Play the campaign or practise any of the ten floors.")
early('floor>9)return;','floor>10)return;')
early("startLevel8,startLevel9][floor]", "startLevel8,startLevel9,startLevel10][floor]")
early("""class="floorNumber308">0'+(i+1)""","""class="floorNumber308">'+String(i+1).padStart(2,'0')""")
early("Floor 9 combat preview. Use E at objectives and M for the route. Checkpoints last for this session.", "Floors 9 and 10 save at floor entrances. Checkpoints within these floors last for this run.")
early("The combat preview leaves your completed Floor 8 save intact.", "Your kit carries forward.")
early("Each floor has optional IDs and secrets.", "The first eight floors have optional IDs and secrets.")
early("Jump Floor 8 shockwaves","Jump boss sweeps on Floors 8 and 10")
early('</head>', '''<style>
#missionSelectScreen .alphaFloor308[data-alpha-floor="10"]{background:linear-gradient(105deg,#53181b,#231515);border:1px solid #c08446}
@media(min-width:761px){
 #missionSelectScreen .alphaFloor308[data-alpha-floor="10"]{grid-column:1/-1;min-height:62px}
 #missionSelectScreen .alphaFloor308{min-height:78px;padding:9px}
 #missionSelectScreen .alphaPanel308{padding:16px 24px;max-height:96vh}
 #missionSelectScreen .alphaFloorGrid308{margin:10px 0;gap:7px}
 #missionSelectScreen .alphaPanel308 p{margin:6px 0}
 #missionSelectScreen .alphaLoadout310{margin:9px 0!important}
}
@media(min-width:761px) and (max-height:680px){
 #missionSelectScreen .alphaPanel308{padding:10px 18px}
 #missionSelectScreen .alphaPanel308 h1{font-size:22px}
 #missionSelectScreen .alphaPanel308 p{max-width:none;margin:3px 0;font-size:12px}
 #missionSelectScreen .alphaLoadout310{padding:6px 10px;margin:6px 0!important}
 #missionSelectScreen .alphaFloor308{padding:7px;min-height:64px}
 #missionSelectScreen .alphaFloor308 small{margin-top:3px}
 #missionSelectScreen .alphaFooter308{padding-top:5px}
 #missionSelectScreen .alphaFooter308 .retroButton{padding:7px 20px;min-height:34px}
}
#co318{position:absolute;pointer-events:none;left:50%;transform:translateX(-50%);top:9%;width:min(520px,48vw);text-align:center;color:#ffe9ae;background:#120e12e6;border:1px solid #ad7342;font:bold clamp(10px,1.45vh,15px) monospace;padding:5px 9px;z-index:18;letter-spacing:.08em}
#co318 div{position:relative;margin:4px 0;height:8px;background:#301920}
#co318 div:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent 34.7%,#16131b 35% 35.6%,transparent 36% 69.7%,#16131b 70% 70.6%,transparent 71%)}
#co318 i{display:block;height:100%;background:linear-gradient(90deg,#b32232,#ff9c46)}
#co318 span{color:#ffca68}
</style></head>''')
early('if(activeLevel!==5&&activeLevel!==6&&activeLevel!==9)return rayBefore207', 'if(activeLevel!==5&&activeLevel!==6&&activeLevel!==9&&activeLevel!==10)return rayBefore207')
early("const h={charger:1.9,tank:2.42,shield:2.22,grenadier:2.14,commander:2.18}[e.kind]||2.15,hit=", "const h=e.co318?body318().h:({charger:1.9,tank:2.42,shield:2.22,grenadier:2.14,commander:2.18}[e.kind]||2.15),w=e.co318?body318().w:.95,hit=")
early("groundHeight(e.x,e.z)+h/2,z:e.z,sx:.95,sy:h,sz:.95","groundHeight(e.x,e.z)+h/2+(e.co318?lift318(f9.co):0),z:e.z,sx:w,sy:h,sz:w")

early("    e.hp-=dmg;\n    e.pain=Math.max(e.pain,.22);","    if(e.co318){hit318(dmg);continue;}\n    e.hp-=dmg;\n    e.pain=Math.max(e.pain,.22);")
early("activeLevel===9?420:","(activeLevel===9||activeLevel===10)?420:")
# Share the multi-height traversal, local steering, ray tracing, map and retry code.
late=late.replace('activeLevel===9','(activeLevel===9||activeLevel===10)').replace('activeLevel!==9','activeLevel!==9&&activeLevel!==10')
change("const plan311=plan9();","const ninth318=plan9();let plan311=ninth318;")
change("if(x< -52&&x>=-98","if(plan311===ninth318&&x< -52&&x>=-98")
change(" hallView315(vp);", " if(activeLevel===9)hallView315(vp);")
change("if(a.muster)a.hold=", """if(a.lock318)a.hold=f9.duty.mask===7?1:0;
  else if(a.office318&&f9.duty.stage!=='ready')a.hold=0;
  else if(a.muster)a.hold=""")
change("f9.enclosed=player.x< -46||r?.id==='guard';","f9.enclosed=activeLevel===9&&(player.x< -46||r?.id==='guard');")
change("function startLevel9(entry=null,developer=true){","""function startLevel9(entry=null,developer=true,finale=false){
 plan311=finale?plan318():ninth318;""")
change("f6Build256=build9;", "f6Build256=finale?build318:build9;")
change("activeLevel=9;v14TestState.phase='floor9';","activeLevel=finale?10:9;v14TestState.phase='floor'+activeLevel;")
change(" deploy317();f9.last='transfer';f9.seen.add('transfer');checkpoint9(-94,0,Math.PI/2);", """ if(finale)deploy318();
 else {deploy317();f9.last='transfer';f9.seen.add('transfer');checkpoint9(-94,0,Math.PI/2);}
 if(!developer&&!alphaPractice308){campaign.resumeFloor=campaign.levels.floor9?.completed?10:activeLevel;writeCampaign();}""")
change("const territory=['post'", "const territory=plan311!==ninth318?[cell]:['post'")
change("if(!e.alive)return;\n const {group}=e.post317", """if(!e.alive||e.co318)return;
 const {group}=e.post317""")
change("const local=group==='parade'?", "const local=activeLevel===10?local318(e,d):group==='parade'?")
change("noticed:f9.hall.noticed","noticed:f9.hall?.noticed")
change("f9.hall.noticed=cp.noticed;","if(f9.hall)f9.hall.noticed=cp.noticed;")
change("function prompt9(){","function prompt9(){\n if(activeLevel===10)return prompt318();")
change(" const id=near317();\n if(!id||", " if(activeLevel===10)return use318();\n const id=near317();\n if(!id||")
change("function objective9(){","function objective9(){\n if(activeLevel===10)return objective318();")
change("function target317(){","function target317(){\n if(activeLevel===10)return target318();")
change("function markers317(ctx,X,Z,full){","function markers317(ctx,X,Z,full){\n if(activeLevel===10)return marks318(ctx,X,Z,full);")
change(" if(!f9.order&&x>landing315)return false;", " if(activeLevel===10){if(f9.duty.mask!==7&&x>76)return false;}else if(!f9.order&&x>landing315)return false;")
change("function finish9(){","function finish9(){\n save318(9);")
change("Floor 10 is in development. Your campaign save is unchanged.", "The Detachment Commander will see you now.")
change(" action9('again9'", " const carry=b1Inventory();action9('again9'")
change(" action9('ops9','MAIN MENU',()=>location.reload());", """ action9('ops9','MAIN MENU',()=>location.reload());
 action9('to10','CONTINUE TO FLOOR 10',()=>startLevel10(carry,f9.developer)).classList.add('primary');""")
change("CONTINUE TO FLOOR 9  ·  PREVIEW","CONTINUE TO FLOOR 9")
section(" if(!alphaPractice308&&campaign.levels.floor8?.completed", "const restartBefore9=", """ if(!alphaPractice308){
  const floor=campaign.levels.floor9?.completed?10:campaign.levels.floor8?.completed?9:0;
  if(floor){
   const b=document.getElementById('continueBtn191');
   b.hidden=false;b.textContent=campaign.levels.floor10?.completed?'REPLAY  ·  FLOOR 10':'CONTINUE  ·  FLOOR '+floor;
   b.onclick=()=>startCampaignFloor191(floor);
   document.getElementById('continueHint191').textContent=ALPHA_FLOORS308[floor-1][0];
  }
 }
};""")
change("?startLevel9(f9.entry,f9.developer):restartBefore9()", "?startLevel9(f9.entry,f9.developer,activeLevel===10):restartBefore9()")
change(" const cp=f9.checkpoint;\n startLevel9(f9.entry,f9.developer);"," const cp=f9.checkpoint;\n startLevel9(f9.entry,f9.developer,activeLevel===10);")
change(" if(cp.order)unlock9();", " if(activeLevel===9&&cp.order)unlock9();")
change(" restore317(cp);f9.last", " restore317(cp);if(activeLevel===10)restored318();f9.last")
change(" const y=player.y;updateBefore9(dt);advance315();", " const y=player.y;updateBefore9(dt);if(activeLevel===9)advance315();")
change(" failureBefore317();",""" failureBefore317();
 if(activeLevel===10){
  meter318.hidden=true;
  if(!f9.fall){
   failureScreen.querySelector('h2').textContent='RELIEVED OF DUTY';
   failureScreen.querySelector('p').textContent='Your replacement has declined the posting. Report back to your checkpoint.';
  }
  return;
 }""")
change("f9.clock+=dt;gates316(dt);","""f9.clock+=dt;gates316(dt);
 if(activeLevel===10&&f9.duty.stage==='won'){bossTick318(dt);return;}""")
change(" settle313(r,y,dt);", " if(activeLevel===10){if(!missionDone)tick318(r,dt);return;}\n settle313(r,y,dt);")
change("keysEl.textContent=f9.duty?.stage", "keysEl.textContent=activeLevel===10?count318()+' / 3 CHAINS':f9.duty?.stage")
change(" const s=full?3.89:5.25,X=x=>w/2+s*(x-(full?61:player.x)),Z=z=>h/2+s*(z-(full?-5:player.z));", """ const last=activeLevel===10,s=full?(last?4.8:3.89):5.25,X=x=>w/2+s*(x-(full?(last?43:61):player.x)),Z=z=>h/2+s*(z-(full?(last?0:-5):player.z));""")
change("if(a.lock&&!f9.order)", "if(!last&&a.lock&&!f9.order)")
change("ctx.strokeStyle=gated316(a)?", "ctx.strokeStyle=(last?a.label:gated316(a))?")
change(" const {goal,path}=route9();", """ if(!last||f9.duty.stage==='ready'){
 const {goal,path}=route9();""")
change(" markers317(ctx,X,Z,full);"," }\n markers317(ctx,X,Z,full);")
change("ctx.fillText('09   /   BEYOND JURISDICTION'", "ctx.fillText(last?'10   /   THE CHAIN OF COMMAND':'09   /   BEYOND JURISDICTION'")
change("name]of [[-79,-8","name]of last?labels318:[[-79,-8")
change("ctx.fillText('GOLD  /  ROUTE", "ctx.fillText(last?'GOLD  /  ROUTE     RED  /  HOSTILE     GREEN  /  SEVERED     VIOLET  /  TRANSFER': 'GOLD  /  ROUTE")
change("ctx.fillText('09   /   '+(room9", "ctx.fillText((last?'10   /   ':'09   /   ')+(room9")
change("refreshMenu191();", "")
source='\n\n'.join((here/f).read_text() for f in ['world.js','commander.js','campaign.js'])+'\n'
pos=late.rindex('})();')
late=late[:pos]+source+'\nrefreshMenu191();\n'+late[pos:]
page=page.replace('// Keep the alpha\'s save format. In this build a completed Floor 8 can\n// continue into the combat preview. No Floor 10 save is written.','')
doc=(page+'let f9=null, building9=false;'+late).replace('Dev V317','Dev V318').replace('DEV V317','DEV V318').replace('Dev_V317','Dev_V318').replace('V14.6B.317','V14.6B.318').replace('Dev V318 — Beyond Jurisdiction','Dev V318 — The Chain of Command')
out=root/(name+'.html')
out.write_bytes(doc.encode())
print(out.name,len(out.read_bytes()),sha256(out.read_bytes()).hexdigest())
if '--quick' in sys.argv:sys.exit(0)
folder='MP_SHOOT_V318_THE_CHAIN_OF_COMMAND'
bundle=root/'dist'/(folder+'.zip')
with ZipFile(bundle,'w') as z:
    for path,data in [('PLAY_MP_SHOOT.html',out.read_bytes()),('START_HERE.txt',(here/'START_HERE.txt').read_bytes())]:
        entry=ZipInfo(folder+'/'+path,(2026,1,1,0,0,0))
        entry.external_attr=0o100644<<16
        z.writestr(entry,data,compress_type=ZIP_DEFLATED,compresslevel=6)
print(bundle.name,bundle.stat().st_size,sha256(bundle.read_bytes()).hexdigest())
