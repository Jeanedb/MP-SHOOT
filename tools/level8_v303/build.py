from pathlib import Path
import re
p=Path(__file__).resolve().parent
root=p.parents[1]
s=(root/'MP_SHOOT_V14_6B_302_ADMINISTRATION_AND_JOINS.html').read_text()
def replace(old,new):
 global s
 assert s.count(old)==1,(s.count(old),old[:140])
 s=s.replace(old,new)
def helper(name,new):
 global s
 pattern=r'^ const '+name+r'=.*$'
 i=s.index('function f8Dress297(){');j=s.index('\n}',i)+2
 chunk,n=re.subn(pattern,' const '+new,s[i:j],flags=re.M)
 assert n==1,(name,n)
 s=s[:i]+chunk+s[j:]
# Change only Level8's local furniture constructors, not shared furniture or earlier floors.
helper('desk',"desk=(x,z,w=5)=>f8QueueFurniture303('desk',x,z,w);")
helper('shelves',"shelves=(x,z,w=7)=>f8QueueFurniture303('shelf',x,z,w);")
helper('locker',"locker=(x,z)=>{}; // V303: relocate the old doorway-crossing row as proper lockers.")
replace("f8.shellDone302=false;f8NormalizeRooms302();", "f8.shellDone302=false;f8.legacyFurniture303=[];f8NormalizeRooms302();")
replace("for(const o of objects.slice(first))o.y+=base;p.y+=base;", "for(const o of objects.slice(first)){o.y+=base;o.terminalOwner303=id;}p.y+=base;")
replace("const blast=F8_BLAST298.has(id),top=f8PartitionRoof298(axis,p,lo,hi);roof=", "const blast=F8_BLAST298.has(id),top=f8PartitionRoof298(axis,p,lo,hi);if(id==='intake'){w=10.4;h=14;}if(id==='holding'||id==='registry'){mid=-43.2;w=5;}roof=")
replace("'NORTH DETAIL / RESERVED',true,false,0,3.5,18", "'NORTH DETAIL / RESERVED',true,false,1.8,3.5,18")
replace("const k=r[7];if(k==='courtLava298')", "const k=r[7];if(k==='reinforcementDeck303')return 1.8;if(k==='courtLava298')")
replace("}B(-56,.9,-75,2.5,.2,5,paper,[.7,.75,.68,1],true);", "} // V303: the paper-textured wash counter is replaced by fitted basins.")
replace("'CASUALTY|REPORT INJURIES BEFORE OCCURRENCE','v',11,1.2", "'CASUALTY|TAKE AN ASPIRIN|RETURN TO DUTY','v',11,2.0")
replace("room[4]-room[2],g.wall,[.55,.5,.4,1],false);", "room[4]-room[2],g.wall,[.55,.5,.4,1],true);")
replace("f8Dress301();f8RepairWalls302();f8Bureaucracy302();", "f8Dress301();f8CellBacking303();f8RepairWalls302();f8PlaceFurniture303();f8Entrance303();f8Honours303();f8Casualty303();f8Washroom303();f8BootInspection303();f8Bureaucracy302();f8Finish303();")
replace("f8Plaque301(X297(-76)+.18,.85,Z297(30),2.30,1.30,['BOOT INSPECTION','ALIGN HEELS / AWAIT FAULT','DUST IS A PERSONAL CHOICE'],'v','white');", "// V303: boot-inspection plaque moves to its actual station.")
i=s.rindex('})();')
addon='\n// V303 — Authority and Repair: physical construction, usable furnishings and institutional excess.\n'
for name in ['repair.js','furniture.js','ceremony.js']:
 addon+=(p/name).read_text()+'\n'
s=s[:i]+addon+s[i:]
s=s.replace('V14.6B.302','V14.6B.303').replace('V14.6B.303 Administration and Joins','V14.6B.303 Authority and Repair')
out=root/'MP_SHOOT_V14_6B_303_AUTHORITY_AND_REPAIR.html'
out.write_text('\n'.join(line.rstrip() for line in s.split('\n')))
print(out.name,out.stat().st_size,'bytes')
