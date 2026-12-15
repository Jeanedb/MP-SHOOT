const F8_BLAST298=new Set(['courtWest','courtSouth','dispatch','commandMain','commandNorth','S1','S2','S3','S4','S5','S6','arenaEntry','arenaExit','rear296']);
function f8PartitionRoof298(axis,p,lo,hi){const hs=[];for(let q=lo+.15;q<hi;q+=1){for(const side of [-.2,.2]){const r=f8Room294(axis==='v'?p+side:q,axis==='v'?q:p+side);if(r)hs.push(r[5]);}}return hs.length?{min:Math.min(...hs),max:Math.max(...hs)}:{min:0,max:0};}
const gateBefore298=f8Gate294;f8Gate294=(id,axis,p,lo,hi,mid,w,label,locked=false,opened=true,base=0,h=5.4,roof=8)=>{const blast=F8_BLAST298.has(id),top=f8PartitionRoof298(axis,p,lo,hi);roof=Math.max(roof,top.max);if(blast){h=id==='S3'?10:id==='rear296'?12:id.startsWith('S')?12:Math.max(10,h);if(['S1','S2','S5','S6'].includes(id))w=Math.min(hi-lo-.8,7);if(id==='S4')w=9;}if(!id.match(/^S[1-6]$/)&&id!=='rear296')opened=false;const d=gateBefore298(id,axis,p,lo,hi,mid,w,label,locked,opened,base,h,roof);d.blast298=blast;d.defaultClosed298=!blast;d.roof298=roof;return d;};
const wallBefore298=f8Wall294;f8Wall294=(axis,p,lo,hi,base=0,top=6.2,open=[])=>{if(base===0&&top>=6){const actual=f8PartitionRoof298(axis,p,lo,hi);if(top<actual.min-.01)top=actual.max;}return wallBefore298(axis,p,lo,hi,base,top,open);};
const doorPoseBefore298=doorBox;doorBox=d=>{const o=doorPoseBefore298(d);if(activeLevel!==8||!d.f8Gate)return o;return {...o,t:d.blast298?f8EntranceArt298().leaf:f7AtmosphereArt290().door,tint:d.blast298?[1,.92,.76,1]:[.91,.91,.86,1]};};
function f8DoorDress298(){const a=f7Art277(),steel=detachmentUpgradeAssets().steel;
 for(const part of f8.doorHardware||[]){const i=objects.indexOf(part.o);if(i>=0)objects.splice(i,1);}f8.doorHardware=[];
 for(const [id,d]of Object.entries(f6.gates)){if(!d.f8Gate||!d.blast298)continue;const v=!!d.rot,w=d.openingWidth,base=d.y-d.sy/2,H=d.sy;
  const B=(u,y,face,sw,sh,sd,t=steel,c=[.27,.32,.32,1],solid=false,moving=false)=>{const o=f8Box294(d.x+(v?face:u),y,d.z+(v?u:face),v?sd:sw,sh,v?sw:sd,t,c,solid);if(moving){o.f5Moving=true;o.polishNoCollision159=true;f8.doorHardware.push({d,o,y});}return o;};
  for(const side of [-1,1]){B(side*(w/2+.46),base+H/2,0,.85,H+.6,1.35,steel,[.15,.19,.2,1],true);for(const face of [-.76,.76]){B(side*(w/2+.20),base+H/2,face,.08,H,.08,a.brass,[.78,.61,.29,1]);for(const h of [.2,H-.2])B(side*(w/2+.46),base+h,face,1.2,.35,.2,steel,[.46,.48,.43,1]);for(const h of [.8,H*.32,H*.58,H*.86])B(side*(w/2-.15),base+h,face,.8,.22,.36,a.brass,[.8,.59,.25,1],false,true);}}
  for(const face of [-.55,.55])for(const k of [.26,.58])B(0,base+H*k,face,w-.2,.18,.22,steel,[.50,.54,.51,1],false,true);
  B(0,base+H+.35,0,w+2.2,.7,1.7,steel,[.34,.39,.38,1],true);B(0,base+H+1.4,0,w+2.0,1.4,1.45,steel,[.11,.15,.16,1]);
  for(const side of [-1,1]){const o=B(side*(w/2+.47),base+1.65,-.78,.52,.19,.08,f8Art294().plain,[.8,.3,.05,1]);o.f5Moving=true;f8.beacons.push({d,o});}
  // Bake each moving leaf's bolts/bars into two local draw meshes. Movement stays tied to d.open.
  const parts=f8.doorHardware.filter(p=>p.d===d),groups=new Map();
  for(const p of parts){const key=p.o.t===a.brass?'brass':'steel';let g=groups.get(key);if(!g){g={data:[],t:p.o.t,tint:p.o.tint};groups.set(key,g);}const o=p.o,src=(o.mesh||cube).data;for(let i=0;i<src.length;i+=8)g.data.push(o.x+src[i]*o.sx,o.y+src[i+1]*o.sy,o.z+src[i+2]*o.sz,src[i+3],src[i+4],src[i+5],src[i+6],src[i+7]);objects.splice(objects.indexOf(o),1);}
  f8.doorHardware=f8.doorHardware.filter(p=>p.d!==d);for(const g of groups.values()){const o=f6Mesh257(g.data,g.t,g.tint);o.f5Moving=true;o.polishNoCollision159=true;f8.doorHardware.push({d,o,y:0});}

 }
 // Fill the old seven-metre secret headers up to their raised room ceilings.
 for(const [axis,p,mid,w]of [['v',X297(-72),Z297(-74),2.6],['h',52,150,2.5]]){const top=f8PartitionRoof298(axis,p,mid-w/2,mid+w/2).max;if(top>7)f8Box294(axis==='v'?p:mid,(top+7)/2,axis==='v'?mid:p,axis==='v'?.26:w,top-7,axis==='v'?w:.26,undefined,undefined,true);}
}
