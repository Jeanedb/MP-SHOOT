const F8_ROSTRUM306=['Command address rostrum',18.8,-22.4,27.6,-17.6,26,null,'rostrum306'];
F8_ROOMS294.unshift(F8_ROSTRUM306.slice());F8_LAYOUT297.rooms.unshift(F8_ROSTRUM306.slice());F8_LAYOUT297.labels.push(['ADDRESS ROSTRUM',23.2,-20.0]);
const roleBefore306=f8Role304;
f8Role304=r=>{const role=roleBefore306(r);if(r[7]==='rostrum306')return{group:'court',public:true,feature:true,ramp:false};return r[7]==='galNorth297'?{...role,public:false}:role;};
const openingBefore306=f8AutoOpening304;
f8AutoOpening304=b=>{
 const pair=[b.a[0],b.b[0]].sort().join('|');
 if(['Personnel processing|West service aisle','Orders archive|Warrant reading room'].includes(pair))return null;
 return openingBefore306(b);
};
function f8CourtShell306(){
 const a=f8Art294();f8.courtWalls306=[];
 for(const [axis,p,lo,hi,id]of [['v',-.8,-22.4,19.2,'courtWest'],['v',44,-22.4,19.2,'dispatch'],['h',19.2,-.8,44,'courtSouth']]){
  const d=f6.gates[id],mid=axis==='v'?d.z:d.x,hole={lo:mid-d.openingWidth/2,hi:mid+d.openingWidth/2,base:d.y-d.sy/2,top:d.y+d.sy/2};
  const pieces=f8SubtractWall302({lo,hi,base:0,top:26},hole);
  for(const r of pieces){const v=axis==='v',o=f8Box294(v?p:(r.lo+r.hi)/2,(r.base+r.top)/2,v?(r.lo+r.hi)/2:p,v?.30:r.hi-r.lo,r.top-r.base,v?r.hi-r.lo:.30,a.wall,[.85,.90,.88,1],true);
   o.wall302={...r,axis,p,kind:'court306'};o.impactMaterial154='metal';
  }
  f8.courtWalls306.push({axis,p,lo,hi,top:26,gate:id,hole});
 }
}
function f8Rostrum306(){
 const a=f8Art301(),c=F8_FINISH301,B=(x,y,z,w,h,d,t=a.plain,color=c.steel,solid=false,em=.12)=>{const o=f8Box301(x,y,z,w,h,d,t,color,solid,em,'rostrum306');o.rostrum306=true;return o;};
 // Enclosed apron meets the foundation and the gallery without a rail across its entrance.
 B(23.2,1.48,-17.57,8.9,2.96,.18,f8Art294().wall,[.85,.90,.88,1],true);
 for(const x of [18.78,27.62])B(x,1.48,-20,.18,2.96,4.8,f8Art294().wall,[.85,.90,.88,1],true);
 B(23.2,2.97,-17.40,9.1,.09,.14,a.brass,c.gold);
 for(const x of [18.92,27.48]){
  for(const z of [-22.1,-19.8,-17.65])B(x,3.62,z,.15,1.24,.15,a.bronze,c.bronze,true);
  for(const y of [3.65,4.15])B(x,y,-20,.13,.12,4.7,y>4?a.brass:a.plain,y>4?c.gold:c.steel,true);
 }
 for(const [x,w]of [[20.2,2.6],[26.2,2.6]])for(const y of [3.65,4.15])B(x,y,-17.65,w,.12,.13,y>4?a.brass:a.plain,y>4?c.gold:c.steel,true);
 // South-facing lectern and standing space overlook the statue and parade floor.
 B(23.2,3.62,-18.38,1.75,1.24,.86,a.plain,[.22,.25,.23,1],true);
 B(23.2,4.31,-18.38,2.12,.16,1.14,a.brass,c.brass,true);
 f8Plaque301(23.2,3.81,-17.92,1.5,.77,['MP'],'h','dark');
 f8Plaque301(23.2,1.6,-17.43,5.3,1.15,['COMMAND ADDRESS','ORDERS ARE DELIVERED FROM ABOVE'],'h');
 for(const x of [22.0,24.4])B(x,3.035,-20.2,.24,.035,.8,a.plain,[.78,.61,.28,1]);
 f8.rostrum306={x0:18.8,x1:27.6,z0:-22.4,z1:-17.6,floor:3,front:[0,1],statueFront:[0,-1],statue:{x:23.2,z:0},standing:{x:23.2,z:-20.2},quoteFace:'north'};
}
