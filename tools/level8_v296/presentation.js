let chiefArt296=null;
function f8ChiefTexture296(e){
 if(chiefSheet296.ready){const q=e.sgt||{};const index=!e.alive?(performance.now()-(e.deathTime||0)<300?6:7):e.pain>0?5:q.mode==='charge'?4:q.mode==='tell'?q.attack==='zone'?3:4:e.state==='walk'?1+(e.walk||0):0;return chiefSheet296.frames[index];}

 if(!chiefArt296){chiefArt296={};for(const pose of ['idle','walk0','walk1','fire','pain','dead'])for(let dir=0;dir<8;dir++){
  const key=pose+dir;chiefArt296[key]=tex(tc(128,(q,n)=>{q.clearRect(0,0,n,n);const dead=pose==='dead',back=dir>=3&&dir<=5,side=dir===2||dir===6,bob=pose==='walk1'?2:0;if(dead){q.fillStyle='#1c1515';q.fillRect(16,105,96,17);q.fillStyle='#6b1521';q.fillRect(22,100,72,15);q.fillStyle='#c39a47';q.fillRect(88,105,17,10);return;}
   q.fillStyle='#101719';q.fillRect(37,87+bob,18,34-bob);q.fillRect(72,87-bob,18,34+bob);q.fillStyle='#06090b';q.fillRect(31,115,26,10);q.fillRect(70,115,27,10);
   const g=q.createLinearGradient(30,0,98,0);g.addColorStop(0,'#35141d');g.addColorStop(.4,pose==='pain'?'#bb7470':'#972635');g.addColorStop(.72,'#541821');g.addColorStop(1,'#211219');q.fillStyle=g;q.beginPath();q.moveTo(37,40+bob);q.lineTo(91,40+bob);q.lineTo(99,100);q.lineTo(29,100);q.closePath();q.fill();
   q.fillStyle='#b18b41';q.fillRect(33,39+bob,25,7);q.fillRect(71,39+bob,25,7);q.fillRect(60,42+bob,6,57-bob);q.fillRect(34,80,60,8);q.fillStyle='#e7cb7a';q.fillRect(59,80,11,10);
   q.fillStyle='#491924';q.fillRect(24,45+bob,12,38);q.fillRect(92,45+bob,12,38);q.fillStyle='#c6a27c';q.fillRect(25,78,11,11);q.fillRect(92,78,11,11);
   q.fillStyle='#1b1518';q.fillRect(side?48:43,15+bob,42,29);q.fillStyle=back?'#1b1518':'#a78b70';q.fillRect(side?59:48,23+bob,side?24:33,16);q.fillStyle='#d3ba91';if(!back)q.fillRect(side?67:51,25+bob,side?12:24,7);q.fillStyle='#151519';q.fillRect(42,8+bob,44,13);q.fillStyle='#80192a';q.fillRect(37,10+bob,52,8);q.fillStyle='#e3bb5c';q.fillRect(60,12+bob,8,8);
   if(!back){q.fillStyle='#f3b84d';q.fillRect(52,27+bob,5,3);q.fillRect(72,27+bob,5,3);q.fillStyle='#3a2021';q.fillRect(53,35+bob,24,3);q.fillStyle='#d5bb77';for(let i=0;i<3;i++)q.fillRect(44+i*8,52+bob,5,5);q.fillStyle='#f1d689';for(let j=0;j<3;j++){q.fillRect(80-j*2,58+j*4,6+j*4,2);}}
   else{q.fillStyle='#bb9a55';q.font='bold 11px monospace';q.fillText('ORDER',45,62);}
   // Ceremonial pace stick, metal ferrules and a restrained attack flare.
   q.fillStyle='#111719';q.fillRect(99,49,5,70);q.fillStyle='#d4b46b';q.fillRect(98,47,7,9);q.fillRect(98,111,7,8);if(pose==='fire'){q.fillStyle='#ffdc7e';q.fillRect(95,38,12,12);q.fillStyle='#fff2bd';q.fillRect(99,31,4,20);}
  }));
 }}const pose=!e.alive?'dead':e.pain>0?'pain':e.state==='fire'?'fire':e.state==='walk'?'walk'+(e.walk||0):'idle';return chiefArt296[pose+enemyViewDir(e)];
}
function f8Dress296(){
 const a=f7Art277(),m=detachmentUpgradeAssets(),plain=f8Art294().plain,steel=m.steel;
 const block=(x,y,z,w,h,d,t=steel,c=[.37,.4,.4,1],solid=false,em=0)=>f8Box294(x,y,z,w,h,d,t,c,solid,em);
 // Institutional pockets and exposed industrial concrete interrupt the ceremonial palette.
 for(const o of objects){if(o.t!==f8Art294().wall||!o.solid||Math.min(o.sx,o.sz)>.35||o.sy<3)continue;if(o.x>=108&&o.x<=160&&o.z<46){o.t=o.sy>17?f6CaveAssets257().rock:fp115Assets().concrete;o.tint=o.sy>17?[.50,.39,.31,1]:[.61,.63,.60,1];o.fp112Material=o.sy>17?8:3;}else if(o.x>=12&&o.x<=28&&o.z>=10||o.x>=142&&o.x<=158&&o.z>=52){o.t=f8Art294().safe;o.tint=[.85,.88,.82,1];}}
 // Gold structural bays, red panels and concrete returns provide continuity without a uniform wash.
 for(const [x0,x1,z0,z1,h]of [[8,28,-10,10,7],[58,90,-12,12,12],[90,108,-10,10,8],[128,152,-14,14,12],[174,208,42,80,18]]){
  for(const z of [z0+.2,z1-.2]){block((x0+x1)/2,h-.6,z,x1-x0,.4,.28,a.brass,[.8,.64,.32,1]);for(let x=x0+2;x<x1;x+=8){block(x,h/2,z,.32,h,.32,a.brass,[.76,.59,.28,1]);}}
 }
 // Ceiling lights have opaque backs and physical hangers; no luminous rear faces.
 for(const l of f6.lamps){const r=f8Room294(l.x,l.z),ceiling=r?.[5]||10;const y=l.o.y;block(l.x,(y+ceiling)/2,l.z,.07,Math.max(.05,ceiling-y),.07,steel,[.25,.29,.3,1]);}
 for(const [x,z]of [[13,-6],[24,6],[147,76]]){block(x,1.05,z,3.7,.08,1.3,a.floor,[.57,.52,.39,1]);block(x,1.52,z+.12,1.05,.74,.08,plain,[.08,.16,.19,1]);f6Sign256(x,1.52,z+.06,'MOVEMENT RECORD|AUTHORIZED: NO','h',.95,.6);block(x,1.11,z-.35,.8,.035,.25,steel,[.11,.14,.15,1]);block(x+1.1,1.13,z-.2,.45,.045,.6,f6Assets256().paper,[.8,.77,.63,1]);chair(x,z-1.25,[.27,.18,.2,1]);}
 for(const x of [15,25])for(const z of [16,23]){block(x,1.8,z+1.55,2.15,.25,.55,f6Assets256().paper,[.75,.73,.63,1]);for(const dx of [-.5,.5])block(x+dx,.12,z+2.35,.32,.24,.65,steel,[.08,.09,.10,1]);}
 for(const x of [14,18,22,26])block(x,1.4,11.5,2,2.8,.7,a.steel,[.52,.55,.48,1],true);
 // Hydraulic power banks: closed cylinders with collars, real pipes, gauge faces and cabinet skirts.
 for(const [x,z]of [[135,-8],[147,-8],[136,8]]){
  const cyl=block(x,4.3,z,2.8,5.2,2.8,steel,[.45,.5,.5,1]);cyl.mesh=m.cylY;
  for(const y of [2.0,6.5]){const o=block(x,y,z,3.15,.25,3.15,a.brass,[.7,.51,.24,1]);o.mesh=m.cylY;}
  for(const dx of [-1,1]){const o=block(x+dx,4.7,z-1.5,.24,4.2,.24,steel,[.62,.64,.59,1]);o.mesh=m.cylY;}
  const gauge=block(x,3.7,z-2.05,.9,.9,.12,m.gauge,[.9,.91,.83,1]);gauge.mesh=m.cylZ;
  f6Sign256(x,2.7,z-2.08,'HYDRAULIC PRESSURE|CONTAINMENT / 100%','h',2.6,.65);
 }
 // A genuine lower lava pool and constrained infernal ribs beneath the broad crossing.
 const lava=block(132,-8.03,32,56,.12,28,f6Art265().lava,[1,.83,.56,1],false,1);lava.fp112Material=10;
 for(const x of [112,124,140,156]){block(x,-4.5,42,1.2,7,1.2,a.brass,[.67,.43,.18,1]);for(const side of [-1,1])block(x+side*.9,-1.3,42,.7,2.5,.7,f6CaveAssets257().rock,[.54,.31,.24,1]);}
 const rock=[];for(const [cx,cz,len,r]of [[112,24,3.5,1.0],[121,42,4.1,1.2],[135,43,3.2,.9],[156,26,4.4,1.3],[145,23,3.1,.8]]){const tip=[cx+.2,15-len,cz-.1];for(let i=0;i<8;i++){const t=i*Math.PI/4,u=(i+1)*Math.PI/4;f5Tri207(rock,[cx+Math.cos(t)*r,15,cz+Math.sin(t)*r],[cx+Math.cos(u)*r,15,cz+Math.sin(u)*r],tip,[Math.cos((t+u)/2),-.2,Math.sin((t+u)/2)]);}}f6Mesh257(rock,f6CaveAssets257().rock,[.57,.47,.37,1]);
 // Readable unguarded spans are deliberate hazards; the rest of the broad bridge keeps rails.
 for(const o of objects)if(o.f8&&o.x>128&&o.x<136&&(Math.abs(o.z-30)<.12||Math.abs(o.z-36)<.12)&&o.y>4.1&&o.y<5.6){o.fpInvisiblePortal=true;o.solid=false;o.polishNoCollision159=true;}
 for(const x of [128,136])for(const z of [30,36])block(x,4.65,z,.25,1.3,.25,a.brass,[.8,.59,.25,1],true);
 for(const z of [30.15,35.85])block(132,4.025,z,8,.04,.18,plain,[1,.6,.13,1],false,.4);
 f6Sign256(148,3.3,13.55,'EMERGENCY CATWALK|LAVA BELOW / KEEP TO MARKED DECK','h',6,1.0);
 // Rigid leaf hardware follows the same full-height translation as the Level 7 blast doors.
 f8.doorHardware=[];f8.beacons=[];
 for(const d of Object.values(f6.gates).filter(d=>d.containment295||['arenaEntry','arenaExit'].includes(Object.keys(f6.gates).find(k=>f6.gates[k]===d)))){
  const v=!!d.rot,w=d.openingWidth,base=d.y-d.sy/2;
  for(const u of [.22,.5,.78]){const y=base+d.sy*u;const o=block(d.x+(v?-.29:0),y,d.z+(v?0:-.29),v?.12:w-.3,.15,v?w-.3:.12,steel,[.60,.62,.57,1]);o.f5Moving=true;f8.doorHardware.push({d,o,y});}
  const o=block(d.x+(v?-.45:0),base+d.sy+.1,d.z+(v?0:-.45),v?.12:1.2,.2,v?1.2:.12,plain,[.35,.75,.45,1],false,.5);o.f5Moving=true;f8.beacons.push({d,o});
 }
 for(const [type,x,z,tag]of [['weapon_c8',102,0,'CONTROL_C8'],['ammo_smg',104,0,'CONTROL_AMMO_A'],['ammo_smg',106,1,'CONTROL_AMMO_B'],['weapon_shotgun',147,62,'RECOVERY_SHOTGUN'],['ammo_smg',144,61,'RECOVERY_AMMO_A'],['ammo_smg',146,61,'RECOVERY_AMMO_B'],['ammo_smg',148,61,'RECOVERY_AMMO_C']])addGameplayPickup(type,x,z,{authored:true,tag:'F8_'+tag});
 for(const x of [180,202])for(const z of [50,70]){for(const y of [3,10,16])block(x,y,z,2.65,.3,2.65,a.brass,[.8,.64,.3,1]);block(x,7,z,2.5,2,2.5,a.wall,[.75,.7,.65,1]);}block(191,16.5,61,34,.5,1.0,a.brass,[.73,.55,.27,1]);
 // Distinct recovery and command spaces keep the aftermath quiet and ordered.
 for(const [x,z]of [[146,66.5],[154,66.5]]){block(x,1.2,z,2.5,2.4,.65,a.steel,[.43,.48,.43,1],true);f6Sign256(x,2.0,z-.36,'FIELD RESERVE|ISSUE WITHOUT PREJUDICE','h',2.3,.65);}
 f6Sign256(192,4.5,42.3,'THE FINAL INSPECTION|ORDER IS ABSOLUTE','h',15,2);
 f6Sign256(150,2.8,79.75,'ALL PERSONAL POSSESSIONS|REMAIN WITHIN THE DESIGNATED PENTAGRAM','h',12,1.3);
 f6Sign256(17,3.6,27.83,'RESERVE PANEL / BARRACKS INVENTORY|SHORTFALLS MUST BE REPORTED BEFORE DEATH','h',7,.9);
 for(const q of [[100,38,'RELAY RESERVE / PRESSURE CONFLICT'],[150,51.7,'MAINTENANCE PANEL / RESERVE ALLOCATION']])f6Sign256(q[0],q[0]===150?3.6:2.5,q[0]===150?51.83:q[1],q[2],'h',5,.6);
 // Cache all display states once; updates change a texture reference, never allocate per frame.
 f8.displayStates={normal:b1Label(['PERSONNEL: CPL BROCK T. MAGNUM','MOVEMENT AUTHORITY: REVOKED','THREAT CLASSIFICATION: ADMINISTRATIVE']),lock:b1Label(['TOTAL CONTAINMENT','SECTORS: CLOSURE PENDING','INCIDENT CLASSIFICATION: MINOR']),breach:b1Label(['CONTAINMENT BREACHED','OPERATIONAL STATUS: FULLY FUNCTIONAL','ADDITIONAL PAPERWORK REQUIRED']),dead:b1Label(['COMMAND AUTHORITY: NOT DETECTED','DISCIPLINARY CONTROL: OFFLINE','INCIDENT STATUS: CLOSED PENDING REVIEW'])};
}
const effectsBefore296=renderBlastEffects;renderBlastEffects=vp=>{effectsBefore296(vp);if(activeLevel!==8||!f8?.warning)return;const w=f8.warning,e=f8.sgt,zone=w.kind==='zone',dx=w.x-(e?.x||w.x),dz=w.z-(e?.z||w.z),len=Math.hypot(dx,dz),alpha=.28+.15*Math.sin(f8.clock*14),o={x:zone?w.x:(w.x+(e?.x||w.x))/2,y:groundHeight(w.x,w.z)+.055,z:zone?w.z:(w.z+(e?.z||w.z))/2,sx:zone?6.2:1.2,sy:.035,sz:zone?7.2:Math.max(2,len),rot:zone?0:Math.atan2(dx,dz),t:f8Art294().plain,tint:[1,.35,.04,alpha],em:.9};renderObj(o,vp);};
