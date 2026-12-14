from pathlib import Path
import json,re
p=Path(__file__).resolve().parent;r=p.parents[1]
base=(r/'MP_SHOOT_V14_6B_296_AUTHORITY_RELIEVED.html').read_text();i=base.index('// V296 — Floor 8');j=base.rindex('})();');s=base[i:j];layout=json.loads((p/'layout.json').read_text())
s=s.replace('// V296 — Floor 8 / Lockdown: Sergeant Major culmination, local systems and original presentation.','// V297 — Floor 8 / Disciplinary Complex: branching wings, late containment, Sergeant Major.')
def replace_block(a,b,new):
 global s
 lo=s.index(a);hi=s.index(b,lo);s=s[:lo]+new+'\n'+s[hi:]
def between(text,a,b):return text[text.index(a):text.index(b,text.index(a))]
replace_block('const F8_ROOMS294=','const F8_GUARDS294=', 'const F8_ROOMS294='+json.dumps(layout['rooms'],separators=(',',':'))+';\nconst F8_LAYOUT297='+json.dumps(layout,separators=(',',':'))+';\nconst X297=x=>108+(x-108)*.8,Z297=z=>z*.8;')
guards=[]
for role,points in {
 'intake':[('shooter',-83,-5),('charger',-64,9),('shooter',-64,27)],
 'court':[('shield',-10,-4),('shooter',15,8),('flanker',20,-20),('shooter',3,-31)],
 'north':[('shooter',-64,-48),('charger',-50,-59),('flanker',-78,-48),('shield',-24,-55),('shooter',6,-55),('shooter',7,-70),('flanker',29,-58),('shooter',-43,-75)],
 'thermal':[('shooter',-17,47),('charger',-31,58),('shield',2,66),('shooter',29,66),('flanker',-54,61),('shooter',22,88),('charger',49,55),('shooter',-49,38)],
 'command':[('shield',66,3),('shooter',74,-27),('flanker',89,-19),('shooter',94,-40),('charger',47,-56),('shooter',98,-5)]}.items():
 for kind,x,z in points:guards.append([kind,round(108+(x-108)*.8,5),round(z*.8,5),role])
guards += [['charger',110,1,'lockA'],['shield',138,5,'lockA'],['shooter',148,-5,'lockA'],['flanker',132,-10,'lockA'],['shooter',140,33,'lockA'],['shield',95,50,'lockB'],['shooter',99,59,'lockB'],['flanker',114,58,'lockB'],['shooter',123,62,'lockB']]
replace_block('const F8_GUARDS294=','const F8_REVIEW295=', 'const F8_GUARDS294='+json.dumps(guards,separators=(',',':'))+';')
replace_block('function f8Floor295(', 'function f8Room294(', (p/'floor.js').read_text())
a=s.index('function f8Build294(){');b=s.index('function startLevel8(',a);old=s[a:b]
shell=old[:old.index('// Existing lift')]
# The union shell remains the geometry engine; its data is entirely replaced above.
shell=shell.replace("['catwalk','catwalkUp','catwalkDown'].includes(r[7])", "['catwalk','catwalkUp','catwalkDown','plantWalk297','thermalDeck297','thermalRamp297','gallery297','galNorth297','galSouth297'].includes(r[7])")
lift=between(old,' const first=objects.length,saved=f5;'," f8Gate294('intake'")
lift=lift.replace('o.x+=18;', 'o.x+=18+X297(-104)+14;').replace('lift.control.x+=18;', 'lift.control.x+=18+X297(-104)+14;')
late_gates=between(old,' for(const q of [',' // Holding wing:')
exit_shell=between(old,' for(const z of [57,63])',' // Broad hydraulic banks')
industrial=between(old,' // Broad hydraulic banks',' // Both ends of the six-metre')
rails=between(old," const rail=(axis",' for(const x of [68,82])')
arena=between(old,' // Monumental arena:',' // Wayfinding is structural:')
latefinish=between(old," f8Gate294('rear296'",' f8Dress296();')
new=shell+lift+(p/'architecture.js').read_text()+late_gates+exit_shell+industrial+rails+arena+(p/'populate.js').read_text()+latefinish+' f8Dress296();f8Dress297();\n}\n'
s=s[:a]+new+s[b:]
s=s.replace('Report to Movement Control. Follow the amber route.','Break the command seal. North personnel holds its warrant; thermal works controls its pressure.')
s=s.replace("restriction296:false,recoverySeen296", "macro297:{warrant:false,pressure:false,visited:[],command:false},restriction296:false,recoverySeen296")
s=s.replace("navigationBounds={minX:-16,maxX:230,minZ:-20,maxZ:88}","navigationBounds={minX:-66,maxX:230,minZ:-70,maxZ:96}")
s=s.replace("activeLevel=8;v14TestState", "activeLevel=8;Object.assign(player,{x:X297(-99),z:0,y:1.62,yaw:Math.PI/2,pitch:0});v14TestState")
s=s.replace("'preBoss296'].map", "'preBoss296','macro297'].map")
s=s.replace("return 'LOCKDOWN / '+F8_REVIEW295[Math.min(f8.reviewStep+1,5)][0].toUpperCase();", "return f8MacroObjective297();")
s=s.replace("F8_REVIEW295[Math.min(f8.reviewStep+1,5)][1];", "f8MacroTarget297();")
s=s.replace("bounds=[-18,-22,250,112]", "bounds=[-66,-70,298,166]")
s=s.replace("const b=full?[-16,-20,248,110]", "const b=full?[-66,-70,298,166]")
# Macro map and local map both keep all rooms within actual world bounds.
ma=s.index(' if(full){ctx.fillStyle=\'#d3d9bc\'');mb=s.index(' const t=f8Target294()',ma)
s=s[:ma]+" if(full){ctx.fillStyle='#d3d9bc';ctx.font='10px monospace';ctx.textAlign='center';for(const [name,x,z]of F8_LAYOUT297.labels)ctx.fillText(name,X(x),Z(z));}f8TaskMap297(ctx,X,Z,full);\n"+s[mb:]
s=s.replace("'FLOOR 8 / LOCKDOWN',12", "'FLOOR 8 / DISCIPLINARY COMPLEX',12")
s=s.replace("r[7]?.startsWith('catwalk')?'#7b714b'", "r[7]?.startsWith('catwalk')?'#7b714b':['gallery297','galNorth297','galSouth297','thermalDeck297','thermalRamp297','commandDeck297','commandRamp297'].includes(r[7])?'#47776c':r[0]==='Adjudication Court'?'#6e5c3d':r[1]>=170?'#633a45':r[2]<Z297(-34)&&r[3]<X297(58)?'#3e605c'")
s=s.replace("c.width=1400;c.height=700", "c.width=1500;c.height=960").replace("1400,700,true", "1500,960,true")
s=s.replace("'MOVEMENT / REVOKED';const p=nearUseInteractable()", "f8MacroAccess297();const p=nearUseInteractable()")
s=s.replace("'FLOOR 8 · LOCKDOWN / SERGEANT MAJOR'", "'FLOOR 8 · DISCIPLINARY COMPLEX'")
s=s.replace("'FLOOR 8 / LOCKDOWN';el.querySelector","'FLOOR 8 / DISCIPLINARY COMPLEX';el.querySelector").replace("['08','LOCKDOWN']","['08','DISCIPLINARY COMPLEX']")
s=s.replace('detail:{floor:8,build:296', 'detail:{floor:8,build:297')
s=s.replace("const oldY=player.y,poses=", "f8MacroTick297(dt);const oldY=player.y,poses=")
s=s.replace("if(!f8.restriction296&&player.x>38&&player.z<12){f8.restriction296=true;f6.gates.intake.target=0;", "if(!f8.restriction296&&f8Room294(player.x,player.z)?.[0]==='Adjudication Court'){f8.restriction296=true;")
s=s.replace("if(f8.phase==='explore'&&player.x>111.5", "if(f8.phase==='explore'&&f8.macro297.warrant&&f8.macro297.pressure&&player.x>111.5")
# Replace V296's obsolete opening decoration; retain its late-annex and boss presentation.
s=s.replace("else if(o.x>=12&&o.x<=28&&o.z>=10||o.x>=142&&o.x<=158&&o.z>=52)","else if(o.x>=142&&o.x<=158&&o.z>=52)")
a=s.index(' // Gold structural bays,');b=s.index(' // Ceiling lights',a);s=s[:a]+s[b:]
s=s.replace('[[13,-6],[24,6],[147,76]]','[[147,76]]')
a=s.index(' for(const x of [15,25])');b=s.index(' // Hydraulic power banks:',a);s=s[:a]+s[b:]
s=s.replace("f6Sign256(17,3.6,27.83,'RESERVE PANEL / BARRACKS INVENTORY|SHORTFALLS MUST BE REPORTED BEFORE DEATH','h',7,.9);",'')
s=s.replace('try{f5=f6;f5Batch207()}','try{f5=f6;f8Batch297()}')
s+=(p/'progression.js').read_text()+'\n'+(p/'dressing.js').read_text()+'\n'+(p/'batching.js').read_text()
s='\n'.join(line.rstrip() for line in s.split('\n'))
out=base[:i]+s+'\n'+base[j:];out=out.replace('V14.6B.296','V14.6B.297').replace('V14.6B.297 Authority Relieved','V14.6B.297 Disciplinary Complex')
(r/'MP_SHOOT_V14_6B_297_DISCIPLINARY_COMPLEX.html').write_text(out)
print(len(out.encode()),'bytes;',len(guards),'guards;',len(layout['rooms']),'room/surface records')
