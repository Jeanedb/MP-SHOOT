"""Rebuild the offline game from the retained V306 release."""
from pathlib import Path
from hashlib import sha256

here = Path(__file__).resolve().parent
root = here.parents[1]
base = (root / 'MP_SHOOT_V14_6B_306_ENCLOSED_COURT.html').read_bytes()
assert sha256(base).hexdigest() == '485def88a989bf8797a98fe497aeb9e9fe3bbfd15110593b9a749b60bca580dd'
head, level = base.decode().split('const F8_ROOMS294=')
# Keep the red diamonds in the strip's side padding when a long objective fills its width.
head = head.replace('#f8Status294{display:none;', '''#objectiveStrip.floor8:before{left:10px}#objectiveStrip.floor8:after{right:10px}
#f8Status294{display:none;''')


def edit(old, new):
    global level
    assert level.count(old) == 1, (level.count(old), old)
    level = level.replace(old, new)


def line(prefix, new=''):
    old, = (l for l in level.splitlines() if l.startswith(prefix))
    edit(old, new)


edit('hudBefore8294();f8Hud294();', "hudBefore8294();objEl.parentElement.classList.toggle('floor8',activeLevel===8);f8Hud294();")
# Campaign UI and objective feedback, including the pressure-first route.
edit('Floor 8 / Lockdown is available.', 'Floor 8 / Disciplinary Complex is available.')
edit("FLOOR_NAMES191.push('Lockdown')", "FLOOR_NAMES191.push('Disciplinary Complex')")
edit('FLOOR 8 · CEREMONIAL INFERNO', 'FLOOR 8 · DISCIPLINARY COMPLEX')
edit('08 / LOCKDOWN', '08 / DISCIPLINARY COMPLEX')
edit("FLOOR_NAMES191[next-1]+' · resume from floor entrance'",
     "FLOOR_NAMES191[next-1]+(next===8&&!campaign.levels.floor8?.completed&&campaign.levels.floor8?.checkpoint297?.build===298?' · resume from checkpoint':' · resume from floor entrance')")
edit("'This sector is already released. Inner command requires both authorizations.'",
     "q.warrant&&q.pressure?'Both authorizations confirmed. Command seal released.':key==='warrant'?'Warrant confirmed. Reroute pressure in Thermal Works.':'Pressure confirmed. Recover the warrant in North Personnel.'")
line(" f8Line296(key==='warrant'?", """ const message=key==='warrant'?'Movement warrant recovered.':'Command pressure rerouted.';
 const pending=key==='warrant'?' Reroute pressure in Thermal Works.':' Recover the warrant in North Personnel.';
 f8Line296(key==='warrant'?'MOVEMENT REGISTRY':'THERMAL CONTROL',message+(q.warrant&&q.pressure?'':pending),q.warrant&&q.pressure?2:5);""")
edit("if(q.warrant&&q.pressure)return 'INNER COMMAND / LOCATE THE SERGEANT MAJOR';",
     """if(q.warrant&&q.pressure){
  if(player.x>94&&player.x<=111.5&&Math.abs(player.z)<9.6)return 'CONTAINMENT / NO RETURN BEYOND THE SHUTTER';
  return 'INNER COMMAND / LOCATE THE SERGEANT MAJOR';
 }""")
edit('if(q.warrant&&q.pressure)return [99,0];', 'if(q.warrant&&q.pressure)return player.x<107?[108,0]:[114,0];')
edit("if(p.id==='f8_finalOrders')f8Line296", """if(p.id==='f8_containment'&&f8.phase==='explore')return f8Line296('INNER SECURITY','Passing the shutter seals this floor behind you. Return trips must be requested yesterday.',5);
 if(p.id==='f8_finalOrders')f8Line296""")
edit('f8.remaining=F8_TIMES296[part].at(-1)*f8.timing;', 'f8.remaining=F8_TIMES296[part][0]*f8.timing;')
edit("const timed=['lockA','lockB'].includes(f8.phase);el.classList",
     """const timed=['lockA','lockB'].includes(f8.phase),gate=timed&&f8.plans.find(p=>!p.passed);
 const duration=gate?Math.max(.1,gate.deadline-(gate.began??0)):1;
 el.classList""")
edit("timed?'CONTAINMENT / '+Math.ceil(f8.remaining)+' SECONDS'",
     "gate?'SHUTTER 0'+gate.id[1]+' / '+Math.ceil(f8.remaining)+(Math.ceil(f8.remaining)===1?' SECOND':' SECONDS')")
edit('f8.remaining/18*100', 'gate?f8.remaining/duration*100:0')

# Keep shutter hardware, signs and sightlines separate.
line(" for(const face of [-1,1])f6Sign256(d.x", " f8Header307(d,id,axis,base+h,w,label);return d;")
line(" for(const [i,z]of [48,60,74].entries())")
line(" for(const [x,y,z,t,axis,w]of [[-97.7", " f8Wayfinding307();")
line(" f6Sign256(148,3.3,13.55,")
edit("f6Sign256(x,2.2,z,b.name+' BRIDGE|NORTH RAMP / ALWAYS AVAILABLE',b.axis==='x'?'v':'h',b.width,.65);", '')
edit("S(107.7,4.4,7,'SERGEANT MAJOR / INNER SECURITY|CONTAINMENT DETAIL ON STANDBY','v',8,1.3);", '')
edit("S(0,4.6,-33.7,'INSPECTION GALLERY / +3 M|NORTH PERSONNEL ← → INNER COMMAND','h',35,.95);", '')
edit("S(0,8.2,-27.8,'ADJUDICATION COURT|ORDER IS ABSOLUTE','h',32,2.2)", "S(0,8.2,-27.6,'ADJUDICATION COURT|ORDER IS ABSOLUTE','h',30,2.2)")
edit('S(-89.7,2.6,-51,', 'S(-89.7,4.5,-51,')
edit('S(10,6,93.7,', 'S(10,10.75,93.7,')
edit('f6Sign256(150,2.8,79.75,', 'f6Sign256(150,4.7,79.75,')
edit('f6Sign256(192,4.5,42.3,', 'f6Sign256(192,8.2,42.3,')
line(" for(const q of [[100,38,", """ f6Sign256(103.8,2.6,38.5,'RELAY RESERVE','v',3,.55);
 f6Sign256(150,3.6,51.83,'MAINTENANCE PANEL / RESERVE ALLOCATION','h',5,.6);""")
edit("])f6Sign256(X297(x),3.5,Z297(z),text,'h',4,.45);",
     """]){B(X297(x),3.5,Z297(50.42),.15,.19,1.0,m.steel,[.5,.48,.38,1]);f6Sign256(X297(x),3.5,Z297(z),text,'h',4,.45);}""")
level = level.replace('f6Sign256(', 'f8Sign307(')

# Fit the two rows to the north wall, keeping the archive opening clear on the south.
edit('shelves(43,-62,6);shelves(43,-47,6);', 'shelves(43,-65,6);shelves(51,-65,6);')
# Give the late-added suspended fittings the same treatment as the original fixtures.
edit('f8Rostrum306();f8RepairWalls302();', 'f8Rostrum306();f8MountLights307();f8RepairWalls302();')
edit(' for(const l of f6.lamps){const r=f8Room294(l.x,l.z),ceiling=', ''' for(const l of f6.lamps){
  const name=f8Room294(l.x,l.z)?.[0];
  if(['North command link','Inner Security Control'].includes(name))f8OffsetLamp307(l,2.35);
  const r=f8Room294(l.x,l.z),ceiling=''')
# Face the usable screens toward their approaches and finish the desk bases.
edit(' f8ReorientStatus303();', " f8ReorientStatus303();f8FaceSouth307('warrant297');f8FaceSouth307('finalOrders');")
edit('block(x,1.05,z,3.7,.08,1.3,', 'for(const dx of [-1.48,1.48])block(x+dx,.51,z,.26,1.02,1.16);block(x,1.05,z,3.7,.08,1.3,')
edit('B(x,.95,-57,5,.16,2.6,', 'for(const dx of [-2,2])B(x+dx,.44,-57,.28,.88,2.25);B(x,.95,-57,5,.16,2.6,')
edit("'commandDeck297','commandRamp297'].includes(r[7])?'#47776c'",
     "'commandDeck297','commandRamp297','rostrum306'].includes(r[7])?'#47776c'")
edit(" for(const [id,d]of Object.entries(f6.gates)){ctx.strokeStyle", " f8Passages307(ctx,X,Z);\n for(const [id,d]of Object.entries(f6.gates)){ctx.strokeStyle")
edit('["HOLDING",1.5999999999999943,-45.6]', '["HOLDING",1.6,-42.6]')
edit('["PRESSURE / +3 m",28.0,71.2]', '["PRESSURE +3 m",17.5,71.2]')
edit("['ADDRESS ROSTRUM',23.2,-20.0]", "['ROSTRUM',23.2,-19.7]")

i = level.rindex('})();')
s = head + 'const F8_ROOMS294=' + level[:i] + '\n// V307 — Final Inspection\n' + (here / 'polish.js').read_text() + '\n' + level[i:]
s = s.replace('V14.6B.306', 'V14.6B.307').replace('V14.6B.307 Enclosed Court', 'V14.6B.307 Final Inspection')
out = root / 'MP_SHOOT_V14_6B_307_FINAL_INSPECTION.html'
out.write_text('\n'.join(l.rstrip() for l in s.split('\n')))
print(out.name, out.stat().st_size, sha256(out.read_bytes()).hexdigest())
