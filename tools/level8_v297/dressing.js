function f8Dress297(){const a=f8Art294(),m=detachmentUpgradeAssets(),g=f7Art277(),plain=a.plain,paper=f6Assets256().paper;
 const cloth=f8Cloth297();
 const B=(x,y,z,w,h,d,t=m.steel,c=[.46,.5,.5,1],solid=false,em=0)=>f8Box294(X297(x),y,Z297(z),w*.8,h,d*.8,t,c,solid,em);
 const S=(x,y,z,text,axis='h',w=8,h=1)=>f6Sign256(X297(x),y,Z297(z),text,axis,w*.8,h);
 const cyl=(x,y,z,w,h,d,t=m.steel,c=[.53,.56,.54,1],axis='y')=>{const o=B(x,y,z,w,h,d,t,c);o.mesh=axis==='y'?m.cylY:m.cylZ;return o;};
 const desk=(x,z,w=5)=>{B(x,1.06,z,w,.16,2.2,g.floor,[.39,.31,.23,1],true);for(const dx of [-w*.4,w*.4])B(x+dx,.52,z,.22,1,.9,m.steel,[.22,.27,.27,1]);B(x-.8,1.48,z+.3,1.3,.72,.12,plain,[.06,.18,.2,1]);B(x+.8,1.18,z-.2,.65,.05,.85,paper,[.82,.78,.63,1]);chair(X297(x),Z297(z-2.3),[.27,.17,.2,1]);};
 const bunk=(x,z)=>{for(const y of [.6,1.9]){B(x,y,z,3,.18,4.8,m.steel,[.19,.24,.25,1],true);B(x,y+.15,z,2.8,.18,4.6,cloth,[.9,.93,.83,1]);B(x,y+.3,z+1.55,2.4,.28,.95,plain,[.79,.76,.65,1]);}for(const dx of [-1.35,1.35])for(const dz of [-2.2,2.2])B(x+dx,1.2,z+dz,.13,2.4,.13,m.steel,[.35,.39,.38,1]);};
 const locker=(x,z)=>{B(x,1.3,z,2,2.6,.75,g.steel,[.47,.52,.45,1],true);B(x+.58,1.4,z-.42,.12,.42,.08,g.brass,[.75,.62,.36,1]);};
 const shelves=(x,z,w=7)=>{B(x,1.65,z,w,3.3,1.1,m.steel,[.25,.3,.3,1],true);for(const y of [.45,1.25,2.05,2.85]){B(x,y,z-.14,w+.1,.1,1.25,g.brass,[.54,.45,.26,1]);for(let j=0;j<Math.floor(w);j++)B(x-w/2+.6+j,y+.28,z-.3,.65,.48,.64,paper,[.46+j%3*.1,.38+j%2*.12,.29,1]);}};
 const rail=(axis,p,lo,hi,height=()=>0,gaps=[])=>{let spans=[[lo,hi]];for(const [a,b]of gaps)spans=spans.flatMap(([x,y])=>[[x,Math.min(y,a)],[Math.max(x,b),y]].filter(([u,v])=>v>u));for(const [a,b]of spans){for(let q=a;q<b;q+=4){const e=Math.min(b,q+4),x=axis==='v'?p:(q+e)/2,z=axis==='v'?(q+e)/2:p,h=height(x,z);for(const dy of [.72,1.25])B(x,h+dy,z,axis==='v'?.17:e-q,.14,axis==='v'?e-q:.17,m.steel,dy>1?[.76,.6,.31,1]:[.37,.43,.42,1],true);const px=axis==='v'?p:q,pz=axis==='v'?q:p;B(px,height(px,pz)+.65,pz,.2,1.3,.2,m.steel,[.49,.5,.43,1],true);}}};
 // Match finish to room function rather than washing the whole facility in one material.
 for(const o of objects){if(!o.f8||o.t!==a.wall||!o.solid||o.sy<3)continue;const room=f8Room294(o.x,o.z)?.[0]||'';if(/barracks|Washroom|Casualty|Kit examination|Property|Personnel archive|Movement registry/.test(room)){o.t=a.safe;o.tint=[.82,.86,.77,1];}if(/Thermal|Pump|Maintenance/.test(room)){o.t=fp115Assets().concrete;o.tint=[.61,.59,.53,1];o.fp112Material=3;}}
 // Adjudication Court is a landmark seen from three approaches and a real upper gallery.
 for(const x of [-24,24])for(const z of [-20,16]){B(x,8,z,1.2,16,1.2,g.brass,[.66,.48,.24,1],true);for(const y of [.5,5.5,11.5,15.5])B(x,y,z,1.7,.28,1.7,m.steel,[.52,.47,.34,1]);}
 for(const z of [-27.6,23.6]){B(0,12.6,z,53,.35,.24,g.brass,[.78,.61,.3,1]);B(0,14.3,z,53,.15,.24,g.brass,[.59,.47,.28,1]);}
 B(0,.45,2,11,.9,8,m.steel,[.3,.32,.3,1],true);B(0,1.1,3,8,1.25,3,g.floor,[.41,.3,.22,1],true);B(0,4.3,5,1.1,6.5,1.1,g.brass,[.62,.46,.22,1],true);S(0,7.2,5.6,'MP / ADJUDICATION|MOVEMENT IS A PRIVILEGE','h',12,4.6);
 for(const x of [-18,18])for(const z of [-12,11]){B(x,.48,z,7,.32,2,g.floor,[.28,.24,.2,1],true);B(x,.25,z,1,.5,1,m.steel);}
 for(const x of [-20,20])B(x,.025,0,.12,.035,43,plain,[.7,.55,.3,1]);for(const z of [-20,19])B(0,.025,z,40,.035,.12,plain,[.7,.55,.3,1]);
 for(const room of F8_ROOMS294.filter(r=>r[7]==='gallery297')){const x=(room[1]+room[3])/2,z=(room[2]+room[4])/2;f8Box294(x,1.4,z,room[3]-room[1],2.8,room[4]-room[2],g.wall,[.55,.5,.4,1],false);}
 for(const x of [-38,-28,28,38]){rail('v',x,-46.6,-34,(_,z)=>3*(z+48)/14);rail('v',x,-28,-15.5,(_,z)=>3*(-14-z)/14);}
 rail('h',-28,-28,28,()=>3);S(0,8.2,-27.8,'ADJUDICATION COURT|ORDER IS ABSOLUTE','h',32,2.2);S(0,4.6,-33.7,'INSPECTION GALLERY / +3 M|NORTH PERSONNEL ← → INNER COMMAND','h',35,.95);
 // Outer administration and occupied personnel rooms.
 for(const [x,z]of [[-89,7],[-66,-9],[-64,10],[-63,26],[-5,-71],[10,-48],[29,-63]])desk(x,z);
 for(const x of [-67,-57,-47])for(const z of [-61,-48])bunk(x,z);
 for(const x of [-68,-64,-60,-56,-52,-48,-44])locker(x,-39.5);
 shelves(-43,-81,15);shelves(-43,-70,15);shelves(-84,18,7);shelves(-84,31,7);shelves(-66,36,5);
 for(const x of [-69,-63]){B(x,.08,-79,3,.12,3.5,m.steel,[.32,.39,.39,1]);B(x,1.5,-80.5,.2,2.8,.2,m.steel);cyl(x,2.7,-80,1,.18,1,m.steel,[.61,.64,.59,1]);}B(-56,.9,-75,2.5,.2,5,paper,[.7,.75,.68,1],true);
 for(const z of [-56,-45]){B(-84,.65,z,5,.6,2.7,m.steel,[.37,.4,.39,1],true);B(-84,1,z,4.8,.2,2.5,plain,[.7,.75,.66,1]);}S(-89.7,2.6,-51,'CASUALTY|REPORT INJURIES BEFORE OCCURRENCE','v',11,1.2);
 for(const [x,z]of [[-31,-64],[-20,-64],[-19,-46]]){B(x,.45,z,6,.6,2.4,m.steel,[.28,.32,.31,1],true);B(x,.8,z,5.7,.12,2.2,cloth,[.8,.9,.8,1]);}
 S(-25,3.2,-67.7,'CORRECTIVE HOLDING|UNAUTHORIZED RESURRECTION PROHIBITED','h',23,1.3);S(2,5.5,-75.7,'MOVEMENT REGISTRY|NO PERSONNEL MOVEMENT WITHOUT A WARRANT','h',27,1.8);S(-72.3,3.7,-74,'RESERVE SERVICE PANEL|SHORTFALLS REMAIN REPORTABLE','v',6,.7);
 for(const x of [-5,10]){B(x,.95,-57,5,.16,2.6,g.floor,[.34,.28,.23,1],true);B(x+.7,1.1,-57,.8,.1,1,paper,[.83,.75,.6,1]);}S(37.7,3.4,-56,'WARRANT READING|READ BEFORE EXCEEDING YOUR AUTHORITY','v',17,1.2);
 // The thermal cistern is a second major vista, with multiple routes around real lava.
 B(4,-8.03,68,88,.12,52,f6Art265().lava,[1,.82,.54,1],false,1).fp112Material=10;
 rail('h',50,-28,36);rail('h',62,-28,36);rail('h',70,-28,36,()=>0,[[-5,5]]);rail('h',84,-28,36,()=>3);
 rail('v',-28,50,62);rail('v',36,50,62);rail('v',-28,70,84,(_,z)=>3*(z-70)/14);rail('v',36,70,84,(_,z)=>3*(z-70)/14);
 for(const x of [-5,5])B(x,.65,70,.25,1.3,.25,g.brass,[.8,.6,.27,1],true);B(0,.025,69.7,10,.04,.22,plain,[1,.55,.12,1],false,.4);
 for(const [x,z]of [[-16,56],[22,56],[-16,77],[22,77]]){cyl(x,-2.1,z,7,12,7,m.steel,[.33,.4,.4,1]);for(const y of [-6.8,-.5,3.5])cyl(x,y,z,7.6,.35,7.6,g.brass,[.67,.47,.21,1]);cyl(x,1.8,z-3.8,1.7,1.7,.18,m.gauge,[.87,.89,.78,1],'z');B(x,4.3,z,8,.6,8,m.steel,[.41,.45,.44,1]);}
 for(const z of [48,88]){B(4,7,z,84,.5,.7,m.steel,[.42,.47,.44,1]);for(const x of [-35,42])B(x,3.4,z,.6,7,.6,g.brass,[.65,.48,.24,1],true);}
 for(const x of [-32,40])for(const z of [54,78])B(x,-4,z,1.3,8,1.3,g.brass,[.6,.4,.2,1]);
 B(10,4.15,92,12,2.3,1.2,m.steel,[.35,.41,.4,1],true);for(const x of [6,9,12,15])cyl(x,4.7,91.3,1.1,1.1,.16,m.gauge,[.8,.85,.72,1],'z');S(10,6,93.7,'COMMAND PRESSURE MANIFOLD|INDEPENDENT THERMAL INTERLOCK','h',32,1.5);S(4,9,42.3,'THERMAL CISTERN|CENTRAL BRIDGE / PERIMETER GALLERIES','h',40,2);
 for(const x of [-64,-47]){desk(x,55,6);shelves(x,75,6);}for(const [x,z]of [[-60,65],[-50,70]]){cyl(x,1.3,z,3.2,2.6,3.2,m.steel,[.44,.48,.43,1]);B(x,2.7,z,3.6,.2,3.6,g.brass,[.65,.5,.27,1]);}S(-69.7,3.8,65,'THERMAL WORKSHOP|MAINTENANCE IS NOT OPTIONAL','v',20,1.4);S(55.7,4,45,'PUMP SERVICE RETURN|DISPATCH / COURT ↑','v',22,1.2);
 // Inner command is a substantial destination reached by two entrances.
 B(68,1.05,-26,12,1.5,8,m.steel,[.3,.34,.34,1],true);B(68,1.85,-26,11.8,.1,7.8,a.safe,[.27,.39,.34,1]);for(const dx of [-3,0,3])for(const dz of [-2,2])B(68+dx,2,-26+dz,1.3,.25,1,paper,[.75,.63,.4,1]);desk(91,-40,7);shelves(43,-62,6);shelves(43,-47,6);
 S(77,7.2,-43.7,'COMMAND STRATEGY|ALL PERSONNEL WILL MAINTAIN FORMATION','h',33,2.4);S(107.7,4.4,7,'SERGEANT MAJOR / INNER SECURITY|CONTAINMENT DETAIL ON STANDBY','v',8,1.3);
 for(const x of [82,88,94,100]){B(x,2.2,9.1,4,3.4,.7,m.steel,[.32,.38,.36,1],true);cyl(x,3,8.6,1,1,.16,m.gauge,[.86,.87,.73,1],'z');S(x,1.7,8.5,'SECURITY|PRESSURE / LIVE','h',3,.7);}
 // Directional signs belong on walls and gate headers, with both branches explicitly named.
 for(const [x,y,z,t,axis,w]of [[-97.7,3.6,0,'MOVEMENT CONTROL|PERSONNEL PROCESSING →','v',10],[-64,4.2,15.7,'KIT EXAMINATION / PROPERTY RETURNS','h',20],[-76.3,4,-25,'NORTH PERSONNEL ↑|BARRACKS / HOLDING / MOVEMENT REGISTRY','v',16],[27.7,6,15,'INNER COMMAND →|WARRANT + PRESSURE REQUIRED','v',16],[0,5,23.7,'THERMAL WORKS ↓|PRESSURE / WORKSHOP / SERVICE RETURN','h',35],[55.7,7,0,'COMMAND SEAL|WARRANT / THERMAL PRESSURE','v',12]])S(x,y,z,t,axis,w,1.3);
 for(const [x,z]of [[-52,-36],[-20,-24],[20,-24],[-36,37],[39,38]]){B(x,6,z,.3,12,.3,g.brass,[.6,.45,.24,1]);}
 // Physical shafts and low bases ground raised landings without adding false navigation obstacles.
 for(const room of F8_ROOMS294.filter(r=>['thermalDeck297','commandDeck297'].includes(r[7]))){const h=room[7]==='commandDeck297'?2:3;f8Box294((room[1]+room[3])/2,h-.3,(room[2]+room[4])/2,room[3]-room[1],.5,room[4]-room[2],m.steel,[.4,.43,.4,1],false);}
}

function f8Cloth297(){if(f8Cloth297.cache)return f8Cloth297.cache;return f8Cloth297.cache=tex(tc(128,q=>{q.fillStyle='#596553';q.fillRect(0,0,128,128);q.strokeStyle='#718069';q.lineWidth=1;for(let y=3;y<128;y+=4){q.beginPath();q.moveTo(0,y);q.lineTo(128,y);q.stroke();}q.strokeStyle='#303d31';q.lineWidth=3;q.strokeRect(4,4,120,120);}));}
