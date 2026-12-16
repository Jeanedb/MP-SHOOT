function f8Speaker301(id,x,y,z,rot=0,scale=1,zone='public'){
 const a=f8Art301(),shell=f8Group301('pa-housing',a.plain,[.30,.34,.32,1],.18),rim=f8Group301('pa-grille',a.brass,[.70,.59,.31,1],.23),inside=f8Group301('pa-throat',a.plain,[.055,.07,.07,1],.12);
 f8BoxData301(shell.data,0,0,.02,.48,.58,.09);f8BoxData301(shell.data,0,0,-.16,.35,.33,.28);
 const back=[[-.16,-.13,-.25],[.16,-.13,-.25],[.16,.13,-.25],[-.16,.13,-.25]],front=[[-.53,-.34,-.86],[.53,-.34,-.86],[.53,.34,-.86],[-.53,.34,-.86]];
 for(let i=0;i<4;i++){const j=(i+1)%4,n=i===0?[0,-1,0]:i===1?[1,0,0]:i===2?[0,1,0]:[-1,0,0];f5Quad207(shell.data,back[i],front[i],front[j],back[j],n);}
 f8BoxData301(inside.data,0,0,-.835,1.02,.64,.035);
 for(const side of [-1,1]){f8BoxData301(rim.data,side*.53,0,-.89,.065,.75,.07);f8BoxData301(rim.data,0,side*.34,-.89,1.10,.065,.07);f8BoxData301(shell.data,side*.29,-.38,-.22,.065,.10,.44);}
 const grille=(x,y,w,h)=>f5Quad207(rim.data,[x-w/2,y-h/2,-.915],[x+w/2,y-h/2,-.915],[x+w/2,y+h/2,-.915],[x-w/2,y+h/2,-.915],[0,0,-1]);for(const gx of [-.30,0,.30])grille(gx,0,.025,.63);for(const gy of [-.15,.15])grille(0,gy,1.03,.025);
 for(const sx of [-.17,.17])for(const sy of [-.23,.23])for(let k=0;k<6;k++){const a=k*Math.PI/3,b=(k+1)*Math.PI/3;f5Tri207(rim.data,[sx,sy,-.065],[sx+Math.cos(a)*.035,sy+Math.sin(a)*.035,-.065],[sx+Math.cos(b)*.035,sy+Math.sin(b)*.035,-.065],[0,0,-1]);}
 if(zone==='thermal')f8BoxData301(shell.data,.76,0,.035,1.30,.035,.035);else f8BoxData301(shell.data,0,.91,.035,.035,1.30,.035);f8BoxData301(rim.data,.20,-.39,-.17,.065,.04,.045);
 for(const g of [shell,rim,inside])f8Commit301(g,x,y,z,rot,scale);
 f8.pa301.push({id,x,y,z,rot,scale,zone});
}
function f8Inspection301(){const a=f8Art301();
 // A mounted standards cabinet beside the existing north-personnel door, clear of its opening.
 const x=X297(-56),z=Z297(-16)+.28;
 f8Box301(x,2.08,z,4.10,2.65,.30,a.plain,[.17,.21,.21,1],false,.20,'standards-case');
 f8Box301(x,2.08,z+.17,3.86,2.39,.045,a.brass,F8_FINISH301.brass,false,.24,'standards-case-back');
 f8Plaque301(x,3.10,z+.23,3.70,.49,['THE APPROVED STANDARD'],'h');
 for(const dx of [-1.22,0,1.22])f8Box301(x+dx,1.44,z+.36,1.0,.08,.44,a.brass,F8_FINISH301.gold,false,.22,'standards-shelf');
 f8Box301(x-1.22,1.90,z+.33,.055,.68,.06,a.plain,[.90,.93,.85,1],false,.34,'display-brush');f8Box301(x-1.22,2.27,z+.33,.16,.16,.10,a.plain,[.91,.94,.88,1],false,.34,'display-bristles');
 for(let j=0;j<4;j++)f8Box301(x,1.58+j*.11,z+.35,.82,.09,.35,a.plain,[.62,.075,.10,1],false,.23,'display-fold');
 f8Box301(x+1.22,1.86,z+.35,.11,.76,.13,a.brass,F8_FINISH301.gold,false,.22,'display-posture');f8Box301(x+1.22,1.53,z+.35,.49,.08,.21,a.brass,F8_FINISH301.gold,false,.22,'display-posture-feet');
 for(const [dx,text]of [[-1.22,'BRUSH'],[0,'FOLD'],[1.22,'STANCE']])f8Plaque301(x+dx,1.08,z+.24,1.08,.32,[text],'h','white');
 f8Plaque301(X297(-76)+.18,.85,Z297(30),2.30,1.30,['BOOT INSPECTION','ALIGN HEELS / AWAIT FAULT','DUST IS A PERSONAL CHOICE'],'v','white');
 // Wall-mounted performance board, on the solid portion alongside the holding entry.
 f8Plaque301(X297(-38)+.18,2.17,Z297(-64),3.85,1.90,['SECTION PERFORMANCE','CLEANLINESS 100% / UNSATISFACTORY','INCIDENTS 0 / UNDER INVESTIGATION','IMPROVEMENT REMAINS MANDATORY'],'v');
 // The same self-awarded commendation appears in his existing office.
 for(const [px,lines]of [[146,['COMMAND COMMENDATION','AWARDED TO THE SERGEANT MAJOR','BY THE SERGEANT MAJOR']],[153,['INSPECTION RESULT','THE SERGEANT MAJOR / PERFECT','ALL OTHER PERSONNEL / PENDING']]])f8Plaque301(px,2.6,79.78,3.25,1.80,lines,'h');
}
function f8Dress301(){
 f8.pa301=[];f8.cells301=[];
 for(const [id,d]of Object.entries(f6.gates))if(d.blast298&&!d.containment295&&id!=='rear296'){d.f8Heavy301=true;d.heavyId301=id;}
 f8Cells301();f8Inspection301();
 // Every facility gate has a public-address unit physically attached to its lintel.
 for(const [id,d]of Object.entries(f6.gates)){if(d.cell301||id==='rear296')continue;const v=!!d.rot,h=d.y+d.sy/2+1.25,offset=d.blast298?.81:.36,wide=d.blast298?1.25:.95;
  const sides=['courtWest','courtSouth','dispatch','commandMain','commandNorth','arenaEntry','arenaExit','S3'].includes(id)?[-1,1]:[-1];
  for(const side of sides){const rot=v?(side<0?Math.PI/2:-Math.PI/2):(side<0?0:Math.PI);f8Speaker301(id+' / '+side,d.x+(v?side*offset:0),h,d.z+(v?0:side*offset),rot,wide,id.startsWith('S')?'containment':'facility');}
 }
 // Court columns and thermal crossbeams carry additional units aimed into open working areas.
 for(const side of [-1,1])for(const az of [-20,16])f8Speaker301('COURT '+side+' '+az,X297(side*24)+side*-.56,6.0,Z297(az),side<0?-Math.PI/2:Math.PI/2,1.25,'court');
 for(const az of [48,88])for(const ax of [-16,22])f8Speaker301('THERMAL '+ax+' '+az,X297(ax),7.0,Z297(az)+(az===48?.42:-.42),az===48?Math.PI:0,1.25,'thermal');
 f8.contentStats301={speakers:f8.pa301.length,cells:f8.cells301.length,objects:objects.filter(o=>o.content301).length,statueMeshes:objects.filter(o=>o.statue301).length,statueCover:objects.filter(o=>o.statueSolid301).length};
}
