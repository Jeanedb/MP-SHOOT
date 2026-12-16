from pathlib import Path

p = Path(__file__).resolve().parent
root = p.parents[1]
s = (root / 'MP_SHOOT_V14_6B_301_STANDARDS_AND_STATUARY.html').read_text()
def replace(old, new):
    global s
    assert s.count(old) == 1, old[:120]
    s = s.replace(old, new)

replace("const a=f8Art301(),cx=X297(0),cz=Z297(2),rot=Math.PI/2;", "const a=f8Art301(),platform=f8MonumentPlatform302(),cx=platform.x,cz=platform.z,rot=Math.PI/2,sculptX=cx+.33*1.25,sculptY=1.52-.15*1.25;")
replace("f8Commit301(g,cx,1.53,cz,rot,1.25)", "f8Commit301(g,sculptX,sculptY,cz,rot,1.25)")
replace("f8Box301(cx+z*1.25,1.53+y*1.25,cz-x*1.25", "f8Box301(sculptX+z*1.25,sculptY+y*1.25,cz-x*1.25")
replace("for(const [a,b]of spans)if(top>base)f8Box294(axis==='v'?p:(a+b)/2,(base+top)/2,axis==='v'?(a+b)/2:p,axis==='v'?.26:b-a,top-base,axis==='v'?b-a:.26,undefined,undefined,true);", "for(const [a,b]of spans)if(top>base){const o=f8Box294(axis==='v'?p:(a+b)/2,(base+top)/2,axis==='v'?(a+b)/2:p,axis==='v'?.26:b-a,top-base,axis==='v'?b-a:.26,undefined,undefined,true);o.wall302={axis,p,lo:a,hi:b,base,top,kind:f8.shellDone302?'partition':'shell'};}")
replace("const a=f8Art294(),m=detachmentUpgradeAssets();f6.rayOnly261=[];", "const a=f8Art294(),m=detachmentUpgradeAssets();f8.shellDone302=false;f8NormalizeRooms302();f6.rayOnly261=[];")
replace("  const first=objects.length,saved=f5;try{f5={controls:{}};f5Lift207();", " f8.shellDone302=true;\n  const first=objects.length,saved=f5;try{f5={controls:{}};f5Lift207();")
replace("if(cavern)o.fp112Material=6;continue;", "if(cavern)o.fp112Material=6;o.roof302={x0,x1,z0,z1,ceiling:r[5]};continue;")
replace("if(roof>base+h)f8Box294(d.x,(base+h+roof)/2,d.z,axis==='v'?.6:w,roof-base-h,axis==='v'?w:.6,undefined,undefined,true);", "if(roof>base+h){const o=f8Box294(d.x,(base+h+roof)/2,d.z,axis==='v'?.6:w,roof-base-h,axis==='v'?w:.6,undefined,undefined,true);o.wall302={axis,p,lo:mid-w/2,hi:mid+w/2,base:base+h,top:roof,kind:'header',gate:id};}")
replace("f8Dress298();f8Dress301();", "f8Dress298();f8Dress301();f8RepairWalls302();f8Bureaucracy302();")
i = s.rindex('})();')
addon = '\n// V302 — Administration and Joins: centered monument, connected shell and bureaucracy.\n'
for name in ['walls.js', 'office.js']:
    addon += (p / name).read_text() + '\n'
s = s[:i] + addon + s[i:]
s = s.replace('V14.6B.301', 'V14.6B.302').replace('V14.6B.302 Standards and Statuary', 'V14.6B.302 Administration and Joins')
out = root / 'MP_SHOOT_V14_6B_302_ADMINISTRATION_AND_JOINS.html'
out.write_text('\n'.join(line.rstrip() for line in s.split('\n')))
print(out.name, out.stat().st_size, 'bytes')
