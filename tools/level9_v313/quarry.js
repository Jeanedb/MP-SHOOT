// Wall of Petitioners. Local v follows the arm, u crosses the knuckles,
// and w is the direction the palm faces. Finger joints curl toward the viewer.
function petitioner313(g,root,size,axis,facing,flip){
 const v=norm312(axis),u=norm312(cross312(v,facing)),w=cross312(u,v),rnd=g.rnd;
 const pt=(a,b,c,r)=>[...root.map((x,i)=>x+size*(flip*a*u[i]+b*v[i]+c*w[i])),r*size];
 const start=g.vertex();
 const shade=.76+rnd()*.53,k=(rnd()-.5)*.15;
 const limb=(points,pal,sides=6,power=1,flat=1)=>g.sweep(points,pal,sides,.07,power*shade,flat);
 // Elbow, forearm, narrow wrist. The palm is flattened across the fingers.
 const arm=[pt(k*2,-.14,-.14,.154),pt(k,.20,-.07,.132),pt(0,.44,0,.075),pt(0,.51,.02,.076)];
 if(root[2]>26)arm.unshift([root[0],root[1]-.5,30.24,size*.138]);
 else arm.unshift([root[0],root[1]-2.24,root[2],size*.166]);
 limb(arm,6,7,.73);
 const palm=[ [.435,.072,.059,0],[.536,.119,.063,.015],[.655,.142,.05,.023],[.69,.132,.039,.027] ];
 let prev;
 for(const [y,rx,rz,z]of palm){
  const ring=[];
  for(let j=0;j<10;j++){
   const a=j*TAU312/10;
   ring.push(pt(rx*Math.cos(a),y,rz*Math.sin(a)+z,0).slice(0,3));
  }
  const mid=pt(0,y,z,0);
  for(let j=0;j<10;j++){
   const m=(j+1)%10;
   if(prev)g.quad(prev[j],prev[m],ring[m],ring[j],vec312(ring[j],mid),6,.95*shade);
   if(y===.69)g.tri(ring[j],ring[m],mid.slice(0,3),v,6,.84*shade);
  }
  prev=ring;
 }
 const curl=rnd()*.71,spread=.44+.55*rnd();
 for(let i=0;i<4;i++){
  const x=(i-1.5)*.067,len=[.267,.324,.30,.226][i]*(.93+.11*rnd()),a=x*spread+.034*(rnd()-.5);
  const c=curl+.44*rnd(),h=.68-.01*Math.abs(i-1.2),d=.026;
  limb([pt(x,h-.03,d,.035),pt(x+a*.63,h+len*.43,d-.009,.029),
   pt(x+a,h+len*(.78-c*.08),d+.065*c,.024),
   pt(x+a*1.19,h+len*(1-c*.27),d+.145*c,.019),
   pt(x+a*1.22,h+len*(1.066-c*.32),d+.18*c,.009)],6,5,1.14);
 }
 limb([pt(-.064,.495,.024,.054),pt(-.147,.55,.057,.047),
  pt(-.207,.64,.097,.032),pt(-.215,.725,.153,.019)],6,6,1.04);
 g.hands.push({root,size,v,w,u,start,end:g.vertex()});
}
function petitions313(){
 const g=forge312('west',931),hands=forge312('west',371);
 // The long outer bank can be viewed face-on from the service crossing.
 // Offset rows break up the silhouette. The nearest reach stops short of the planks.
 for(let i=0;i<17;i++){
  const x=8.6+i*1.59,z=28.4+g.rnd()*.61,y=3.55+1.5*Math.sin(.7*i)+g.rnd()*1.36;
  g.sweep([[x,-31,z,2.4],[x-.33,-8,z,1.81],[x+.23,y-2,z,1.47],[x,y,z+.3,1.13],[x+.31,y+1,z+.5,.36]],i%2,7,.4,1.1);
  if(i%5===2)vent312(g,x,26.62,y-.36,.52,.37);
  for(let j=0;j<3;j++){
   const s=1.78+1.33*g.rnd(),t=i%2===j%2?1:-1;
   const r=[x+(g.rnd()-.5)*.92,y-.66-2.12*j,i>=13?28.48:27.7];
   petitioner313(hands,r,s,[g.rnd()-.5,.37+.87*g.rnd(),-.89],[t*.42,.51,-.28],t);
  }
 }
 // Giants rise through the lava between the two crossings.
 for(let i=0;i<12;i++){
  const x=14.5+1.6*i,z=11+2.5*g.rnd(),y=-3.8+2.9*g.rnd(),s=2.66+g.rnd()*3.06;
  g.crag(x,z,-31,y+.3,2.91,-.15,.3,i%2);
  petitioner313(hands,[x,y-.52,z],s,[.74*g.rnd()-.37,1,(g.rnd()-.5)*.74],[-.56,.12,i%3===0?1:-1],i%2?1:-1);
 }
 // A few individually silhouetted hands just below eye level at the first drop.
 for(const side of [-1,1])for(let i=0;i<5;i++){
  const x=-10+i*3,z=side*(7.22+g.rnd()*1.2),y=-3.75-g.rnd();
  g.crag(x,z,-31,y+.78,1.77,0,0,1);
  petitioner313(hands,[x,y,z],3.4+g.rnd()*2.25,[.33*g.rnd()-.28,1,-side*.34],[-.66,0,-side],i%2?1:-1);
 }
 hands.flush();g.flush();
 // One very official notice for the queue at the service crossing.
 box9(33.36,4.89,25.1,5.6,1.98,.28,C9.black);
 sign9(33.36,4.89,24.94,5.45,1.86,'REQUESTS FOR RELIEF|KEEP YOUR HAND RAISED|UNTIL ACKNOWLEDGED',false,'#ffda78','#391813');
 for(const x of [31.12,35.6])box9(x,4.86,26.49,.19,.32,2.93,C9.metal);
}
// The concrete shell keeps its interior faces. A separate broken rock skin
// wraps the entrance and encloses the roof. Its inner face follows the facade.
function escarpment313(g,x,roof,mid,half,dir){
 const rnd=g.rnd;
 // A continuous irregular mass behind the brows. No interior vertices
 // are allowed below the roof slab, even where the ceiling steps down.
 g.shape((a,y,z)=>[a,Math.max(roof+.09,y),mid===21?Math.max(15.06,z):z]);
 for(let i=-half;i<=half;i+=1.76){
  const z=mid+i,h=roof+2+(1-Math.abs(i)/half)*3.4+rnd()*3.45;
  g.sweep([[x+dir*.52,roof-.18,z,2.51],[x+dir*.45,h-1,z,1.96],[x-dir*1.53,h,z+.62,.48]],i>0?1:0,7,.57,.83);
  g.crag(x-dir*4,z,roof-1,h+1.4,3.64,-dir,.86,1);
 }
 g.shape(null);
}
// Project outcrops onto the exterior side of the wall at the cutting plane.
// Pillars taper toward each foundation, leaving the glass and signs clear.
function cut313(g,x,lo,hi,y,dir,depth){
 g.shape((a,b,c)=>[x+dir*Math.max(.035,Math.min(depth,(a-x)*dir)),hi===-10.29?Math.min(b,10.52+.58*Math.sin(c*1.49)+Math.max(0,c+15.5)):b,Math.max(lo,Math.min(c,hi))]);
 const w=hi-lo;
 for(let z=lo+.2;z<hi;z+=1.92){
  const f=1-Math.abs(2*(z-lo)/w-1),h=y-2+5*g.rnd()+1.8*f;
  const P=(t,v,a,r)=>[x+dir*t*depth,v,z+a,r];
  g.sweep([P(.4,-32,0,3.6),P(.32,2,.15,2.36),P(.33,h*.55,.45,2.6),
   P(.17,h*.77,-.38,2.47),P(.24,h,.56,1.96),P(.16,h+2,.24,.28)],z>0?1:0,7,.55,.87);
  g.crag(x+dir*depth*.54,z,-32,h*.68,2.8,-dir,.73,1);
 }
 g.shape(null);
}
function quarry313(){
 petitions313();
 const g=forge312('west',2931);
 escarpment313(g,42,17,0,13,-1);
 escarpment313(g,42,8,21,5.8,-1);
 cut313(g,42,-32,-10.29,14,-1,6.35);
 cut313(g,42,10.35,15.8,17,-1,1.78);
 cut313(g,42,26.44,35,13,-1,5.5);
 // An occupied observation slit cut through the north buttress.
 box9(35.99,7.3,-18.86,1.74,3.5,9.55,C9.metal,false,.36,art9().clad,3);
 box9(35.14,7.4,-18.86,.49,1.4,9.37,C9.black);
 for(const y of [5.64,9.02])box9(35.73,y,-18.86,2.7,.35,10.4,C9.metal);
 for(let i=0;i<8;i++)box9(34.86,7.41,-22.68+i*1.09,.08,.76,.85,i===3||i===5?C9.dark:[1,.54,.19,1],false,.91);
 g.bank(48,35,-32,16,6,1,1);
 g.crag(45,30,-32,14,4.1,-.4,2,0);
 vent312(g,41.7,30.6,8.7,.91,.32);
 g.flush();
 const east=forge312('east',953);
 escarpment313(east,150,10,-5,5,1);
 cut313(east,145,-24,-10.32,15,1,4.48);
 cut313(east,145,.32,14,13,1,4.48);
 east.flush();
}
// Precompute the offset to a clenched pose in each arm's local frame.
// Blend one contiguous position stream at 15 Hz. The original room meshes
// and the shader shared with the other floors remain untouched.
function clenched313(rest,hands){
 const offset=new Float32Array(rest.length);
 for(const {start,end,root,size,v,w,u} of hands){
  for(let j=start;j<end;j+=8){
   const dx=rest[j]-root[0],dy=rest[j+1]-root[1],dz=rest[j+2]-root[2];
   const along=(dx*v[0]+dy*v[1]+dz*v[2])/size;
   const forward=(dx*w[0]+dy*w[1]+dz*w[2])/size;
   const wrist=Math.max(0,along-.44),finger=Math.max(0,along-.68);
   const angle=.17*Math.min(1,wrist*7)+.95*Math.min(1,finger*4);
   const curl=.16*wrist+finger*Math.sin(angle);
   const lift=.085*Math.max(0,along)-finger*(1-Math.cos(angle))-Math.sin(angle)*(forward-.02);
   for(let i=0;i<3;i++)offset[j+i]=size*(w[i]*curl+v[i]*lift+u[i]*.07*wrist);
  }
 }
 return offset;
}
function grasp313(o){
 const tick=Math.floor(f9.clock*15);
 if(o.tick313===tick||player.x>50)return;
 o.tick313=tick;
 const {buf,data:rest}=o.mesh,hands=o.petitions313;
 const delta=o.curl313??=clenched313(rest,hands);
 const frame=o.frame313??=new Float32Array(rest);
 for(const {start,end,root,size} of hands){
  const pulse=Math.sin(.066*tick*(1+size*.24)+root[0]*2.73+root[1]);
  const t=(.5+pulse*.5)**2;
  for(let j=start;j<end;j+=8){
   frame[j]=rest[j]+t*delta[j];frame[j+1]=rest[j+1]+t*delta[j+1];frame[j+2]=rest[j+2]+t*delta[j+2];
  }
 }
 gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 gl.bufferSubData(gl.ARRAY_BUFFER,0,frame);
}
