"""Export the authored macro map and geometric metrics (not a quality score)."""
from pathlib import Path
import json,html,ast,re
root=Path(__file__).resolve().parents[2];data=json.loads((Path(__file__).parent/'layout.json').read_text());rooms=data['rooms'];out=root/'docs/level8-v297';out.mkdir(parents=True,exist_ok=True)
late={'Catwalk ascent','Emergency catwalk','Catwalk descent','Inspection platform','Inspection access ramp','Containment corridor','Hydraulic Machinery','Emergency Relay','Final Containment','Final defensive line','Containment Failure','Recovery','Sergeant Major office','Final approach','The Final Inspection','Arena cross axis','North reinforcement','South reinforcement','Extraction','Recovery reserve','Lower hydraulic cavern'}
def area(rs,predicate=lambda room:True):
 xs=sorted({v for r in rs for v in [r[1],r[3]]});zs=sorted({v for r in rs for v in [r[2],r[4]]});total=0
 for a,b in zip(xs,xs[1:]):
  for c,d in zip(zs,zs[1:]):
   room=next((r for r in rs if r[1]<(a+b)/2<r[3] and r[2]<(c+d)/2<r[4]),None)
   if room and predicate(room):total+=(b-a)*(d-c)
 return round(total,2)
base=(root/'MP_SHOOT_V14_6B_296_AUTHORITY_RELIEVED.html').read_text();i=base.index('const F7_ROOMS276=')+len('const F7_ROOMS276=');j=base.index('function f7Room276',i);r7=ast.literal_eval(base[i:j].strip().rstrip(';').replace('null','None'))
for match in re.findall(r'F7_ROOMS276\.push\((.*?)\);',base):r7.extend(ast.literal_eval('['+match.replace('null','None')+']'))
metrics={'level7_room_surface_records':len(r7),'level7_union_area':area(r7),'v297_room_surface_records':len(rooms),'v297_walkable_union_area':area(rooms,lambda r:len(r)<8 or r[7]!='void'),'v297_pre_containment_walkable_area':area(rooms,lambda r:r[0] not in late and (len(r)<8 or r[7]!='void')),'caution':'Areas are square world units; records include ramps/platforms. These numbers do not establish quality or playtime.'};(out/'geometry.json').write_text(json.dumps(metrics,indent=2)+'\n')
X=lambda x:48+(x+66)*4.8;Z=lambda z:118+(z+70)*4.8
s=['<svg xmlns="http://www.w3.org/2000/svg" width="1580" height="1000" viewBox="0 0 1580 1000"><rect width="100%" height="100%" fill="#101b23"/><style>text{font-family:Arial,sans-serif;fill:#f0e4c5}.room{stroke:#91abb1;stroke-width:1.2}</style><text x="40" y="40" font-size="25" font-weight="bold">LEVEL 8 / THE DISCIPLINARY COMPLEX — REDESIGN MAP</text><text x="40" y="68" font-size="16">Explore the north and thermal wings in either order. Reconnect through the court; reach inner command before containment.</text>']
for r in sorted(rooms,key=lambda r:0 if len(r)>7 and r[7]=='void' else 1):
 if len(r)>6 and r[6]:continue
 kind=r[7] if len(r)>7 else None
 color='#83442c' if kind=='void' else '#47776c' if kind and kind not in ['plantWalk297','void'] else '#9d792b' if r[0] in late and r[1]<142 else '#68303b' if r[1]>=170 else '#6e5c3d' if r[0]=='Adjudication Court' else '#34505e'
 s.append(f'<rect class="room" x="{X(r[1]):.1f}" y="{Z(r[2]):.1f}" width="{(r[3]-r[1])*4.8:.1f}" height="{(r[4]-r[2])*4.8:.1f}" fill="{color}"/>')
for name,x,z in data['labels']:s.append(f'<text x="{X(x):.1f}" y="{Z(z):.1f}" text-anchor="middle" font-size="{12 if len(name)<17 else 11}">{html.escape(name)}</text>')
for name,(x,z,h) in data['authority_controls'].items():s.append(f'<circle cx="{X(x)}" cy="{Z(z)}" r="6" fill="#ffe199"/><text x="{X(x)+10}" y="{Z(z)-10}" font-size="12">{"A / WARRANT" if name=="warrant" else "B / PRESSURE"}</text>')
for z in [0,-39*.8]:s.append(f'<path d="M {X(66.4)} {Z(z)-14} v 28" stroke="#ffe199" stroke-width="4"/><text x="{X(66.4)+7}" y="{Z(z)-17}" font-size="12">A+B</text>')
s.append(f'<circle cx="{X(111.5)}" cy="{Z(0)}" r="6" fill="#ffe199"/><text x="{X(111.5)+10}" y="{Z(0)-12}" font-size="12">AUTO LOCKDOWN</text>')
s.extend(['<text x="40" y="916" font-size="17">BLUE: exploration / combat · GREEN: raised routes · ORANGE: late containment annex · RED: Sergeant Major</text>','<text x="40" y="945" font-size="16">A + B release both command entrances. Court / north / thermal / command loops precede the timed sequence.</text>','<text x="40" y="974" font-size="16">The initial design was committed before construction; this revision includes the tested west gallery landing and longer north ramps.</text></svg>'])
(out/'redesign-map.svg').write_text('\n'.join(s));print(json.dumps(metrics))
