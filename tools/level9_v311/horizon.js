// A distant skyline at infinity, then actual parallax cliffs, bridges and
// military installations. No world-sized sky collider or external texture.
function horizon9(){
 const rand=rand9(9047),cv=document.createElement('canvas');cv.width=2048;cv.height=1024;
 const q=cv.getContext('2d'),wash=q.createLinearGradient(0,0,0,640);
 for(const [t,c] of [[0,'#100e20'],[.38,'#271932'],[.61,'#822434'],[.74,'#fa602f'],[.81,'#ffbd63'],[1,'#5a2030']])wash.addColorStop(t,c);
 q.fillStyle=wash;q.fillRect(0,0,2048,1024);
 const x=906,y=412;
 const halo=q.createRadialGradient(x,y,32,x,y,155);
 halo.addColorStop(0,'#ffffcf');halo.addColorStop(.06,'#ffe384');halo.addColorStop(.4,'#ff7832ad');halo.addColorStop(1,'#ff440000');
 q.fillStyle=halo;q.fillRect(x-160,y-160,320,320);
 q.fillStyle='#230e22';q.beginPath();q.arc(x,y,33,0,7);q.fill();
 for(let i=0;i<720;i++){
  const a=rand()*2048,b=rand()*270+215,w=rand()*130+3;
  q.fillStyle=i%3?'#2b13351c':'#ffa5541c';q.fillRect(a,b,w,rand()*3+.5);
 }
 for(const [f,c] of [[0,'#be432a'],[1,'#882a29'],[2,'#501b27']]){
  q.fillStyle=c;let j=0;
  while(j<2048){
   const w=5+rand()*44,h=rand()*54+12,edge=518+f*22+Math.sin(j*.02)*15;
   q.beginPath();q.moveTo(j-30,650);q.lineTo(j-6,edge);q.lineTo(j+w*.52,edge-h);
   q.lineTo(j+w*.8,edge-h*.6);q.lineTo(j+w*1.5,edge+10);q.lineTo(j+w*2,650);q.fill();j+=w;
  }
  for(let i=0;i<48;i++){
   const X=rand()*2048,Y=480+f*22-rand()*60;q.fillStyle=c;q.fillRect(X,Y,17,650-Y);
   q.fillRect(X-3,Y+3,23,9);q.fillRect(X+6,Y-14,1,18);
   q.fillStyle='#ffc05c';for(let j=0;j<5;j++)q.fillRect(X+j*3,Y+7,2,1);
  }
 }
 q.fillStyle='#421724';q.fillRect(0,639,2048,385);
 for(let i=0;i<2700;i++){q.fillStyle=i%3?'#ffcb8366':'#ffba5f';q.fillRect(rand()*2048,rand()*470+74,1,1);}
 const d=[],point=(u,v)=>{const a=(u-.5)*Math.PI*2,b=(.5-v)*Math.PI;return [Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b),u,v,0,1,0];};
 for(let i=0;i<96;i++)for(let j=0;j<32;j++){
  const a=point(i/96,j/32),b=point((i+1)/96,j/32),c=point((i+1)/96,(j+1)/32),e=point(i/96,(j+1)/32);
  d.push(...a,...b,...c,...a,...c,...e);
 }
 return {mesh:mesh9(d),t:tex(cv),sx:330,sy:330,sz:330,em:1,tint:C9.white};
}
const skyBefore9=renderDetachmentSky;
renderDetachmentSky=vp=>{
 if(activeLevel!==9)return skyBefore9(vp);
 if(f9.enclosed)return;
 const sky=f9.sky;
 Object.assign(sky,{x:player.x,y:player.y,z:player.z});
 gl.uniform1f(lavaTime235,f9.clock);gl.disable(gl.CULL_FACE);gl.depthMask(false);
 try{renderObj(sky,vp);}finally{gl.depthMask(true);gl.enable(gl.CULL_FACE);}
};
function landscape9(){
 f9.sky=horizon9();
 const rand=rand9(111),layers=[[],[],[]];
 const ridge=(x,z,w,y)=>{
  const n=8,s=rand()*5,dx=rand()*w*.7-w*.35;
  const ring=(u,scale)=>Array.from({length:n},(_,i)=>{
   const a=i*Math.PI*2/n+s,r=scale*(.73+rand()*.37);
   return [x+w*r*Math.cos(a)+dx*u,-31+(y+31)*u+rand()*w*.3,z+w*r*Math.sin(a)];});
  const rings=[ring(0,1.6),ring(.7,.7),ring(1,.32)];
  for(let j=0;j<n;j++){
   const k=(j+1)%n;
   for(let t=1;t<3;t++){
    const a=rings[t-1],b=rings[t];
    f5Quad207(layers[j%3],a[j],b[j],b[k],a[k],[a[j][0]-x,0,a[j][2]-z]);
   }
   f5Tri207(layers[2],rings[2][j],rings[2][k],[x+dx,y+w*.45,z],[0,1,0]);
  }
 };
 for(let i=-100;i<=300;i+=7)for(const s of [-1,1])ridge(i,s*(73+rand()*51),5+rand()*15,-18+rand()*48);
 for(const [x,z,w,h] of [[-8,42,14,12],[26,-42,9,20],[10,-50,10,3],[-16,-34,6,9],[48,43,6,0],[129,38,11,7],[187,50,14,17],[152,-63,11,9],[236,-35,13,23],[243,22,14,13]])ridge(x,z,w,h);
 for(const [i,a]of layers.entries())box9(0,0,0,1,1,1,[[.51,.24,.32,1],[.76,.35,.36,1],[.94,.51,.41,1]][i],false,.67,art9().rock,8).mesh=mesh9(a);
 box9(87,-29.5,0,580,1,400,[1,.81,.69,1],false,1,art9().lava,10);
 // Visible bridge footings and cliff-side foundations.
 for(const [x,z,w,d,y]of [[-42,0,35,18,0],[-20,0,9,14,0],[10,0,6,9,0],[37,0,5,15,3],[57,0,27,27,3],[68,-24,33,16,3],[48,21,8,8,3],[86,-5,13,14,3],[110,-5,4,6,3],[144,-5,6,8,3],[168,-5,24,24,3]]){
  box9(x,(y-31)/2,z,w,30+y,d,C9.metal,false,.48,art9().wall,3);
  box9(x,y-1.7,z,w+.6,.35,d+.6,C9.brass);
 }
 for(const [x,z,y,w]of [[17,-62,8,9],[49,-61,32,10],[5,56,25,8],[36,63,19,13],[116,59,39,12],[152,55,20,7],[210,-62,27,8],[234,54,34,10]]){
  box9(x,(y-30)/2,z,w*.8,y+30,w*.8,C9.metal,false,.55,art9().clad,3);
  for(let i=0;i<4;i++){
   box9(x,y-i*4,z,w+2,3,w+2,C9.dark,false,.62);
   box9(x,y-i*4+.4,z,w+2.1,.29,w+2.1,C9.warm,false,.95);
  }
  box9(x,y+5,z,.28,10,.28,C9.black);box9(x,y+10,z,.45,.45,.45,C9.warm,false,1);
 }
 for(const [x,z,y,w]of [[33,-61,4,32],[20,58,16,32],[134,57,9,36],[195,-62,13,30]]){
  box9(x,y,z,w,1.2,3,C9.dark);box9(x,y+.6,z,w,.18,3.2,C9.gold,false,.7);
 }
 for(let i=0;i<20;i++){
  const x=rand()*240-20,z=rand()>.5?39+rand()*30:-39-rand()*24,y=22+rand()*28,w=rand()*6+1;
  box9(x,y,z,w,w*.53,w*.74,C9.metal,false,.5,art9().wall,3).rot=rand()*3;
 }
}
