// The Chain of Command. Coordinates are shared by collision, map, movement and shots.
const anchors318=[
 {id:'admin',bit:1,x:10,z:-56,name:'ADMINISTRATION',colour:[1,.57,.16,1],ink:'#ffbb57',word:'MEMORANDUM'},
 {id:'discipline',bit:2,x:10,z:56,name:'DISCIPLINE',colour:[1,.14,.08,1],ink:'#ff7253',word:'SENTENCE'},
 {id:'strategy',bit:4,x:70,z:-8,name:'OPERATIONS',colour:[.13,.93,.94,1],ink:'#6cffff',word:'DIRECTIVE'}
];
const labels318=[[-34,-10,'RECEPTION'],[10,2,'COMMAND'],[10,-66,'ADMINISTRATION'],[10,65,'DISCIPLINE'],[61,20,'OPERATIONS'],[85,-10,'DUTY'],[115,-23,'EXECUTIVE OFFICE'],[10,26,'ASH WALK']];
function plan318(){
 const cells=[],links=[],index={};
 function area(id,name,x,z,X,Z,roof=0,zone='air'){
  const r={id,name,x,z,X,Z,roof,zone,y:0,along:'x',rise:0,height:()=>0};
  if(cells.some(t=>x<t.X&&t.x<X&&z<t.Z&&t.z<Z))throw Error('Occupied '+id);
  cells.push(r);index[id]=r;
 }
 area('reception','Office of the CO',-50,-6,-22,6,5,'hq');
 area('approach','First impressions',-22,-3,-6,3);
 area('rotunda','Central Command',-6,-16,26,16,0,'command');
 area('registry','The Paper Trail',7,-36,13,-16);
 area('admin','Administration',-6,-62,26,-36,0,'exec');
 area('ash','Walk on the ash',7,16,13,36);
 area('discipline','Discipline',-6,36,26,62,0,'end');
 area('march','Operations Bridge',26,-3,46,3);
 area('strategy','Strategic Operations',46,-16,76,16,0,'intel');
 area('duty','Final Posting',76,-6,94,6,6,'hq');
 area('office','Executive Office',94,-18,136,18,0,'end');
 function join(a,b,gate=false){
  const r=index[a],s=index[b],v=r.X===s.x||s.X===r.x;
  const lo=v?Math.max(r.z,s.z):Math.max(r.x,s.x),hi=v?Math.min(r.Z,s.Z):Math.min(r.X,s.X);
  const m=(lo+hi)*.5,p=v?Math.max(r.x,s.x):Math.max(r.z,s.z);
  links.push({a,b,vertical:v,lo:gate?m-2.6:lo,hi:gate?m+2.6:hi,x:v?p:m,z:v?m:p,p,label:gate?s.name:''});
 }
 join('reception','approach',true);join('approach','rotunda');
 for(const [bridge,wing] of [['registry','admin'],['ash','discipline'],['march','strategy']]){
  join('rotunda',bridge);join(bridge,wing);
 }
 join('strategy','duty',true);join('duty','office',true);
 return {cells,index,links};
}
const ink318=[.078,.056,.073,1],red318=[.48,.025,.052,1],gold318=[.94,.57,.22,1];
function fabric318(col,trim){
 const cache=fabric318.cache??=new Map();
 if(!cache.has(col))cache.set(col,tex(tc(256,(q,n)=>{
  const rnd=rand9(1010);
  q.fillStyle=col;q.fillRect(0,0,n,n);
  for(let i=0;i<11000;i++){
   q.fillStyle=rnd()>.53?'#ffdfb00e':'#00000018';
   q.fillRect(rnd()*n,rnd()*n,1+rnd()*4,1.2);
  }
  q.strokeStyle=trim;
  for(const h of [1,8])q.strokeRect(h,h,n-2*h,n-2*h);
  for(const x of [8,248])for(const y of [8,248]){
   q.fillStyle=trim;q.fillRect(x-2,y-2,5,5);
  }
 })));
 return cache.get(col);
}
function stone318(r){
 const w=r.X-r.x,d=r.Z-r.z,x=r.x+w/2,z=r.z+d/2;
 const tile=r.roof?fabric318('#7b6b60','#433832'):r.id==='office'?fabric318('#621028','#ae6227'):fabric318('#302634','#765042');
 const floor=box9(x,-.57,z,w,1.14,d,ink318,true,.15);
 floor.floor9={x0:r.x,x1:r.X,z0:r.z,z1:r.Z,a:0,b:0,c:0,base:-1.14};
 if(r.id==='ash'){
  floor.fpInvisiblePortal=floor.f5Moving=true;
  // The footprints and embers disclose the width of the invisible bridge.
  for(let i=0;i<39;i++){
   const X=10+(i%2?.18:-.18),Z=16.35+i*.5;
   for(const [l,o] of [[.2,0],[.08,.165]])box9(X,.012,Z+o,.119,.016,l,C9.gold,false,.98);
   for(const side of [-1,1])box9(10+side*2.96,.004,Z,.065,.018,.13,C9.warm,false,.96);
  }
  return;
 }
 const nx=Math.ceil(w/3.6),nz=Math.ceil(d/3.6);
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)
  box9(r.x+(i+.5)*w/nx,.001,r.z+(j+.5)*d/nz,w/nx,.009,d/nz,C9.white,false,.54,tile);
 for(const s of [-1,1]){
  box9(x,.013,z+s*(d*.5-.12),w,.024,.15,gold318,false,.69);
  box9(x+s*(w*.5-.12),.013,z,.15,.024,d,gold318,false,.69);
 }
 if(r.zone==='air'){
  const horizontal=w>d;
  for(const s of [-1,1]){
   const X=x+(horizontal?0:s*3.38),Z=z+(horizontal?s*3.38:0);
   const dx=horizontal?w/2:0,dz=horizontal?0:d/2;
   chain312(f9.rock,[X-dx,0,Z-dz],[X+dx,0,Z+dz],.46,3.35);
   for(let k=1;k<6;k++){
    const u=k/3-1;
    box9(X+dx*u,-1.6*(1-u*u),Z+dz*u,.23,3.2*(1-u*u),.23,C9.brass);
   }
  }
  return;
 }
 const g=f9.rock;
 g.sweep([[x,-23,z,.2],[x,-9,z,Math.min(w,d)*.34],[x,-1,z,Math.min(w,d)*.53]],1,11,.35);
 for(const s of [-1,1])for(const t of [-1,1]){
  const X=x+s*(w*.5-1.6),Z=z+t*(d*.5-1.6);
  chain312(g,[X,-.88,Z],[X+s*6,-30,Z+t*8],.76);
  g.crag(X,Z,-.6,-9-g.rnd()*8,2.1,1,1);
 }
}
function trim318(x,z,w,d,h,colour,solid=true){
 box9(x,h*.5,z,w,h,d,colour,solid,.26);
 for(const [y,l,c] of [[.21,.42,ink318],[1.1,.055,C9.brass],[h-.43,.15,ink318],[h-.23,.055,gold318]])
  box9(x,y,z,w+.024,l,d+.024,c,false,.42);
}
function corridor318(id){
 const r=plan311.index[id],x=(r.x+r.X)/2,w=r.X-r.x,h=r.roof;
 const paint=id==='reception'?[.80,.77,.63,1]:[.24,.14,.16,1];
 box9(x,h+.14,0,w,.28,12,[.58,.55,.5,1]);
 for(const d of [-1,1]){
  trim318(x,6*d,w,.36,h,paint);
  for(const X of [r.x,r.X]){
   if(id==='reception'&&X===r.x){if(d===1)trim318(X,0,.36,12,h,paint);continue;}
   trim318(X,d*4.3,.36,3.4,h,paint);
   if(d===1)box9(X,(h+3.45)/2,0,.36,h-3.45,5.22,ink318,true);
  }
 }
 for(let X=r.x+3;X<r.X;X+=5)lamp9(X,0,h,h-.45,2.55);
 for(const s of [-1,1])box9(x,.019,s*1.72,w,.016,.045,gold318,false,.64);
 box9(x,.017,0,w,.012,3.39,red318,false,.49);
 if(id==='duty'){
  sign9(85,2.75,-5.77,10,1.34,'FINAL POSTING|ISSUED ITEMS MUST BE RETURNED',false);
  cabinet314(84,0,-5.15,1,4);cooler9(91,0,-5);
  sign9(85,2.3,5.79,8,1.57,'OFFICE OF THE COMMANDER|NO APPOINTMENT NECESSARY',false);
  return;
 }
 desk9(-29,4,0,5.6,-1);cooler9(-25,0,5);
 sign9(-29,2.16,5.78,6.1,1.31,'RECEPTION|THE COMMANDER IS AWARE OF YOUR EXISTENCE',false,'#ffdf95','#301622');
 sign9(-49.79,2.2,0,5.4,1.2,'09   /   THE THRESHOLD|RETURN TRAVEL NOT AUTHORIZED');
 for(const s of [-1,1])for(let i=0;i<4;i++){
  const x=-45+i*3.9;
  sign9(x,2.36,s*5.78,2.31,1.48,['SERVICE|EXEMPLARY','LOYALTY|UNCONDITIONAL','TENURE|PERMANENT','VACANCIES|ONE'][i],false,'#ffdfa3','#222127');
  for(const side of [-1,1])box9(x+side*.68,.22,s*5.1,.1,.44,.46,ink318);
  box9(x,.53,s*5.13,1.61,.2,.76,C9.olive,true);box9(x,.89,s*5.48,1.61,.65,.12,C9.olive);
 }
 const dial=tc(128,q=>{
  q.translate(64,64);q.fillStyle='#261d22';q.beginPath();q.arc(0,0,64,0,TAU312);q.fill();
  q.fillStyle='#fdf1cd';q.beginPath();q.arc(0,0,59,0,TAU312);q.fill();
  for(let i=0;i<12;i++){q.fillStyle='#2b1a22';q.fillRect(-1,-55,3,7);q.rotate(Math.PI/6);}
  q.fillRect(-1,-48,2,48);q.rotate(2.09);q.fillRect(-2,-31,4,32);
 });
 const clock=box9(-26,3,-5.78,1.3,1.3,.045,C9.white,false,.8,f6Readable257(dial));
 clock.f5Moving=true;
 sign9(-26,1.75,-5.78,3.2,.6,'BY APPOINTMENT ONLY',false);
}
function medallion318(x,y,z,r,c,lines=3){
 const d=[];
 for(let k=0;k<lines;k++)for(let i=0;i<80;i++){
  const a=i*TAU312/80,b=a+.0785,m=r-k*.23;
  const p=(v,t)=>[x+v*Math.cos(t),y,z+v*Math.sin(t)];
  const h=m-((k===1&&i%2===0)?.2:.055);
  f5Quad207(d,p(h,a),p(m,a),p(m,b),p(h,b),[0,1,0]);
 }
 const o=box9(0,0,0,1,1,1,c,false,.94);o.mesh=mesh9(d);return o;
}
function rotunda318(){
 const g=f9.rock;
 for(const r of [4.3,10.7,14.1])medallion318(10,.03,0,r,gold318);
 for(let i=0;i<16;i++){
  if(i%4===0)continue;
  const a=i*TAU312/16,x=10+Math.cos(a)*14,z=Math.sin(a)*14;
  for(const [y,h,w,c] of [[.27,.54,1.63,C9.brass],[6,11.4,1,ink318],[11.64,.46,1.5,gold318]])
   box9(x,y,z,w,h,w,c,true,.41);
  for(let j=1;j<=5;j++)box9(x,j*2,z,1.16,.112,1.16,C9.brass);
  g.sweep([[x,11.83,z,.69],[x,15,z,.02]],6,7);
 }
 for(const [x,z,v,label,sub,col] of [[10,-15,true,'01   /   ADMINISTRATION','THE PAPER TRAIL','#ffcb69'],[10,15,true,'02   /   DISCIPLINE','FOLLOW THE ASH','#ff907d'],[25,0,false,'03   /   OPERATIONS','EXECUTIVE ACCESS','#71fff0']]){
  sign9(x,5.26,z,8.35,1.42,label+'|'+sub,!v,col,'#200f19');
  for(const s of [-1,1]){
   const X=x+(v?s*4.37:0),Z=z+(v?0:s*4.37);
   box9(X,3.06,Z,.36,6.12,.36,gold318,true);
   box9(X,1.1,Z,.68,2.2,.68,ink318,true);
   skull312(g,X,6.61,Z,.48,v?(z>0?Math.PI:0):-Math.PI/2);
  }
 }
 // A suspended iron crown marks the centre from all three islands.
 for(let i=0;i<20;i++){
  const a=i*TAU312/20,p=(t,y,r)=>[10+8*Math.cos(t),y,8*Math.sin(t),r];
  for(const y of [12,13.5])g.sweep([p(a,y,.24),p(a+TAU312/20,y,.24)],3,6,0,2);
  g.sweep([p(a,12,.38),p(a,13.5,.47),p(a,15+i%2*2,.02)],6,5);
 }
 chain312(g,[10,18,0],[10,55,0],1.95);
 skull312(g,10,13.3,0,3.05,-Math.PI/2,.01,.14,true);
}

function anchor318(a){
 const {x,z,id,colour,ink}=a,dx=id==='strategy'?1:0,dz=id==='admin'?-1:id==='discipline'?1:0;
 const X=x+dx*2,Z=z+dz*2,v=!!dx;
 const plate=(t,h,d,c)=>box9(x,t,z,v?d:3.4,h,v?3.4:d,c,true,.34);
 plate(.17,.34,2,ink318);plate(.4,.1,1.86,gold318);plate(.85,.86,1.65,C9.metal);
 for(const s of [-1,1]){
  const u=x+s*dz*2.55,w=z+s*dx*2.55;
  box9(u,1.93,w,.53,3.86,.53,ink318,true);
  box9(u,3.92,w,.62,.32,.62,colour,false,.95);
  f9.rock.sweep([[u,4.08,w,.35],[u,6,w,.02]],6,7);
 }
 const title=sign9(x-dx*.89,1.56,z-dz*.89,3.63,.98,a.name+'|SEVER AUTHORITY',v,ink,'#260f18');
 title.f5Moving=true;
 const ring=medallion318(x,.032,z,3.41,colour);ring.f5Moving=true;
 const g=forge312('stone',a.bit);
 chain312(g,[X,1.12,Z],[X+dx*2,15,Z+dz*2],1.25);
 chain312(g,[X+dx*2,15,Z+dz*2],[113,20,0],1.58,6);
 const link=box9(0,0,0,1,1,1,[1,.82,.57,1],false,1,atlas312().paint);
 link.f5Moving=true;link.mesh=mesh9(g.faces);
 box9(X,1.09,Z,2.44,2.18,2.44,ink318,true);
 skull312(f9.rock,X,3.18,Z,1.28,Math.atan2(-dx,-dz),0,.18,true);
 f9.pools.push([x,z,11,...colour.slice(0,3).map(q=>q*.78)]);
 f9.locks318.push({a,link,title,ring});
}
function wings318(){
 const g=f9.rock;
 for(const a of anchors318)anchor318(a);
 for(const s of [-1,1]){
  // Transfers between opposite wings consume no key or ammunition.
  const z=s*48;
  box9(-4.9,2.21,z,.5,4.42,6.25,ink318,true);
  for(let k=0;k<12;k++)box9(-4.58,1.78,z-2.31+k*.42,.14,3.56,.4,k%2?C9.plum:ink318,false,.72);
  for(const d of [-1,1])box9(-4.48,1.8,z+2.65*d,.19,3.6,.12,C9.violet,false,1);
  sign9(-4.51,3.91,z,5.98,.86,'TRANSFER   /   '+(s>0?'ADMINISTRATION':'DISCIPLINE'),true,'#f5d4ff','#361445');
  f9.pools.push([-4,z,7,.56,.14,.77]);
 }
 // Floor-to-ceiling file stacks mirrored above the working desks.
 for(const x of [1,19]){
  for(const z of [-56,-43]){
   cabinet314(x,0,z,1,5);
   const start=objects.length;
   desk9(x,z+3.6,0,4.5,-1);
   const originals=objects.slice(start);
   for(const o of originals)if(!o.mesh){
    const f=box9(o.x,9.7-o.y,o.z,o.sx,o.sy,o.sz,o.tint,false,o.em,o.t);
    f.rot=o.rot;
   }
   box9(x,9.9,z+3.4,5,.4,3,wood314);
   chain312(g,[x,10,z+3.4],[x,32,z+3.4],.32);
  }
 }
 for(let j=0;j<6;j++){
  const y=j*2;
  for(const x of [0,20])cabinet314(x,y,-61,1,8);
 }
 sign9(10,6.2,-37.3,11,1.86,'PERSONNEL ADMINISTRATION|YOUR REQUEST HAS BEEN RETURNED UNOPENED',false);
 for(const s of [-1,1])box9(10+s*5.6,3.56,-37.3,.32,7.12,.32,C9.brass);
 for(const z of [40,44,52,56])for(const x of [3,17]){
  box9(x,.44,z,2.6,.88,2.6,ink318,true);
  cage312(g,x,1,z,1.05,[x,20,z],0);
  box9(x,2.19,z,2.13,3.8,2.13,ink318,true).fpInvisiblePortal=true;
  objects.at(-1).f5Moving=true;
 }
 for(const x of [6,14]){
  g.crag(x,61,-1,12,2.15,0,1);
  g.fall(x,60.6,8,2.4);
 }
 for(const s of [-1,1])box9(10+s*4.5,3.2,37.3,.32,6.4,.32,C9.brass);
 sign9(10,5.71,37.3,9,1.36,'FINAL DISPOSITION|ALL SENTENCES ARE CONCURRENT',false);
 // Tactical table. Nine trays for the preceding floors, stepped down to Hell.
 box9(59,.56,0,10,1.12,7,ink318,true);
 box9(59,1.14,0,10.32,.14,7.32,C9.brass,true);
 const rnd=rand9(7318);
 for(let i=0;i<9;i++){
  const x=55.7+3.3*(i%3),z=(Math.floor(i/3)-1)*2.32,y=1.23+.081*(9-i);
  box9(x,(1.18+y)/2,z,3.1,y-1.18,2.18,C9.dark,true);
  for(let k=0;k<14;k++){
   const h=.11+rnd()*.41;
   box9(x-1.2+2.4*rnd(),y+h*.5,z-.84+1.68*rnd(),.32,h,.3,i>6?C9.warm:C9.cyan,false,.83);
  }
  sign9(x-1.49,y+.11,z,.86,.34,'0'+(i+1),true);
 }
 sign9(53.8,.73,0,6.61,.79,'STRATEGIC OPERATIONS   /   FLOORS 01–09',true);
 for(const z of [-14,14]){
  desk9(54,z,0,5,z<0?1:-1);desk9(62,z,0,5,z<0?1:-1);
  for(const x of [50,58,66,74]){
   box9(x,3.3,z,.79,6.6,.79,ink318,true);
   box9(x,6.5,z,1.2,.11,1.2,C9.cyan,false,1);
  }
  box9(62,6.8,z,25,.36,.6,C9.brass);
 }
}
function executive318(){
 const g=f9.rock;
 for(const d of [-1,1]){
  // Stage one is a wood-panelled office. The shell falls into the abyss on promotion.
  for(let i=0;i<14;i++){
   const x=95.5+i*3,z=d*17.96;
   const wall=box9(x,6,z,3.01,12,.3,d>0?red318:wood314,true,.32,fabric318('#912a22','#ffd692'));
   f9.shell318.push(wall);
   for(const y of [.4,3,9.4,11.8])f9.shell318.push(box9(x,y,z-d*.18,3.01,.17,.12,gold318));
  }
  for(const x of [99,108,126,134]){
   const z=d*15;
   for(const [y,w,h,c] of [[.4,2.2,.8,gold318],[6.62,1.54,11.8,ink318],[12.66,2.24,.7,gold318]])
    box9(x,y,z,w,h,w,c,true,.58);
   chain312(g,[x,13,z],[x+2,27,z+d*4],.64);
   f9.pools.push([x,z,9,.43,.11,.04]);
  }
  trim318(94,d*10.3,.3,15.4,9,ink318);
  for(const z of [d*5,d*10]){
   box9(132,4.9,z,.16,9.8,3.8,red318);
   box9(132,9.9,z,.29,.22,4.21,gold318);
   sign9(131.88,5.6,z,3.46,2,'MP|COMMAND',true,'#ffdd78','#65131a');
  }
 }
 for(const o of f9.shell318){o.f5Moving=true;o.top318=o.y;}
 box9(94,6.21,0,.33,5.52,5.2,ink318,true);
 trim318(135.91,0,.3,36,15,ink318);
 sign9(135.7,10.65,0,18.5,2.42,'THE CHAIN OF COMMAND|ALL AUTHORITY ENDS HERE',true,'#e3bb79','#2c0b13');
 skull312(g,134,6.48,0,2.54,-Math.PI/2,0,.08,true);
 for(const d of [-1,1])chain312(g,[134,6.7,d*1.56],[126,12,d*15],.52,2.3);
 box9(120,.53,0,2.11,1.06,7.33,wood314,true);
 box9(120,1.1,0,2.32,.17,7.66,C9.brass,true);
 sign9(118.91,.61,0,3.38,.58,'DETACHMENT COMMANDER',true);
 mug314(119.45,1.19,2.41);
 for(let i=0;i<6;i++)box9(119.56,1.21+.055*i,-2,.56,.05,.75,paper314);
 for(const z of [-7,7]){
  box9(115,.021,z,41,.02,.064,gold318,false,.83);
  box9(115,.021,z+.2,41,.02,.03,gold318,false,.83);
 }
 medallion318(111,.04,0,6.2,gold318);
 for(const z of [-9,9])for(const x of [104,124]){
  box9(x,.92,z,2.1,1.84,2.1,ink318,true);
  box9(x,1.8,z,2.22,.18,2.22,C9.brass,true);
  skull312(g,x,2.63,z,.7,-Math.PI/2);
 }
 f9.pools.push([120,0,18,.68,.36,.22],[110,0,15,.32,.21,.29]);
}
function build318(){
 f6.lift={mode:'idle',parts:[],doors:[]};
 f9.gates=[];f9.locks318=[];f9.shell318=[];
 f9.sky=horizon9();
 const g=f9.rock=forge312('stone',4318);
 const far=forge312('rim',1318);
 f9.outsideBuild=true;
 box9(53,-29.5,0,530,1,460,C9.white,false,1,art9().lava,10);
 for(let j=0;j<66;j++){
  const a=TAU312*j/66,x=43+128*Math.cos(a),z=106*Math.sin(a);
  far.crag(x,z,-31,far.rnd()*45-7,11+far.rnd()*9,-12*Math.cos(a),0,j%2);
  if(j%5===0)far.fall(x,z-4,6,3);
 }
 for(const [x,z,h] of [[-28,-35,13],[-23,43,22],[42,-43,18],[58,52,13],[112,-51,24],[135,54,26]]){
  far.bank(x,z,-31,h,8,1,-2);far.fall(x-3,z-3,h-3,2.7);
  skull312(far,x,h,z,4.4,Math.atan2(20-x,-z),.18,.2,true);
  chain312(far,[x,h+3,z],[x+10,h+37,z-14],1.17);
 }
 far.flush();f9.outsideBuild=false;
 for(const r of plan311.cells)stone318(r);
 corridor318('reception');corridor318('duty');
 for(const l of plan311.links)if(l.label){
  gate316(l);
  const gate=f9.gates.at(-1);
  gate.lock318=l.a==='strategy';gate.office318=l.a==='duty';
 }
 rotunda318();wings318();executive318();g.flush();f9.rock=null;
}
