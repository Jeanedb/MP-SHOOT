from pathlib import Path
p=Path(__file__).resolve().parent;root=p.parents[1]
s=(root/'MP_SHOOT_V14_6B_305_DOWNWARD_REASSIGNMENT.html').read_text()
def replace(a,b,count=1):
 global s
 assert s.count(a)==count,(s.count(a),a[:130]);s=s.replace(a,b)
replace("G('dispatch','v',28,-14,24,10,12,", "G('dispatch','v',28,-14,24,0,12,")
replace("if(k==='gallery297'||k==='thermalDeck297')return 3;", "if(k==='gallery297'||k==='thermalDeck297'||k==='rostrum306')return 3;")
replace("'galNorth297','galSouth297'].includes(r[7])?f8Grate298()", "'galNorth297','galSouth297','rostrum306'].includes(r[7])?f8Grate298()")
replace("rail('h',-28,-28,28,()=>3);", "rail('h',-28,-28,28,()=>3,[[-3.5,7.5]]);")
replace('rot=Math.PI/2,sculptX=cx+.33*1.25,sculptY=1.52-.15*1.25;', 'rot=0,sculptX=cx,sculptZ=cz+.33*1.25,sculptY=1.52-.15*1.25;')
replace('f8Commit301(g,sculptX,sculptY,cz,rot,1.25);','f8Commit301(g,sculptX,sculptY,sculptZ,rot,1.25);')
replace('f8Box301(sculptX+z*1.25,sculptY+y*1.25,cz-x*1.25,d*1.25,h*1.25,w*1.25,','f8Box301(sculptX+x*1.25,sculptY+y*1.25,sculptZ+z*1.25,w*1.25,h*1.25,d*1.25,')
replace("f8Plaque301(cx-4.12,.83,cz,4.85,.92,quote,'v');f8Plaque301(cx,.83,cz+2.93,6.35,.92,quote,'h');", "f8Plaque301(cx,.83,cz-2.93,6.35,.92,quote,'h');")
replace('f6Lamp256(cx-3.65,cz-1.8,1.62,1.0);f6Lamp256(cx-3.65,cz+1.8,1.62,1.0);','f6Lamp256(cx-2.8,cz-2.2,1.62,1.0);f6Lamp256(cx+2.8,cz-2.2,1.62,1.0);')
start=s.index('  // Retain the panelled exterior.',s.index('function f8CellBacking303'))
end=s.index('\n }\n}\nfunction f8StaticBlocked303',start)
s=s[:start]+'  // V306: brass belongs inside the cells; the public enclosure stays panelled red/black.'+s[end:]
replace('f8Foundations304();f8RepairWalls302();','f8Foundations304();f8CourtShell306();f8Rostrum306();f8RepairWalls302();')
replace("else if(k==='bossDeck')c=1.8;", "else if(k==='bossDeck')c=1.8;\n else if(k==='rostrum306')c=3;")
replace("['commandDeck297','bossDeck'].includes(r[7])", "['commandDeck297','bossDeck','rostrum306'].includes(r[7])")
i=s.rindex('})();');s=s[:i]+'\n// V306 — Enclosed Court: authored enclosures and command address rostrum.\n'+(p/'court.js').read_text()+'\n'+s[i:]
s=s.replace('V14.6B.305','V14.6B.306').replace('V14.6B.306 Downward Reassignment','V14.6B.306 Enclosed Court')
out=root/'MP_SHOOT_V14_6B_306_ENCLOSED_COURT.html';out.write_text('\n'.join(l.rstrip() for l in s.split('\n')))
print(out.name,out.stat().st_size,'bytes')
