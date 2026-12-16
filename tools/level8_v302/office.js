// Authored world coordinates. Static dressing only; existing mission/AI systems own gameplay.
function f8OfficePoint302(u,x,z){const c=Math.cos(u.rot),s=Math.sin(u.rot);return [u.x+c*x+s*z,u.z-s*x+c*z];}
function f8OfficeBox302(u,x,y,z,w,h,d,t,c,solid=false,tag='office302'){
 const [wx,wz]=f8OfficePoint302(u,x,z),o=f8Box301(wx,u.floor+y,wz,w,h,d,t,c,solid,.12,tag);o.rot=u.rot;if(solid)o.collisionRot=u.rot;o.office302=u.id;return o;
}
function f8OfficeLabel302(u,x,y,z,w,h,lines,kind='white'){
 const [wx,wz]=f8OfficePoint302(u,x,z),p=f8Plaque301(wx,u.floor+y,wz,w,h,lines,'h',kind);for(const o of [p.o,p.face]){o.rot=u.rot;o.office302=u.id;}return p;
}
function f8OfficeBounds302(u,kind){const [w,z0,z1]=kind==='desk'?[3.0,-.82,2.05]:kind==='counter'?[3.4,-.7,.7]:[.96,-.40,.40],pts=[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]].map(([x,z])=>f8OfficePoint302(u,x,z));return {x0:Math.min(...pts.map(p=>p[0])),x1:Math.max(...pts.map(p=>p[0])),z0:Math.min(...pts.map(p=>p[1])),z1:Math.max(...pts.map(p=>p[1]))};}
function f8OfficeFits302(u,kind){
 const b=f8OfficeBounds302(u,kind),margin=.10,hit=(x,z,ex,ez)=>b.x0<x+ex&&b.x1>x-ex&&b.z0<z+ez&&b.z1>z-ez;
 for(const x of [b.x0,b.x1])for(const z of [b.z0,b.z1]){const r=f8Room294(x,z),g=f8Floor295(x,z);if(!r||r[7]?.includes('Lava')||r[7]==='void'||Math.abs(g-u.floor)>.04)return 'floor';}
 for(const o of objects){if(!o.solid||o.fpInvisiblePortal&&o.type==='door')continue;if(o.y-o.sy/2>=u.floor+1.9||o.y+o.sy/2<=u.floor+.12)continue;const [w,d]=colliderExtent(o);if(hit(o.x,o.z,w/2+margin,d/2+margin))return 'solid';}
 for(const d of Object.values(f6.gates)){const v=!!d.rot,w=(d.openingWidth||Math.max(d.sx,d.sz))/2;if(hit(d.x,d.z,v?1.8:w+.65,v?w+.65:1.8))return 'door';}
 for(const p of Object.values(f6.controls))if(p&&Number.isFinite(p.x)&&Math.abs(f8Floor295(p.x,p.z)-u.floor)<.1&&hit(p.x,p.z,1.7,1.7))return 'control';
 for(const p of [...gameplayPickups,...ndi20s,...enemies])if(Number.isFinite(p.x)&&Number.isFinite(p.z)&&Math.abs(f8Floor295(p.x,p.z)-u.floor)<.1&&hit(p.x,p.z,.85,.85))return 'spawn/pickup';
 return null;
}
function f8OfficePaper302(u,x,y,z,variant=0){const a=f8Art301(),paper=f6Assets256().paper,B=(...p)=>f8OfficeBox302(u,...p);B(x,y,z,.46,.055,.61,a.plain,[.69,.65,.52,1]);B(x,y+.037,z,.45,.018,.60,paper,[.96,.92,.78,1]);B(x,y+.05,z-.17,.32,.008,.045,a.plain,variant?[.45,.08,.10,1]:[.22,.29,.27,1]);for(let i=0;i<4;i++)B(x,y+.05,z-.03+i*.075,.32-i%2*.06,.008,.012,a.plain,[.34,.38,.33,1]);}
function f8FilingCabinet302(u){const a=f8Art301(),B=(...p)=>f8OfficeBox302(u,...p),body=[.32,.39,.35,1];
 B(0,.99,0,.90,1.98,.70,a.plain,body,true);B(0,.055,0,.94,.11,.73,a.plain,[.10,.14,.13,1]);B(0,2.00,0,.94,.07,.74,a.brass,[.64,.54,.31,1]);
 for(let i=0;i<4;i++){const y=.32+i*.47;B(0,y,-.365,.80,.435,.04,a.plain,[.42,.46,.37,1]);B(0,y-.055,-.402,.27,.045,.07,a.brass,F8_FINISH301.gold);B(0,y+.085,-.393,.29,.11,.025,a.plain,[.85,.80,.60,1]);B(-.04,y+.085,-.409,.18,.025,.012,a.plain,[.21,.25,.21,1]);}
 // A shared section label lets native static batching combine whole cabinet rows.
 f8OfficeLabel302(u,0,1.84,-.405,.63,.16,[u.label.replace(/ \d\d$/,'')],'white');
 // Immaculate stacked archive cartons, seals and a small index tab on each box.
 if(u.top){for(let i=0;i<2;i++){B(0,2.18+i*.30,.015,.67,.27,.56,a.plain,[.55-i*.05,.45-i*.02,.27,1]);B(0,2.29+i*.30,.015,.71,.055,.60,a.plain,[.64,.54,.35,1]);B(0,2.18+i*.30,-.278,.23,.10,.018,a.plain,[.88,.83,.66,1]);}}
}
function f8OfficeDesk302(u){const a=f8Art301(),B=(...p)=>f8OfficeBox302(u,...p),wood=[.34,.22,.14,1],dark=[.11,.16,.16,1];
 B(0,1.04,0,2.9,.15,1.42,a.plain,wood,true);for(const x of [-1.18,1.18])B(x,.48,0,.18,.96,1.12,a.plain,dark,true);B(0,.63,-.48,2.40,.68,.08,a.plain,[.20,.25,.23,1]);
 B(.92,.51,0,.64,.95,1.15,a.plain,[.30,.35,.30,1],true);for(const y of [.24,.53,.82]){B(.92,y,.585,.57,.25,.035,a.plain,[.40,.43,.35,1]);B(.92,y,.62,.20,.035,.055,a.brass,F8_FINISH301.gold);}
 // CRT, keyboard, desk lamp, stamp and layered in/out trays.
 B(-.35,1.16,-.25,.50,.10,.32,a.plain,dark);B(-.35,1.46,-.28,.85,.58,.30,a.plain,dark);B(-.35,1.46,-.112,.71,.43,.035,a.plain,[.16,.40,.34,1]);
 for(let i=0;i<5;i++)B(-.40,1.59-i*.055,-.09,.46-i%2*.13,.013,.008,a.plain,[.64,.78,.52,1]);
 B(-.35,1.14,.35,.90,.07,.28,a.plain,[.39,.43,.36,1]);for(let j=0;j<3;j++)for(let i=0;i<8;i++)B(-.69+i*.095,1.182,.27+j*.071,.066,.015,.045,a.plain,[.72,.73,.59,1]);
 for(const y of [1.15,1.36]){B(.82,y,-.25,.70,.045,.50,a.plain,dark);for(const side of [-1,1])B(.82+side*.34,y+.065,-.25,.025,.15,.5,a.brass,[.57,.50,.30,1]);}f8OfficePaper302(u,.82,1.40,-.25,1);f8OfficePaper302(u,-1.03,1.14,.10);
 B(.43,1.17,.49,.18,.10,.18,a.plain,[.12,.13,.12,1]);B(.43,1.28,.49,.08,.18,.08,a.plain,[.37,.09,.09,1]);B(-1.12,1.13,-.43,.25,.07,.25,a.brass,F8_FINISH301.gold);B(-1.12,1.40,-.43,.045,.52,.045,a.brass,F8_FINISH301.bronze);B(-1.12,1.68,-.40,.44,.12,.24,a.plain,[.27,.36,.28,1]);
 // A tucked chair with an unmistakable padded seat and back, outside the main aisle.
 B(0,.54,1.43,.74,.16,.68,a.plain,[.22,.065,.085,1],true);B(0,1.02,1.72,.76,.85,.13,a.plain,[.22,.065,.085,1],true);for(const x of [-.28,.28])for(const z of [1.18,1.68])B(x,.25,z,.07,.5,.07,a.plain,dark);
 f8OfficeLabel302(u,-.55,.73,-.535,1.15,.27,[u.label],'brass');
}
function f8OfficeCounter302(u){const a=f8Art301(),B=(...p)=>f8OfficeBox302(u,...p);B(0,.65,0,3.2,1.30,1.1,a.plain,[.26,.31,.29,1],true);B(0,1.34,0,3.4,.12,1.4,a.plain,[.36,.24,.16,1]);for(const x of [-1.4,1.4])B(x,.65,-.565,.05,1.2,.035,a.brass,F8_FINISH301.bronze);f8OfficeLabel302(u,0,.83,-.58,2.3,.48,[u.label],'brass');for(const x of [-.95,.2,1.0])f8OfficePaper302(u,x,1.45,0,x>0?1:0);}
function f8Bureaucracy302(){
 f8.office302=[];f8.officeSkipped302=[];let id=0;
 const place=(kind,x,z,rot,label,top=false)=>{const u={id:'admin302-'+(++id),kind,x,z,rot,label,top,floor:f8Floor295(x,z)},reason=f8OfficeFits302(u,kind);if(reason){f8.officeSkipped302.push({...u,reason});return;}f8.office302.push(u);if(kind==='cabinet')f8FilingCabinet302(u);else if(kind==='counter')f8OfficeCounter302(u);else f8OfficeDesk302(u);};
 const row=(x,z,n,rot,label)=>{for(let i=0;i<n;i++)place('cabinet',x+Math.cos(rot)*i*1.04,z-Math.sin(rot)*i*1.04,rot,label+' '+String(i+1).padStart(2,'0'),i%3===0);};
 // Public-facing counters give paperwork the same absurd importance as security.
 place('counter',7.8,16.7,0,'MOVEMENT REQUESTS');place('counter',37.8,16.7,0,'APPEALS / DENIED');
 row(10.5,-21.77,8,Math.PI,'COURT RECORD');row(42,-21.77,7,Math.PI,'INFRACTIONS');
 row(-38.45,4.5,6,-Math.PI/2,'INTAKE');place('desk',-23.3,8.5,0,'INTAKE CLERK');
 row(-20.85,-63,5,-Math.PI/2,'PERSONNEL');row(-3.15,-57,5,Math.PI/2,'DUPLICATES');place('desk',-7.2,-61.8,0,'ARCHIVE CLERK');
 row(23,-60.1,8,Math.PI,'MOVEMENT');place('desk',18.2,-42.2,0,'FORM 08-B');place('desk',31.2,-57.3,0,'WARRANT AUDIT');
 row(49,-53.7,10,Math.PI,'READ / SIGN');
 row(52.75,-48,7,-Math.PI/2,'ORDERS');row(67.25,-44,6,Math.PI/2,'SUPERSEDED');place('desk',62,-47,0,'ORDER REVIEW');
 row(65.65,16,8,Math.PI/2,'DISPATCH');place('desk',48,15.8,0,'DISPATCH CLERK');place('desk',60.4,9,Math.PI/2,'RETURN TO SENDER');
 row(79,-8.85,10,Math.PI,'COMMAND');place('desk',78,6.8,0,'AUTHORITY CHECK');
 place('desk',89.4,-13.5,0,'STRATEGY / FILE COPY');place('desk',97.5,-20.5,Math.PI/2,'ROSTER CONTROL');row(99.25,-26.6,5,Math.PI/2,'PLANS');
 place('desk',92,-6.2,Math.PI,'SECURITY RECORD');row(107.25,-5.2,3,Math.PI/2,'INCIDENTS');row(107.25,7.9,3,Math.PI/2,'CORRECTIONS');
 row(142.75,57,4,-Math.PI/2,'CASUALTY FORMS');row(142.75,72,6,-Math.PI/2,'COMMENDATIONS');
 // Status and predictable authored descriptors are retained for checkpoint/navigation audits.
 f8.officeStats302={desks:f8.office302.filter(u=>u.kind==='desk').length,cabinets:f8.office302.filter(u=>u.kind==='cabinet').length,counters:f8.office302.filter(u=>u.kind==='counter').length,skipped:f8.officeSkipped302.length};
}
