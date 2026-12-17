const F8_CHUTE305={x0:221.5,x1:226.5,z0:58.2,z1:61.8,bed:-34,entryX:221.85,leverX:219.2,leverZ:56.95};
function f8TransferCut305(t,ys,tex){
 const c=F8_CHUTE305,x0=Math.max(t.x0,c.x0),x1=Math.min(t.x1,c.x1),z0=Math.max(t.z0,c.z0),z1=Math.min(t.z1,c.z1);
 if(x1<=x0||z1<=z0||Math.max(...ys)-Math.min(...ys)>.001)return false;
 const pieces=[[t.x0,t.x1,t.z0,z0],[t.x0,t.x1,z1,t.z1],[t.x0,x0,z0,z1],[x1,t.x1,z0,z1]];
 for(const [a,b,d,e]of pieces)if(b-a>1e-6&&e-d>1e-6){const o=f8Box294((a+b)/2,ys[0]-.12,(d+e)/2,b-a,.24,e-d,tex,[.82,.85,.83,1]);o.fp112Material=1;o.transferFloor305=true;f6Ray261({...o});}
 (f8.transferCuts305??=[]).push({x0,x1,z0,z1});return true;
}
function f8TransferControl305(){
 const c=F8_CHUTE305,p={type:'f8control',id:'f8_exit',x:c.leverX,y:1.45,z:c.leverZ,label:'PULL MANUAL RELEASE / TRANSFER CHUTE',used:false};
 f6.controls.exit=p;worldInteractables.push(p);
}
function f8TransferBuild305(){
 const c=F8_CHUTE305,a=f8Art301(),B=(x,y,z,w,h,d,t=a.plain,color=F8_FINISH301.steel,solid=false,em=.1)=>{const o=f8Box301(x,y,z,w,h,d,t,color,solid,em,'transfer305');o.transfer305=true;return o;};
 const q=f8.transfer305={lids:[],bolts:[],lever:[],lamps:[],victorySeen:false,arrived:false};f8.reassignment305={released:false,open:0};
 // Polished inspection station around a real opening in the native floor/ray tiles.
 for(const z of [52.2,67.8]){B(220,1.4,z,15,2.8,.10,a.brass,F8_FINISH301.brass);B(220,2.85,z,15,.08,.14,a.bronze,F8_FINISH301.bronze);}
 f8Plaque301(216.3,4.2,52.16,7.4,2.8,['MOVEMENT RESTRICTION','REMAINS IN FORCE','APPEALS TO THE SERGEANT MAJOR','IN PERSON'],'h');
 f8Plaque301(227.78,7.0,60,12.0,3.0,['DOWNWARD REASSIGNMENT','UNSATISFACTORY PERSONNEL TRANSFER','RETURN ROUTE: NOT PROVIDED'],'v');
 f8Plaque301(220.5,3.7,67.72,10.8,1.8,['THIS IS A ONE-WAY','DEVELOPMENT OPPORTUNITY'],'h');
 f8Plaque301(219.2,2.85,55.98,3.8,1.0,['MANUAL RELEASE','PULL TO OVERRIDE'],'h','white');
 B(c.leverX,1.10,56.0,1.5,2.2,.55,a.plain,[.20,.25,.24,1],true);
 for(const x of [c.leverX-.47,c.leverX+.47])B(x,1.45,56.32,.11,1.1,.11,a.brass,F8_FINISH301.gold);
 for(const [x,y,z,w,h,d]of [[c.leverX,1.72,56.43,1.10,.19,.22],[c.leverX,1.48,56.43,.16,.47,.16]]){const o=B(x,y,z,w,h,d,a.plain,[.66,.09,.035,1],false,.2);o.f5Moving=true;q.lever.push({o,y});}
 const screen=B(c.leverX,2.20,56.33,1.2,.37,.035,f8LabelTex301(['RELEASE RETAINED'],'dark'),[1,1,1,1],false,.65);screen.f5Moving=true;f6.controls.exit.screen=screen;q.screen=screen;
 q.textures=[f8LabelTex301(['RELEASE RETAINED'],'dark'),f8LabelTex301(['BOLTS RETRACTING'],'dark'),f8LabelTex301(['CHUTE OPEN'],'dark')];
 // Guide rails leave a generous west approach and the north ID aisle clear.
 for(const z of [57.90,62.10]){for(const h of [.30,.88,1.25])B(224,h,z,6.1,.10,.12,h>1?a.brass:a.plain,h>1?F8_FINISH301.gold:F8_FINISH301.steel,h===.88);for(const x of [221.0,224,227.0])B(x,.66,z,.13,1.32,.13,a.bronze,F8_FINISH301.bronze,true);}
 for(const x of [c.x0-.13,c.x1+.13])B(x,-.06,60,.26,.25,3.85,a.brass,F8_FINISH301.bronze);
 for(const z of [c.z0-.13,c.z1+.13])B(224,-.06,z,5.45,.25,.26,a.brass,F8_FINISH301.bronze);
 for(const side of [-1,1]){
  const z=60+side*.9,o=B(224,.015,z,5,.18,1.8,detachmentUpgradeAssets().steel,[.47,.49,.40,1],true);o.f5Moving=true;o.transferLid305=true;q.lids.push({o,z,side});
  for(const x of [222,223,224,225,226]){const trim=B(x,.12,z,.10,.04,1.66,a.brass,F8_FINISH301.gold);trim.f5Moving=true;q.lids.push({o:trim,z,side});}
 }
 for(const z of [58.05,61.95])for(const x of [222.0,225.8]){const o=B(x,.20,z,.70,.26,.20,a.bronze,F8_FINISH301.bronze);o.f5Moving=true;q.bolts.push({o,x,z,side:z<60?-1:1});}
 for(const z of [58.0,62.0]){const o=B(221.05,1.0,z,.16,.25,.16,a.plain,[.9,.12,.035,1],false,1.2);o.f5Moving=true;q.lamps.push(o);}
 // Recessed chute walls, bronze rings and red lamps continue below the floor.
 for(const x of [c.x0-.12,c.x1+.12])B(x,c.bed/2,60,.24,-c.bed,3.85,detachmentUpgradeAssets().steel,[.20,.23,.21,1],true,.12);
 for(const z of [c.z0-.12,c.z1+.12])B(224,c.bed/2,z,5.25,-c.bed,.24,detachmentUpgradeAssets().steel,[.20,.23,.21,1],true,.12);
 B(224,c.bed-.12,60,5.25,.24,3.85,a.plain,[.035,.04,.04,1],true);
 for(let y=-2;y>c.bed;y-=4){
  for(const x of [c.x0+.05,c.x1-.05])B(x,y,60,.12,.16,3.55,a.bronze,[.42,.31,.19,1]);
  for(const z of [c.z0+.05,c.z1-.05])B(224,y,z,4.9,.16,.12,a.bronze,[.42,.31,.19,1]);
  B(c.x1-.14,y-.6,60,.07,.16,2.5,a.plain,[1,.085,.025,1],false,1.5);
 }
 const pipes=f8Group301('transfer305-pipes',a.brass,F8_FINISH301.bronze,.12);
 for(const x of [c.x0+.23,c.x1-.23])for(const z of [c.z0+.23,c.z1-.23])f8Tube301(pipes.data,[[x,-.1,z],[x,c.bed,z]],.07);f8Commit301(pipes);
 // An east-wall document counter keeps the ID aisle deliberately accessible.
 B(225.1,.82,53.2,3.6,1.64,.70,a.plain,[.26,.29,.24,1],true);B(225.1,1.69,53.2,3.85,.12,.86,a.brass,F8_FINISH301.brass);
 for(const x of [224.3,225,225.7])B(x,1.8,53.2,.52,.12,.46,a.plain,[.74,.69,.49,1]);
 f8Plaque301(225.1,1.1,53.58,2.8,.45,['TRANSFER / VOLUNTARY BY DEFAULT'],'h');
 // Inspection footprints and a clear floor line direct the final deliberate step.
 for(const z of [59.5,60.5])B(219.9,.025,z,1.0,.025,.28,a.plain,[.80,.65,.26,1]);
 B(220.8,.026,60,.12,.025,2.7,a.plain,[.90,.70,.25,1]);
 f6Lamp256(217,60,7.2,2.8);f6Lamp256(224,55.5,7.2,2.0);
 f8TransferPose305();
}
function f8TransferPose305(){
 const q=f8?.transfer305,s=f8?.reassignment305;if(!q||!s)return;
 const u=Math.max(0,Math.min(1,s.open)),ease=u*u*(3-2*u);
 for(const p of q.lids)p.o.z=p.z+p.side*2.05*ease;
 for(const p of q.bolts)p.o.z=p.z+p.side*.60*Math.min(1,u*4);
 for(const p of q.lever)p.o.y=p.y-(s.released?.52:0);
 for(const o of q.lamps){o.tint=u>=1?[.2,.95,.40,1]:[.95,.12,.035,1];o.em=s.released&&u<1?.75+.35*Math.sin(f8.clock*8):.9;}
 q.screen.t=q.textures[u>=1?2:s.released?1:0];
 f6.controls.exit.used=s.released;f6.controls.exit.label=s.released?'CHUTE RELEASED / STEP INTO THE SHAFT':'PULL MANUAL RELEASE / TRANSFER CHUTE';
}
