from pathlib import Path
p=Path(__file__).resolve().parent;root=p.parents[1]
s=(root/'MP_SHOOT_V14_6B_303_AUTHORITY_AND_REPAIR.html').read_text()
def replace(a,b):
 global s
 assert s.count(a)==1,(s.count(a),a[:140]);s=s.replace(a,b)
replace("f8CellBacking303();f8RepairWalls302();f8PlaceFurniture303();", "f8CellBacking303();f8PlaceFurniture303();")
replace("f8Bureaucracy302();f8Finish303();", "f8Bureaucracy302();f8Structure304();f8Foundations304();f8RepairWalls302();f8Finish303();f8Finish304();")
replace("for(const z of [-8,8])banner(X297(-76.3),8.9,Z297(z),'v',3.0,8.2);", "// V304: entrance-side standards removed to clear the doorway composition.")
replace("for(const z of [-9.18,9.18])f8Banner303(-49.4,12.1,z,7.3,14.8);", "// V304: keep the entrance columns/crest; remove the near sidewall banner pair.")
i=s.rindex('})();');addon='\n// V304 — Structural Enclosures: joined partitions and exact ramp foundations.\n'
for name in ['enclosures.js','foundations.js']:addon+=(p/name).read_text()+'\n'
s=s[:i]+addon+s[i:]
s=s.replace('V14.6B.303','V14.6B.304').replace('V14.6B.304 Authority and Repair','V14.6B.304 Structural Enclosures')
out=root/'MP_SHOOT_V14_6B_304_STRUCTURAL_ENCLOSURES.html';out.write_text('\n'.join(l.rstrip() for l in s.split('\n')))
print(out.name,out.stat().st_size,'bytes')
