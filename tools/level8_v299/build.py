from pathlib import Path
import json
p=Path(__file__).resolve().parent
root=p.parents[1]
s=(root/'MP_SHOOT_V14_6B_298_CEREMONIAL_INFERNO.html').read_text()
i=s.index('// V298 — Floor 8')
pre=s[:i];m=s[i:]
# Keep the ramp's sixteen-metre run, moving its lower landing onto the actual room boundary.
a=m.index('const F8_ROOMS294=');b=m.index('const F8_GUARDS294=',a)
old=m[a:b]
rooms=json.loads(old.split('const F8_ROOMS294=',1)[1].split(';',1)[0])
layout=json.loads(old.split('const F8_LAYOUT297=',1)[1].split(';',1)[0])
for r in rooms:
 if r[0]=='Emergency catwalk':r[1]=120
 if r[0]=='Catwalk descent':r[1]=104;r[3]=120
layout['rooms']=rooms;layout['build']=299
m=m[:a]+'const F8_ROOMS294='+json.dumps(rooms,separators=(',',':'))+';\nconst F8_LAYOUT297='+json.dumps(layout,separators=(',',':'))+';\nconst X297=x=>108+(x-108)*.8,Z297=z=>z*.8;\n'+m[b:]
replacements={
 "['S3','v',116,30,36,33,5,'03 / EMERGENCY CATWALK',4,5.4,15]":"['S3','v',104,24,42,33,6,'03 / EMERGENCY RELAY BULKHEAD',0,5.4,28]",
 "(x-100)/16":"(x-104)/16",
 "rail('h',30,116,144,()=>4);rail('h',36,116,152,()=>4)":"rail('h',30,120,144,()=>4);rail('h',36,120,152,()=>4)",
 "rail('h',z,100,116,x=>4*(x-104)/16)":"rail('h',z,104,120,x=>4*(x-104)/16)",
 "id==='S3'?player.x<115.15&&player.z>30":"id==='S3'?player.x<f6.gates.S3.x-.85&&Math.abs(player.z-f6.gates.S3.z)<f6.gates.S3.openingWidth/2-.35",
 "// V298 — Floor 8 / Ceremonial Inferno: grand standards, real doors, open lava, island bridges.":"// V299 — Floor 8 / Relay Bulkhead: clear catwalk, enclosed threshold, visible rewards preserved."
}
for old,new in replacements.items():
 assert old in m,old
 m=m.replace(old,new)
# Visible support below the relay floor anchors its exterior facade above the lower cavern.
anchor=' f8Dress296();f8Dress297();f8Dress298();'
assert anchor in m
m=m.replace(anchor,anchor+"\n f8Box294(103.7,-4.12,33,.6,8,18,fp115Assets().concrete,[.38,.36,.31,1]);")
# V298 safe checkpoint schema remains compatible: all saved milestones are on unchanged floors.
out=(pre+m).replace('V14.6B.298','V14.6B.299').replace('V14.6B.299 Ceremonial Inferno','V14.6B.299 Relay Bulkhead')
target=root/'MP_SHOOT_V14_6B_299_RELAY_BULKHEAD.html'
target.write_text(out)
print(target.name,target.stat().st_size,'bytes')
