from pathlib import Path
import json,re
p=Path(__file__).resolve().parent;r=p.parents[1];base=(r/'MP_SHOOT_V14_6B_297_DISCIPLINARY_COMPLEX.html').read_text();i=base.index('// V297 — Floor 8');j=base.rindex('})();');s=base[i:j];layout=json.loads((p/'layout.json').read_text())
def block(a,b,new):
 global s
 lo=s.index(a);hi=s.index(b,lo);s=s[:lo]+new+'\n'+s[hi:]
def remove_balanced(text,start):
 lo=text.index(start);at=text.index('{',lo);depth=1;k=at+1
 while depth:
  if text[k]=='{':depth+=1
  elif text[k]=='}':depth-=1
  k+=1
 return text[:lo]+text[k:]
block('const F8_ROOMS294=','const F8_GUARDS294=', 'const F8_ROOMS294='+json.dumps(layout['rooms'],separators=(',',':'))+';\nconst F8_LAYOUT297='+json.dumps(layout,separators=(',',':'))+';\nconst X297=x=>108+(x-108)*.8,Z297=z=>z*.8;')
s=s.replace('// V297 — Floor 8 / Disciplinary Complex: branching wings, late containment, Sergeant Major.','// V298 — Floor 8 / Ceremonial Inferno: grand standards, real doors, open lava, island bridges.')
s=s.replace("const k=r[7];if(k==='void')", "const k=r[7];if(k==='courtLava298')return -4;if(k==='bossLava298')return -6;if(k?.startsWith('bossBridge298'))return f8BridgeHeight298(k);if(k==='void')")
s=s.replace("function f8Lava296(x,z){return f8Room294(x,z)?.[7]==='void';}","function f8Lava296(x,z){const k=f8Room294(x,z)?.[7];return ['void','courtLava298','bossLava298'].includes(k)||k?.startsWith('bossBridge298')&&f8BridgeHeight298(k)<-1;}")
s=s.replace("r[7]==='void'?f6CaveAssets257().rock", "['void','courtLava298','bossLava298'].includes(r[7])?f6CaveAssets257().rock")
s=s.replace("if(!r)continue;const key=surface(r,roof)", "if(!r)continue;const key=surface(r,roof)")
# Moving bridge decks are drawn as hinged meshes; do not leave an invisible floor or static ray slab.
s=s.replace("if(roof){f8Box294(x,r[5]+.12,z,x1-x0,.24,z1-z0,m.steel,[.33,.38,.39,1]);continue;}","if(roof){const cavern=r[5]>=14,o=f8Box294(x,r[5]+.12,z,x1-x0,.24,z1-z0,cavern?f6CaveAssets257().rock:m.steel,cavern?[.63,.44,.33,1]:[.33,.38,.39,1]);if(cavern)o.fp112Material=6;continue;}")
s=s.replace('const ys=[[x0+.0001',"if(r[7]?.startsWith('bossBridge298'))continue;const ys=[[x0+.0001")
s=s.replace("if(!f8Room294(x,z)||f8Room294(x,z)[7]==='void')g.staticMask", "if(!f8Room294(x,z)||f8Lava296(x,z))g.staticMask")
s=s.replace("(!f8Room294(x,z)||f8Room294(x,z)[7]==='void')?false", "(!f8Room294(x,z)||f8Lava296(x,z))?false")
s=s.replace("f6ExpansionAssets261().grate", "f8Grate298()")
# Remove old solid-color floor decals crossing the new moat; keep command markings.
s=s.replace(" for(const [x,z]of [[181,56],[201,56],[181,65],[201,65]])f8Box294(x,.012,z,8,.022,7,a.plain,[.35,.38,.36,1]);", "")
s=s.replace(",[191,58,30,.13],[191,64,30,.13],[177,61,.13,28],[205,61,.13,28]", "")
# The island's bridges replace the old two arbitrary lane gates.
s=re.sub(r" f8Gate294\('sector(?:North|South)296'.*?;\n",'',s)
s=s.replace(",'sectorNorth296','sectorSouth296'",'')
s=remove_balanced(s,'if(q.gate){')
start="if(q.attacks%3===0&&!q.gate){";at=s.index(start);rest=remove_balanced(s[at:],start);cut=len(s[at:])-len(rest);s=s[:at]+"if(q.attacks%3===0)f8BridgeRequest298();"+s[at+cut:]
s=s.replace(" f8Dress296();f8Dress297();", " f8Dress296();f8Dress297();f8Dress298();")
s=s.replace("f8MacroTick297(dt);const oldY", "f8BridgesTick298(dt);f8MacroTick297(dt);const oldY")
s=s.replace("if(r[7]==='void'||r[6]", "if(f8HoleKind298(r[7])||r[7]?.startsWith('bossBridge298')||r[6]")
s=s.replace("r[7]==='void'?'#7d2518'", "f8HoleKind298(r[7])?'#ae4024':r[7]?.startsWith('bossBridge298')?'#b89b55'")
s=s.replace("r[7]==='void'?'#4b5b5b'", "f8HoleKind298(r[7])?'#6d3c24'")
s=s.replace("[...F8_ROOMS294].sort((a,b)=>(b[7]==='void')-(a[7]==='void'))", "[...F8_ROOMS294].reverse()")
s=s.replace("[\"shield\",13.6,-3.2,\"court\"]", "[\"shield\",12,-1.6,\"court\"]")
s=s.replace('build:297','build:298').replace('build!==297','build!==298')
s=s.replace("'FLOOR 8 · DISCIPLINARY COMPLEX'", "'FLOOR 8 · CEREMONIAL INFERNO'")
# Clone the project's actual entrance art, changing only the local identity stamp.
a=base.index('function f7EntranceArt285()');b=base.index('\nf7GateArt282=',a);art=base[a:b].replace('f7EntranceArt285','f8EntranceArt298').replace('entranceArt285','entranceArt298').replace("fillText('07'","fillText('08'").replace("fillText('GARRISON'","fillText('LOCKDOWN'")
s+='\n'+(p/'batching.js').read_text()+'\n'
s+='\nlet entranceArt298=null;\n'+art+'\n'+(p/'doors.js').read_text()+'\n'+(p/'arena.js').read_text()+'\n'+(p/'dressing.js').read_text()+'\n'+(p/'lighting.js').read_text()
s='\n'.join(line.rstrip() for line in s.split('\n'))
out=base[:i]+s+'\n'+base[j:]
# A single existing material-uniform guard extends the Level 7 ceremonial finish to Floor 8.
out=out.replace('gl.uniform1f(finishU277,activeLevel===7?1:0)','gl.uniform1f(finishU277,activeLevel===7||activeLevel===8?1:0)')
out=out.replace('V14.6B.297','V14.6B.298').replace('V14.6B.298 Disciplinary Complex','V14.6B.298 Ceremonial Inferno')
(r/'MP_SHOOT_V14_6B_298_CEREMONIAL_INFERNO.html').write_text(out);print(len(out.encode()),'bytes;',len(layout['rooms']),'room/surface records')
