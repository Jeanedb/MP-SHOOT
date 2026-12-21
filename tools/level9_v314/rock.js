// One tileable relief map. R is the baked face relief, G hot fissures,
// B the stone grain. Projection is in world units, including the steep faces.
function basalt314(){
 if(basalt314.cache)return basalt314.cache;
 const rnd=rand9(920),table=Float32Array.from({length:65536},rnd);
 function noise(x,y,n){
  let X=Math.floor(x),Y=Math.floor(y),a=x-X,b=y-Y;
  a*=a*(3-2*a);b*=b*(3-2*b);
  const m=n-1,i=256*(Y&m),j=256*((Y+1)&m),l=X&m,r=(X+1)&m;
  return (1-b)*(table[i+l]*(1-a)+table[i+r]*a)+b*(table[j+l]*(1-a)+table[j+r]*a);
 }
 const t=tex(tc(512,(ctx,N)=>{
  const im=ctx.createImageData(N,N),height=new Float32Array(N*N);
  for(let i=0;i<N*N;i++){
   let u=(i%N)/N,v=Math.floor(i/N)/N;
   const warp=noise(u*4,v*4,4)*.16+noise(u*16,v*16,16)*.028;
   u+=warp;v+=.38*warp;
   let h=0,amp=.4;
   for(let n=4;n<=256;n*=2){
    h+=amp*Math.abs(noise(u*n,v*n,n)-.5);
    amp*=.64;
   }
   const cut=Math.abs(noise(8*u+3*h,8*v-2*h,8)-.52);
   const hot=Math.max(0,noise(u*4+2.1,v*4,4)-.54);
   height[i]=h+.04*Math.min(1,cut*17);
   im.data[4*i+1]=Math.max(0,1-cut*50)*hot*800;
   im.data[4*i+2]=h*460+rnd()*65;
   im.data[4*i+3]=255;
  }
  for(let i=0;i<N*N;i++){
   const d=height[i]-height[(i+513)%(N*N)];
   im.data[i*4]=Math.max(14,37+height[i]*247+d*1020+(rnd()-.5)*43);
  }
  ctx.putImageData(im,0,0);
 }));
 gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 return basalt314.cache=t;
}

// Displace a continuous skin over a solid wall. Both sides of shared edges
// are drawn. The walkable band remains within the player's collision radius.
function face314(g,v,p,lo,hi,base,top,dir,header=false){
 const rnd=g.rnd, length=hi-lo, h=top-base;
 const nx=Math.ceil(length/.89),ny=Math.ceil(h/1.09);
 const out=v?[dir,0,0]:[0,0,dir];
 const at=(s,y,d)=>v?[p+dir*d,y,s]:[s,y,p+dir*d];
 let prev;
 for(let j=0;j<=ny;j++){
  const row=[];
  for(let i=0;i<=nx;i++){
   const u=lo+length*(i+(i&&i<nx?rnd()*.6-.3:0))/nx;
   const y=base+h*(j+(j&&j<ny?rnd()*.54-.27:0))/ny;
   const high=header?1:Math.min(1,Math.max(0,(y-base-2.9)/2));
   const relief=.23+high*.94;
   row.push(at(u,y,.158+relief*(.1+rnd()*.69+.2*Math.sin(2*u+y*.43))));
   if(i&&j)g.quad(prev[i-1],prev[i],row[i],row[i-1],out,1);
  }
  prev=row;
 }
 if(header){
  for(let k=0;k<length*1.6;k++)g.crag( ...(v?[p+dir*.12,lo+rnd()*length]:[lo+rnd()*length,p+dir*.12]),base+.5,base-.12-rnd()*.61,.12+.15*rnd(),.07,-.12);
 }else{
  for(let i=0;i<length*.93;i++){
   const a=at(lo+rnd()*length,base,.17),w=.09+rnd()*.26;
   g.crag(a[0],a[2],base-.22,base+.55+w*(rnd()*1.9+.4),w,.03,.03);
  }
 }
}
function ceiling314(g,x,z,X,Z,y,depth){
 const dx=X-x,dz=Z-z,rows=Math.ceil(dz/1.7),cols=Math.ceil(dx/1.7);
 let prev;
 for(let j=0;j<=rows;j++){
  const row=[];
  for(let i=0;i<=cols;i++){
   const u=x+dx*i/cols,v=z+dz*j/rows;
   row.push([u,y-.04-depth*g.rnd(),v]);
   if(j&&i)g.quad(prev[i-1],prev[i],row[i],row[i-1],[0,-1,0],0);
  }
  prev=row;
 }
 for(let i=0;i<dx*dz*.109;i++){
  const a=x+dx*g.rnd(),b=z+dz*g.rnd(),h=depth*(.56+1.54*g.rnd());
  g.crag(a,b,y+.14,y-h,h*(.13+.16*g.rnd()),h*.15,h*-.1);
 }
}
function vein314(g,x,z,y,h,w,slant=0){
 // Branches along a broken spine, thinning into the surrounding basalt.
 const rand=g.rnd;
 const points=[];
 for(let i=0;i<=7;i++){
  const t=i/7;
  points.push([x+t*slant+(rand()-.5)*w,y+t*h,z+(rand()-.5)*w,w*(1-t*.68)]);
 }
 g.sweep(points,0,8,.79);
}
function spur314(x,z,y,r,h){
 const g=forge312('stone',Math.floor(x*97+z*577));
 g.bank(x,z,y-.53,y+h,r,.2,.1);
 g.flush(12);
 // The central column is impassable, with the narrow branches above eye level.
 box9(x,y+h*.43,z,1.6*r,h*.86,1.6*r,C9.white,true,1,basalt314(),12);
}
