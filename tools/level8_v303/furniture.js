function f8QueueFurniture303(kind,x,z,w){f8.legacyFurniture303.push({kind,x:X297(x),z:Z297(z),w:w*.8,ax:x,az:z});}
function f8Box303(x,y,z,w,h,d,t=f8Art301().plain,c=F8_FINISH301.steel,solid=false,tag='detail',em=.16){
 const o=f8Box301(x,y,z,w,h,d,t,c,solid,em,'v303-'+tag);o.detail303=tag;return o;
}
function f8Shelf303(u){
 const a=f8Art301(),B=(...args)=>f8OfficeBox302(u,...args),w=u.w;
 // Actual open bays: the solid back is on the wall side, not across the aisle face.
 B(0,1.65,.43,w,3.3,.10,a.plain,[.23,.29,.27,1],true,'archive-back303');
 for(const side of [-1,1])B(side*(w/2-.045),1.65,0,.09,3.3,.90,a.plain,[.31,.36,.31,1],true,'archive-post303');
 for(const y of [.12,.9,1.68,2.46,3.24])B(0,y,0,w,.09,.94,a.plain,[.37,.40,.32,1],true,'archive-shelf303');
 const n=Math.max(2,Math.floor((w-.2)/.72)),step=(w-.26)/n;
 for(let j=0;j<4;j++)for(let i=0;i<n;i++){
  const x=-w/2+.13+step*(i+.5),y=.45+j*.78;
  B(x,y,-.02,step-.07,.53,.70,a.plain,i%2?[.45,.36,.23,1]:[.37,.39,.27,1],true,'archive-carton303');
  B(x,y+.24,-.02,step-.03,.07,.74,a.plain,[.58,.49,.31,1],false,'archive-carton-lid303');
  B(x,y,-.382,.29,.12,.015,a.plain,[.83,.79,.62,1],false,'archive-index303');
  B(x,y,-.394,.18,.025,.012,a.plain,[.24,.31,.25,1],false,'archive-index-line303');
 }
 f8OfficeLabel302(u,0,3.53,-.02,Math.min(w,3.6),.40,['RECORDS / RETAIN INDEFINITELY']);
}
function f8Locker303(x,z,n){
 const u={id:'locker303-'+n,x,z,rot:-Math.PI/2,floor:0},a=f8Art301(),B=(...args)=>f8OfficeBox302(u,...args);
 B(0,1.32,0,1.03,2.64,.63,a.plain,[.29,.36,.31,1],true,'locker-body303');
 B(0,1.34,-.33,.93,2.43,.045,a.plain,[.39,.44,.34,1]);
 B(.29,1.28,-.38,.08,.33,.06,a.brass,F8_FINISH301.gold);
 for(const y of [2.13,2.23,2.33])B(0,y,-.365,.56,.03,.012,a.plain,[.12,.18,.15,1]);
 f8OfficeLabel302(u,0,1.84,-.37,.60,.23,['LOCKER '+String(n).padStart(2,'0')]);
 f8.legacyPlaced303.push({...u,kind:'locker'});
}
function f8PlaceFurniture303(){
 f8.legacyPlaced303=[];
 for(const [i,q]of f8.legacyFurniture303.entries()){
  let {x,z}=q,rot=0;
  if(q.kind==='desk'){
   if(q.ax===-89){x=-44.8;z=6.7;}
   else if(q.az< -60||q.az===55)rot=Math.PI;
   const u={id:'desk303-'+i,kind:'desk',x,z,rot,floor:f8Floor295(x,z),label:q.ax===-89?'ENTRY / NONCOMPLIANCE':q.az===55?'MAINTENANCE / FORM 9':'SECTION CLERK'};
   f8OfficeDesk302(u);f8.legacyPlaced303.push(u);
  }else{
   if(q.ax===-43&&q.az===-70){
    // The original full-width row stood across the archive doorway's approach.
    for(const [j,cx]of [-18.2,-5.3].entries()){
     const u={id:'shelf303-'+i+'-'+j,kind:'shelf',x:cx,z:-55.25,rot:0,w:4.2,floor:0};
     f8Shelf303(u);f8.legacyPlaced303.push(u);
    }
    continue;
   }
   const r=f8Room294(x,z),dist=[z-r[2],r[4]-z,x-r[1],r[3]-x],near=dist.indexOf(Math.min(...dist));
   rot=[Math.PI,0,-Math.PI/2,Math.PI/2][near];
   const u={id:'shelf303-'+i,kind:'shelf',x,z,rot,w:q.w,floor:f8Floor295(x,z)};
   f8Shelf303(u);f8.legacyPlaced303.push(u);
  }
 }
 // The former north-facing row crossed the main barracks door. Keep it on a real side wall.
 for(let i=0;i<7;i++)f8Locker303(-35.35,-51.0+i*1.25,i+1);
}
function f8Washroom303(){
 const a=f8Art301(),B=(...p)=>f8Box303(...p),x=-24.0,z=-66.45;
 // Fitted to the north wall, leaving the archive return and main washroom entrances open.
 B(x,.46,z,3.35,.92,1.02,a.plain,[.29,.38,.33,1],true,'wash-cabinet');
 B(x,.96,z,3.50,.13,1.15,a.plain,[.77,.81,.72,1],true,'wash-counter');
 for(const dx of [-.86,.86]){
  B(x+dx,1.032,z-.05,1.18,.025,.65,a.plain,[.13,.23,.22,1],false,'basin');
  for(const side of [-1,1])B(x+dx+side*.60,1.06,z-.05,.045,.08,.72,a.plain,[.85,.88,.82,1]);
  B(x+dx,1.06,z-.39,1.25,.08,.045,a.plain,[.85,.88,.82,1]);B(x+dx,1.06,z+.29,1.25,.08,.045,a.plain,[.85,.88,.82,1]);
  B(x+dx,1.15,z-.40,.06,.30,.06,a.brass,[.65,.70,.62,1]);B(x+dx,1.29,z-.26,.06,.06,.32,a.brass,[.65,.70,.62,1]);
  B(x+dx,1.052,z-.06,.10,.018,.10,a.plain,[.58,.62,.55,1]);
 }
 f8Plaque301(x,2.15,-66.97,3.8,1.0,['WASH / INSPECT / REPEAT','SOAP DOES NOT REMOVE RESPONSIBILITY'],'h','white');
}
function f8BootInspection303(){
 const a=f8Art301(),x=-36.1,z=25.7;
 f8Box303(x,.10,z,2.25,.20,1.70,a.plain,[.23,.28,.25,1],true,'boot-platform');
 for(const dx of [-.38,.38]){
  f8Box303(x+dx,.207,z-.22,.42,.018,.78,a.plain,[.77,.70,.45,1],false,'heel-outline');
  f8Box303(x+dx,.235,z-.20,.30,.035,.62,a.plain,[.06,.08,.07,1],false,'approved-sole');
  f8Box303(x+dx,.38,z-.03,.28,.27,.28,a.plain,[.10,.13,.11,1],false,'approved-boot');
 }
 for(const dx of [-.97,.97])f8Box303(x+dx,1.0,z+.52,.07,1.8,.07,a.brass,F8_FINISH301.bronze,false,'inspection-gauge');
 f8Box303(x,1.87,z+.52,2.05,.08,.08,a.brass,F8_FINISH301.bronze,false,'inspection-gauge');
 f8Box303(x+1.9,.55,z,.68,1.1,.76,a.plain,[.29,.36,.31,1],true,'brush-cabinet');
 f8Box303(x+1.9,1.15,z,.47,.12,.22,a.plain,[.40,.26,.14,1],false,'boot-brush');
 for(let i=0;i<9;i++)f8Box303(x+1.7+i*.05,1.23,z,.025,.07,.17,a.plain,[.14,.12,.08,1],false,'boot-bristles');
 f8Plaque301(x,2.60,27.02,4.5,1.12,['BOOT INSPECTION','ALIGN HEELS / AWAIT FAULT','DUST IS A PERSONAL CHOICE'],'h','white');
}
