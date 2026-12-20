// A piecewise parabolic profile shared by movement, deck meshes and rays.
// The top boards and the underside fasten to the same crossmembers.
function fitSpan313(r){
 const sag={bridge:.91,incline:.87,branch:.46,walk:1.05,ascent:1.1}[r.id];
 if(!sag)return;
 const h=r.id!=='branch',L=h?r.X-r.x:r.Z-r.z,W=h?r.Z-r.z:r.X-r.x,n=Math.round(L*2.4);
 const levels=Array.from({length:n+1},(_,i)=>{
  const u=i/n;
  return r.y+r.rise*u-4*sag*u*(1-u);
 });
 const top=t=>{
  const v=Math.min(n,Math.max(0,t*n/L)),i=Math.min(n-1,Math.floor(v));
  return levels[i]+(levels[i+1]-levels[i])*(v-i);
 };
 const point=(t,y,k)=>h?[r.x+t,y,r.z+W/2+k]:[r.x+W/2+k,y,r.z+t];
 r.height=(x,z)=>top(h?x-r.x:z-r.z);
 r.span={h,L,W,n,top,point};
}
// Grain, scorch marks, deep checks, rusted straps and punched bolt heads.
// One atlas for the five spans. All texture work is done once at load time.
function timbers313(){
 if(timbers313.cache)return timbers313.cache;
 const rnd=rand9(3281);
 return timbers313.cache=tex(tc(512,(q,n)=>{
  const img=q.createImageData(n,n);
  for(let y=0;y<n;y++){
   const row=y>>5,v=y%32,age=.61+.48*Math.sin(row*4.1)**2;
   for(let x=0;x<n;x++){
    const k=(y*n+x)*4,u=x/512,s=v+.82*Math.sin(.04*x+row)+.52*Math.cos(.074*x-.31*v);
    const end=Math.min(x,n-1-x),band=Math.abs(end-32);
    let f=age*(.85+.10*Math.cos(2*s)+.085*Math.sin(s*4.6+u*7)+.32*(rnd()-.5));
    if(v<2||v>30)f*=.41;
    if(v===2)f+=.31;
    if(end<8+rnd()*9)f*=.52;
    let c=[163,103,56];
    if(band<10){
     c=[89,79,65];f=.58+.53*rnd();
     if(band>=8)f=band===8?1.7:.28;
     const radius=Math.hypot(band,v-16);
     if(radius<6)f=radius>4?.22:v<16?1.85:.87;
    }
    for(let i=0;i<3;i++)img.data[k+i]=c[i]*f;
    img.data[k+3]=255;
   }
  }
  q.putImageData(img,0,0);
  for(let i=0;i<16;i++){
   for(let j=0;j<34;j++){
    const x=rnd()*470,y=i*32+3+25*rnd();
    q.fillStyle=j%3?'#170b0570':'#f7b97665';q.fillRect(x,y,6+rnd()*57,.9);
   }
   for(let j=0;j<5;j++){
    const x=j%2?0:512,y=i*32+6+20*rnd(),d=(j%2?1:-1)*(30+140*rnd());
    q.fillStyle='#200e07c9';q.beginPath();q.moveTo(x,y-2);q.lineTo(x+d*.42,y);
    q.lineTo(x+d,y-1);q.lineTo(x+d*.33,y+1.4);q.lineTo(x,y+2);q.fill();
   }
   if(i%4===1){
    q.fillStyle='#d58738aa';q.fillRect(58,32*i,8,32);q.fillRect(446,32*i,8,32);
   }
  }
 }));
}
function deck313(r){
 const {h,L,W,n,top,point}=r.span,half=W/2,meshData=[],end=r.id==='ascent';
 const g=forge312(end?'east':'west',290+L*31),rand=rand9(508+L);
 const sweep=(pts,pal=3,sides=6,power=1.26)=>g.sweep(pts.map(([t,y,k,w])=>[...point(t,y,k),w]),pal,sides,.06,power);
 for(let i=0;i<n;i++){
  const b=i*L/n,e=(i+1)*L/n,y=top(b),Y=top(e),p=point(b,y,-half),q=point(e,Y,half);
  const mx=(p[0]+q[0])/2,mz=(p[2]+q[2])/2,base=Math.min(y,Y)-.16;
  // This proxy handles weapon rays. The detailed surface is one draw below.
  const o=box9(mx,(base+Math.max(y,Y))/2,mz,q[0]-p[0],Math.max(y,Y)-base,q[2]-p[2],C9.dark,true);
  const slope=(Y-y)/(e-b);
  o.floor9={x0:p[0],x1:q[0],z0:p[2],z1:q[2],base,a:h?slope:0,b:h?0:slope,c:y-slope*(h?p[0]:p[2])};
  o.f5Moving=o.mechanicalBatched=o.fpInvisiblePortal=true;
  const t=b+.008+rand()*.019,u=e-.007-rand()*.012;
  const l=-half-rand()*.095,k=half+rand()*.095;
  const A=point(t,top(t),l),B=point(t,top(t),k),C=point(u,top(u),k),D=point(u,top(u),l);
  const row=Math.floor(rand()*16),a=(row+.02)/16,d=(row+.98)/16;
  const corners=[[A,.002,a],[B,.998,a],[C,.998,d],[D,.002,d]];
  for(const j of (h?[0,1,2,0,2,3]:[0,2,1,0,3,2])){
   const [v,s,w]=corners[j];meshData.push(...v,s,w,h?-slope:0,1,h?0:-slope);
  }
  const under=v=>[v[0],v[1]-.15,v[2]],mid=point((b+e)/2,(y+Y)/2-.08,0);
  for(const [v,w]of [[A,B],[B,C],[C,D],[D,A]])g.quad(v,w,under(w),under(v),vec312(v.map((x,j)=>(x+w[j])/2),mid),3,.93);
  g.quad(under(A),under(B),under(C),under(D),[0,-1,0],3,.8);
 }
 const planks=box9(0,0,0,1,1,1,C9.white,false,.43,timbers313());
 planks.f5Moving=true;planks.mesh=mesh9(meshData);
 // Load-bearing cables run high and outside. Fine droppers alternate with
 // heavy cross ties. No horizontal fence, and no invisible side colliders.
 const bays=Math.round(L/1.74),high=r.id==='bridge'?3.36:L>10?4.85:3.51;
 const out=r.id==='bridge'?1.07:.36;
 const inset=.55,station=u=>inset+(L-2*inset)*u;
 const cable=u=>r.y+u*r.rise+high-(high-1.6)*4*u*(1-u);
 const path=(fn,k,w)=>Array.from({length:25},(_,i)=>[L*i/24,fn(i/24),k,w]);
 for(const sign of [-1,1]){
  const k=sign*(half+out);
  const cablePath=(f,w)=>path(f,k,w).map(([t,...p])=>[station(t/L),...p]);
  sweep(cablePath(cable,.103),3,8,1.62);
  sweep(cablePath(u=>cable(u)+.145,.055),0,6,1.38);
  sweep(path(u=>top(u*L)-.29,sign*(half-.34),.126),3,7);
  for(const u of [0,1]){
   const t=station(u),y=top(t),H=cable(u);
   sweep([[t,y-.54,k,.29],[t,H+.36,k,.221]],3,8,1.5);
   for(const a of [y-.18,y+.12,H-.29,H+.14])sweep([[t,a,k,.292],[t,a+.16,k,.292]],0,8,1.66);
   sweep([[t,H+.28,k,.168],[t,H+.77,k,.012]],6,6,.86);
   sweep([[t,H-.3,k,.055],[t,y-.49,k+sign*.66,.069]],3,6);
   sweep([[t,y-.5,k+sign*.82,.14],[t,y-.5,k-sign*(out+1.2),.17]],3,5);
   sweep([[t,y-.67,k,.139],[u?L+.72:-.72,y-.48,k,.128]],3,6);
  }
  for(let i=1;i<bays;i++){
   const t=station(i/bays),H=cable(i/bays),y=top(t);
   if(i===bays-2&&sign===1){
    sweep([[t,H,k,.04],[t+.11,H-.46,k+.1,.034],[t-.17,H-.95,k+.19,.023]]);
   }else{
    sweep([[t,H,k,.043],[t,y-.38,k,.043]],3,5,1.9);
    sweep([[t,H-.11,k,.148],[t,H+.15,k,.142]],0,7,1.48);
   }
  }
 }
 for(let i=0;i<=bays;i++){
  const t=station(i/bays),y=top(t)-.37;
  sweep([[t,y,-half-out-.21,.155],[t,y,half+out+.21,.155]],3,5);
 }
 g.flush();
}
