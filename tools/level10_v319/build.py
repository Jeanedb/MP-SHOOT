"""Apply the Floor 10 content pass to the shipped V318 standalone page."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import sys

here = Path(__file__).resolve().parent
root = here.parents[1]
base = (root/'MP_SHOOT_V14_6B_318_THE_CHAIN_OF_COMMAND.html').read_bytes()
assert sha256(base).hexdigest() == '2bafd3b175f56d9adb6040704e011ec685ff1fde3c86e4fcba4ccc6abd555d79'
name = '319_COMPASSIONATE_LEAVE'
page, level = base.decode().split('const anchors318=[')

def change(old, new):
    global level
    assert level.count(old) == 1, old
    level = level.replace(old, new)

for prefix in ('Dev V', 'Dev_V', 'DEV V', 'V14.6B.'):
    page = page.replace(prefix+'318', prefix+'319')
page = page.replace('Dev V319 — The Chain of Command', 'Dev V319 — Compassionate Leave')
page = page.replace('GREEN  /  SEVERED     VIOLET  /  TRANSFER','GREEN  /  CLEARED     VIOLET  /  TRANSFER     BLUE  /  OPTIONAL')
change("const labels318=[", "const labels318=[[61,-66,'COMPASSIONATE LEAVE'],")
change(" function join(a,b,gate=false){", """ area('petition','The Petitioners',26,-50,46,-44);
 area('leave','Compassionate Leave',46,-62,76,-36,0,'exec');
 area('return319','The Return Trip',67,-36,73,-16);
 function join(a,b,gate=false){""")
change(" return {cells,index,links};", """ join('admin','petition');join('petition','leave');
 join('leave','return319');join('return319','strategy');
 return {cells,index,links};""")
change('if(r.id===\'ash\'){', """if(rawStone319.has(r.id)){
  floor.t=basalt314();floor.fp112Material=12;floor.tint=C9.white;
  return;
 }
 if(r.id==='ash'){""")
change('[42,-43,18]', '[37,-76,18]')
change('executive318();g.flush();','executive318();inferno319();leaveRoom319();g.flush();')
change("stage:'ready',mask:0", "stage:'ready',mask:0,leave:0")
change(" if(e.post317.group==='office')", """ if(e.post317.group==='leave')return f9.last==='leave'&&f9.duty.stage==='ready';
 if(e.post317.group==='office')""")
change(" if(player.x< -2.1", " if(counter319())return 'leave';\n if(player.x< -2.1")
change(" if(a==='swap')return", " if(a==='leave')return hint319();\n if(a==='swap')return")
change(" if(a==='swap'){", " if(a==='leave')return approve319();\n if(a==='swap'){")
change('f9.announced=true;updateLinks318();resetBoss318();','f9.announced=true;updateLinks318();resetBoss318();animate319();')
change(" if(s.stage==='won')", """ if(f9.last==='leave'&&s.leave!==2)return s.leave===1?
  'OPTIONAL   /   CLEAR PERSONNEL   '+detail319().length:'OPTIONAL   /   APPROVE LEAVE AT THE DESK';
 if(s.stage==='won')""")
change('function target318(){',"""function target318(){
 if(f9.last==='leave'&&f9.duty.leave!==2)return [60,-49];""")
change(" for(const a of anchors318)dot", """ dot(60,-51,f9.duty.leave===2?'#6ef9a8':'#64d9ff',6);
 for(const a of anchors318)dot""")
change("   if(r.id==='duty')", """   if(r.id==='leave'&&!f9.duty.leave)hudToast('COMPASSIONATE LEAVE','Optional   /   Approve the pending requests at the desk. Expect objections.','standard',4);
   if(r.id==='duty')""")
change(" updateLinks318();\n if(f9.duty.stage", " updateLinks318();tick319();\n if(f9.duty.stage")
change(" summon:['REASSIGNMENT", " absent:['DETAIL ON APPROVED LEAVE',1.85,0],\n summon:['REASSIGNMENT")
change(" if(b.pattern==='summon'&&b.called)", " if(b.pattern==='summon'&&f9.duty.leave===2)b.pattern='absent';\n if(b.pattern==='summon'&&b.called)")
change('>DETACHMENT COMMANDER DEFEATED</b><p>3 chains', """>DETACHMENT COMMANDER DEFEATED</b>'+(f9.duty.leave===2?'<p>Compassionate leave granted. Three members struck off strength.</p>':'')+'<p>3 chains""")

extras = '\n'.join((here/f).read_text() for f in ['inferno.js','leave.js'])
html = (page + extras + '\nconst anchors318=[' + level).encode()
out = root/('MP_SHOOT_V14_6B_'+name+'.html')
out.write_bytes(html)
print(out.name, len(html), sha256(html).hexdigest())
if '--quick' in sys.argv:
    sys.exit(0)
folder = 'MP_SHOOT_V'+name
bundle = root/'dist'/(folder+'.zip')
with ZipFile(bundle,'w') as z:
    for path,data in [('PLAY_MP_SHOOT.html',html),('START_HERE.txt',(here/'START_HERE.txt').read_bytes())]:
        entry = ZipInfo(folder+'/'+path,(2026,1,1,0,0,0))
        entry.external_attr = 0o100644<<16
        z.writestr(entry,data,compress_type=ZIP_DEFLATED,compresslevel=6)
print(bundle.name, bundle.stat().st_size, sha256(bundle.read_bytes()).hexdigest())
