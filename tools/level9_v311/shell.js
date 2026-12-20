// Floor-local palette and materials. Reuse the native projection, ray boxes,
// light texture, mesh builder, spatial index and static batcher.
const C9={
 white:[1,1,1,1],dark:[.105,.128,.15,1],black:[.052,.056,.078,1],
 metal:[.30,.34,.36,1],paper:[.88,.84,.71,1],red:[.56,.095,.085,1],gold:[.96,.64,.21,1],
 cyan:[.34,.91,.93,1],lamp:[.94,1,.96,1],warm:[1,.45,.12,1],plum:[.32,.18,.34,1],
 violet:[.74,.54,1,1],olive:[.23,.30,.25,1],brass:[.61,.43,.22,1]
};
function rand9(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);}
function art9(){
 if(art9.cache)return art9.cache;
 const rand=rand9(47);
 const slab=(base,trim,floor)=>tex(tc(128,q=>{
  q.fillStyle=base;q.fillRect(0,0,128,128);
  for(let i=0;i<3500;i++){q.fillStyle=i%2?'#ffffff0d':'#16101514';q.fillRect(rand()*128,rand()*128,rand()*2+1,rand()*4);}
  q.fillStyle='#191a21';q.fillRect(0,0,128,1);q.fillRect(0,0,1,128);
  q.fillStyle='#ffffff30';q.fillRect(1,1,127,1);q.fillRect(1,1,1,127);
  if(!floor){q.fillStyle=trim;q.fillRect(0,3,128,29);q.fillStyle='#141924';q.fillRect(0,32,128,2);}
  for(const x of [6,121])for(const y of [7,120]){q.fillStyle='#090e1088';q.fillRect(x,y,2,2);}
 }));
 const file=tex(tc(128,q=>{
  q.fillStyle='#16191b';q.fillRect(0,0,128,128);
  for(let i=0;i<4;i++)for(let j=0;j<6;j++){
   const x=i*32,y=j*21;q.fillStyle=['#5d6563','#71766a','#404c50'][Math.floor(rand()*3)];
   q.fillRect(x+1,y+1,30,20);q.fillStyle='#a19d86';q.fillRect(x+1,y+1,30,1);
   q.fillStyle='#242329';q.fillRect(x+9,y+4,14,6);q.fillStyle='#decba0';q.fillRect(x+10,y+5,12,4);
   q.fillStyle='#241f20';q.fillRect(x+9,y+13,14,3);q.fillStyle='#b0905d';q.fillRect(x+10,y+12,12,2);
  }
 }));
 return art9.cache={plain:tex(tc(4,q=>{q.fillStyle='#fff';q.fillRect(0,0,4,4);})),
  wall:slab('#9a9e94','#354949'),deck:slab('#636a69','',true),clad:slab('#4a4952','#31222a'),
  steps:slab('#85837b','',true),file,labels:new Map(),rock:f6CaveAssets257().rock,lava:f6ExpansionAssets261().lava};
}
function box9(x,y,z,w,h,d,c=C9.dark,solid=false,em=0,t=art9().plain,mat=0){
 const o=f6Box256(x,y,z,w,h,d,t,c,solid,em);o.fp112Material=mat;o.group9=f9.vaultBuild?'vault':f9.outsideBuild?'landscape':'building';
 return o;
}
function label9(text,w,h,ink='#ffde91',bg='#121d21'){
 const lines=text.split('|'),key=[text,w,h,ink,bg].join('~'),cache=art9().labels;
 if(cache.has(key))return cache.get(key);
 const cv=document.createElement('canvas');cv.width=512;cv.height=Math.max(48,Math.min(640,Math.round(512*h/w)));
 const q=cv.getContext('2d');q.fillStyle=bg;q.fillRect(0,0,512,cv.height);
 q.strokeStyle=ink;q.lineWidth=3;q.strokeRect(5,5,502,cv.height-10);
 const lh=(cv.height-18)/lines.length;q.textAlign='center';q.textBaseline='middle';
 lines.forEach((s,i)=>{q.font='bold '+Math.round(lh*(i===0?.76:.61))+'px monospace';
  q.fillStyle=i?'#efead7':ink;q.fillText(s,256,10+(i+.5)*lh,470);});
 const t=f6Readable257(cv);cache.set(key,t);return t;
}
function sign9(x,y,z,w,h,s,v=true,ink,bg){
 return box9(x,y,z,v?.055:w,h,v?w:.055,C9.white,false,.95,label9(s,w,h,ink,bg));
}
function mesh9(data){const m=mesh(data);f6.meshes.push(m);return m;}
function pitch9(o,axis,rise,topOnly=false){
 if(!rise)return;
 const a=cd.slice(),i=axis==='x'?0:2;
 for(let k=0;k<a.length;k+=8){
  if(!topOnly||a[k+1]>0)a[k+1]+=a[k+i]*rise/o.sy;
  if(a[k+6]&&(!topOnly||a[k+6]>0))a[k+5+i]=-a[k+6]*rise*o[axis==='x'?'sx':'sz']/o.sy**2;
 }
 o.mesh=mesh9(a);
}
function deck9(r){
 const {x,z,X,Z,height,rise,along,y,roof,zone}=r,w=X-x,d=Z-z,mid=y+rise/2,
 base=zone==='vault'?-3:Math.min(y,y+rise)-1.2;
 const o=box9(x+w/2,(base+mid)/2,z+d/2,w,mid-base,d,C9.white,true,.18,rise?art9().steps:art9().deck,1);
 pitch9(o,along,rise,true);
 const a=along==='x'?rise/w:0,b=along==='z'?rise/d:0;
 o.floor9={x0:x,x1:X,z0:z,z1:Z,a,b,c:y-a*x-b*z,base};
 if(roof)box9(x+w/2,roof+.18,z+d/2,w+.01,.36,d+.01,C9.metal,false,.23,art9().steps,1);
 if(rise)for(const side of [-1,1]){
  const hor=along==='x',rail=box9(x+w/2+(hor?0:side*(w/2-.34)),mid+.015,z+d/2+(hor?side*(d/2-.34):0),hor?w:.11,.025,hor?.11:d,C9.gold,false,.78);
  pitch9(rail,along,rise);
 }
}
function rail9(v,p,l,h,start,end){
 const n=Math.ceil((h-l)/3.2);
 for(let i=0;i<=n;i++){
  const a=l+i*(h-l)/n,y=start+(end-start)*i/n;
  box9(v?p:a,y+.54,v?a:p,.13,1.08,.13,C9.dark);
 }
 for(const [dy,thick,tint]of [[.12,.24,C9.dark],[.56,.075,C9.metal],[1.04,.09,C9.gold]]){
  const beam=box9(v?p:(l+h)/2,(start+end)/2+dy,v?(l+h)/2:p,v?.14:h-l,thick,v?h-l:.14,tint,false,.37);
  pitch9(beam,v?'z':'x',end-start);
 }
 // A rail blocks movement along the entire pitched edge. Its proxy never
 // participates in rendering or occlusion.
 const o=box9(v?p:(l+h)/2,(start+end)/2+.52,v?(l+h)/2:p,v?.14:h-l,Math.abs(end-start)+1.06,v?h-l:.14,C9.dark,true);
 o.mechanicalBatched=true;o.f5Moving=true;o.guard9=true;
}
function edges9(r){
 const {x,z,X,Z}=r;
 for(const [v,p,l,h,dir]of [[true,x,z,Z,-1],[true,X,z,Z,1],[false,z,x,X,-1],[false,Z,x,X,1]]){
  const cut=[l,h],links=plan311.links.filter(a=>a.vertical===v&&a.p===p&&(a.a===r.id||a.b===r.id));
  for(const a of links)cut.push(a.lo,a.hi);
  for(const t of plan311.cells)if(v?t.x===p||t.X===p:t.z===p||t.Z===p)
   for(const q of v?[t.z,t.Z]:[t.x,t.X])if(q>l&&q<h)cut.push(q);
  cut.sort((a,b)=>a-b);
  for(let i=1;i<cut.length;i++){
   const lo=cut[i-1],hi=cut[i],m=(lo+hi)/2,len=hi-lo;if(len<.01)continue;
   const other=room9(v?p+dir*.02:m,v?m:p+dir*.02),join=links.find(a=>a.lo<=m&&m<=a.hi);
   // Give one cell ownership of each edge. Ceilings at unequal heights
   // always meet a filled header, even above an open passage.
   if(other&&dir<0)continue;
   const A=r.zone==='vault',B=other?.zone==='vault',same=A&&B;
   const y0=r.height(v?p:lo,v?lo:p),y1=r.height(v?p:hi,v?hi:p);
   const edge=(a,b,t,c,solid=true,th=.32)=>box9(v?p:m,(a+b)/2,v?m:p,v?th:len+.004,b-a,v?len+.004:th,c,solid,.22,t,t===art9().plain?0:3);
   if(same){
    if(join)continue; // One open volume above the archive galleries and ramps.
    const b0=other.height(v?p:lo,v?lo:p),b1=other.height(v?p:hi,v?hi:p);
    rail9(v,p,lo,hi,Math.max(b0,y0),Math.max(b1,y1));continue;
   }
   if(!r.roof&&!other?.roof){
    if(!join){
     // A marked break in the causeway railing exposes the abyss.
     if(!other&&r.id==='bridge'&&!v&&p===-4){rail9(v,p,lo,-7,0,0);rail9(v,p,-3,hi,0,0);
      for(const t of [-7,-3])box9(t,.97,p,.20,.22,.20,C9.warm,false,1);
      box9(-5,.015,-3.75,3.9,.025,.14,C9.warm,false,1);
     }else rail9(v,p,lo,hi,y0,y1);
    }
    continue;
   }
   const high=Math.max(r.roof,other?.roof||0),low=Math.min(y0,y1,other?.y??y0);
   const bottom=join?r.height(join.x,join.z)+(join.label==='STRATEGIC COMMAND'?6:3.45):low-.55;
   const exterior=A||B,cap=exterior?Math.min(high,Math.max(8,A?0:r.roof,B?0:other?.roof||0)):high;
   const wall=high>=13?art9().clad:art9().wall;
   if(!other&&r.id==='exec'&&v&&p===X){
    edge(2.5,3.86,wall,C9.white);edge(10.6,12,wall,C9.white);
    for(let u=lo;u<hi;u+=3)box9(p,7.1,u,.25,6.7,.14,C9.dark);
    edge(3.86,10.6,art9().plain,[.56,.83,1,.10],true,.08);continue;
   }
   if(cap>bottom)edge(bottom,cap,wall,C9.white);
   if(high>cap){
    const save=f9.vaultBuild;f9.vaultBuild=true;
    edge(cap,high,wall,C9.white);f9.vaultBuild=save;
   }
   if(!join&&len>.51&&!r.rise&&!other?.rise){
    edge(low,low+.25,art9().plain,C9.dark,false,.37);
    edge(low+2.52,low+2.6,art9().plain,high>=13?C9.brass:C9.olive,false,.35);
   }
  }
 }
}
function portal9(l){
 if(!l.label)return;
 const {x,z,vertical:v,lock,label}=l,w=l.hi-l.lo,y=height9(x,z),h=label==='STRATEGIC COMMAND'?6:3.45;
 const block=(offset,b,width,height,d,c,em=0,solid=false)=>box9(x+(v?0:offset),y+b,z+(v?offset:0),v?d:width,height,v?width:d,c,solid,em);
 for(const side of [-1,1]){
  block(side*w/2,h/2,.26,h,.48,C9.dark,.2,true);
  block(side*w/2,1.75,.11,1,.5,lock?C9.warm:C9.cyan,1);
 }
 block(0,h-.02,w+.42,.25,.52,C9.dark);
 sign9(x,y+h+.47,z,w+.45,.70,label,v,'#edcd80').sx=v?.40:w+.45;
 // The sign spans both sides of the header.
 if(!v)objects[objects.length-1].sz=.40;
 if(lock){
  const door=block(0,h/2,w,h,.3,C9.metal,.33,true);door.f5Moving=true;
  f9.barrier=door;f9.seal=sign9(x,y+1.8,z,3,.84,'POSTING ORDER REQUIRED|CENTRAL REGISTRY   /   A7',true,'#ffac67','#35151b');
  f9.seal.sx=.32;f9.seal.f5Moving=true;
 }
}
function structure9(){
 for(const r of plan311.cells){
  f9.vaultBuild=r.zone==='vault';
  deck9(r);edges9(r);
 }
 f9.vaultBuild=false;
 for(const a of plan311.links)portal9(a);
}
