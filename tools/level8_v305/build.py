from pathlib import Path
import re
p=Path(__file__).resolve().parent;root=p.parents[1]
s=(root/'MP_SHOOT_V14_6B_304_STRUCTURAL_ENCLOSURES.html').read_text()
def replace(a,b,count=1):
 global s
 assert s.count(a)==count,(s.count(a),a[:140]);s=s.replace(a,b)
replace('["Extraction",212,52,228,68,12]','["Personnel transfer",212,52,228,68,12]',2)
replace("['Extraction',[220,60]]","['Personnel transfer',[220,60]]")
replace('["EXTRACTION",220,60]','["REASSIGNMENT",220,60]')
replace("  if(Math.max(...ys)-Math.min(...ys)<.001){", "  if(f8TransferCut305(t,ys,tex))continue;\n  if(Math.max(...ys)-Math.min(...ys)<.001){")
replace("f8Control294('exit',225,61,'SERVICE LIFT / DESCEND TO COMMAND');",'f8TransferControl305();')
replace("'COMMAND DESCENT / CO DOMAIN'","'DISCIPLINARY TRANSFER / ONE WAY'")
a="for(const z of [57,63])f8Wall294('h',z,220,228,0,5.4);f8.exitDoors=[];for(const side of [-1,1]){const o=f8Box294(220,1.8,60+side*4.1,.2,3.6,2.8,m.steel,[.39,.49,.47,1]);o.f5Moving=true;f8.exitDoors.push({o,side});}"
replace(a,'f8TransferBuild305();')
start=s.index("if(p.id==='f8_exit'){",s.index('function f8Use294('));end=s.index("if(p.id==='f8_finalOrders')",start)
s=s[:start]+"if(p.id==='f8_exit')return f8TransferUse305(p);"+s[end:]
replace('The service lift is released.','The main elevator remains locked. Use the disciplinary transfer chute.')
replace("if(activeLevel!==8||hp<=0||f6.lift.mode!=='idle'||f8Lava296(player.x,player.z)||f8.sgt?.alive)return;checkpoint8294=", "if(activeLevel!==8||hp<=0||f8.departing||f6.lift.mode!=='idle'||f8Lava296(player.x,player.z)||f8.sgt?.alive)return;checkpoint8294=")
replace("'preBoss296','macro297'].map", "'preBoss296','macro297','reassignment305'].map")
start=s.index(' if(f8.departing){f8.exitTime+=dt;');end=s.index('\n',start)
s=s[:start]+' if(f8.departing)return f8TransferDescent305(dt);'+s[end:]
replace('function f8Finish294(){if(missionDone||!f8.bossDead)return;', 'function f8Finish294(){if(missionDone||!f8.bossDead||!f8.transfer305?.arrived)return;')
replace("'CONTAINMENT BREACHED / SERGEANT MAJOR DEFEATED / COMMAND DESCENT'", "'SERGEANT MAJOR DEFEATED / MOVEMENT RESTRICTION BYPASSED'")
replace('The Sergeant Major can no longer control local movement. Brock descends toward the Commanding Officer’s domain. Ottawa has recorded the result. Recognition remains under review.', 'The Sergeant Major is defeated. His movement restriction remains in force. Brock has requisitioned the disciplinary transfer chute and is descending toward the Commanding Officer’s domain. This development opportunity has been recorded as voluntary.')
replace("f8Line296('SYSTEM','Command authority not detected. Disciplinary control offline.',4);f8Queue296('OTTAWA','Sergeant Major authority is offline. The command descent is clear. Proceed to the Commanding Officer.',5);f8Queue296('BROCK','I will brief him on the standard I have established.',4);", "f8Line296('MOVEMENT CONTROL','Movement restriction remains in force. Appeals must be submitted to the Sergeant Major in person.',7);f8Queue296('OTTAWA','The main elevator route is sealed. The disciplinary transfer machinery offers another way down.',6);f8Queue296('BROCK','I will take the development opportunity.',3);")
i=s.rindex('})();');addon='\n// V305 — Downward Reassignment: the lockdown has a lasting consequence.\n'
for name in ['station.js','ending.js']:addon+=(p/name).read_text()+'\n'
s=s[:i]+addon+s[i:]
s=s.replace('V14.6B.304','V14.6B.305').replace('V14.6B.305 Structural Enclosures','V14.6B.305 Downward Reassignment')
out=root/'MP_SHOOT_V14_6B_305_DOWNWARD_REASSIGNMENT.html';out.write_text('\n'.join(l.rstrip() for l in s.split('\n')))
print(out.name,out.stat().st_size,'bytes')
