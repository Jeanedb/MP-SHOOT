// V312. Static, world-space geometry. Bake facet lighting and volcanic
// underlight into one procedural atlas to keep the shared shader intact.
const TAU312=2*Math.PI;
function atlas312(){
 if(atlas312.cache)return atlas312.cache;
 const rand=rand9(502),bands=[
  [[21,10,18],[156,70,46]],  // iron-rich strata
  [[13,8,15],[93,52,54]],    // basalt
  [[54,23,21],[255,217,153]],// old ivory
  [[18,9,14],[125,83,56]],   // pitted iron
  [[9,5,10],[56,21,22]],     // recesses
  [[45,7,6],[253,86,21]],    // hot stone
  [[33,16,18],[203,134,86]], // mineralized bone
  [[125,15,1],[255,222,88]]  // embers
 ];
 const paint=tex(tc(512,(q,n)=>{
  const im=q.createImageData(n,n);
  for(let i=0;i<8;i++)for(let j=0;j<16;j++){
   const [a,b]=bands[i],t=j/15;
   for(let y=0;y<64;y++)for(let x=0;x<32;x++){
    const k=4*((64*i+y)*n+x+32*j),u=x+.08*y+1.3*Math.sin(y*.23+x*.13);
    const f=1+(rand()-.54)*.25+.07*Math.sin(u*1.51)+.05*Math.sin(y*.63+u*.23)+(rand()<.026?-.31:0);
    for(let c=0;c<3;c++)im.data[k+c]=f*(a[c]+(b[c]-a[c])*t);
    im.data[k+3]=255;
   }
  }
  q.putImageData(im,0,0);
 }));
 const lava=tex(tc(128,(q,n)=>{
  const im=q.createImageData(n,n);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const a=TAU312*x/n,b=TAU312*y/n,k=(y*n+x)*4,u=a+.018*Math.sin(2*b+3*a);
   const hot=.56+.19*Math.sin(u*6+b)+.13*Math.sin(u*16-2*b)+.12*Math.cos(11*u+b)+.27*(rand()-.5);
   im.data[k]=154+hot*196;im.data[k+1]=4+hot**2*215;im.data[k+2]=4+Math.max(0,hot-.72)*230;im.data[k+3]=255;
  }
  q.putImageData(im,0,0);
 }));
 return atlas312.cache={paint,lava};
}
function visible312(section){
 if(f9.enclosed||f9.inStacks)return false;
 // The screening room, command hall and office windows have long sightlines.
 // Withdraw the detailed meshes only across a solid intervening room.
 return section==='west'?player.x<80:section==='east'?player.x>68:true;
}
function vec312(a,b){return [a[0]-b[0],a[1]-b[1],a[2]-b[2]];}
function dot312(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
function norm312(v){const d=Math.sqrt(dot312(v,v))||1;return v.map(a=>a/d);}
function cross312(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function forge312(section,seed){
 const rnd=rand9(seed),faces=[],flow=[];
 function tri(a,b,c,out,pal,power=1){
  let n=norm312(cross312(vec312(b,a),vec312(c,a)));
  if(dot312(n,out)<0){[b,c]=[c,b];n=n.map(v=>-v);}
  const y=(a[1]+b[1]+c[1])/3;
  const under=Math.max(0,-n[1]),rim=Math.max(0,n[1]*.69+n[0]*.56-n[2]*.37);
  let value=.16+rim*.57+under*.42+.11*rnd();
  if(pal===2||pal===6)value=.53+rim*.38+.16*n[1]+.12*rnd();
  if(pal===3)value=.09+rim*.63+under*.29+.10*rnd();
  if(pal===5||pal===7)value=.55+.45*rnd();
  if(pal<2&&y< -5)value+=Math.min(.35,-(y+5)*.021);
  const col=Math.min(15,Math.max(0,Math.round(value*power*15)));
  const flip=rnd()>.5;
  for(const [p,u,v]of [[a,.04,.05],[b,.50,.96],[c,.96,.05]])
   faces.push(...p,(col+(flip?1-u:u))/16,(pal+v)/8,...n);
 }
 function quad(a,b,c,d,normal,pal,power){tri(a,b,c,normal,pal,power);tri(a,c,d,normal,pal,power);}
 // Tapered polygon sweeps for rock columns, links, spines and curved bones.
 function sweep(points,pal,sides=7,rough=0,power=1,flat=1){
  let u,prev;
  for(let j=0;j<points.length;j++){
   const p=points[j],t=norm312(vec312(points[Math.min(j+1,points.length-1)],points[Math.max(0,j-1)]));
   if(!u)u=Math.abs(t[0])<.88?[1,0,0]:[0,0,1];
   const w=norm312(cross312(t,u));u=norm312(cross312(w,t));
   const ring=[];
   for(let k=0;k<sides;k++){
    const a=TAU312*k/sides,r=p[3]*(1+rough*(rnd()-.5)),c=Math.cos(a)*r,s=Math.sin(a)*r*flat;
    ring.push(u.map((d,i)=>p[i]+d*c+w[i]*s));
   }
   for(let k=0;k<sides;k++){
    const h=(k+1)%sides;
    if(prev)quad(prev[k],prev[h],ring[h],ring[k],vec312(ring[k],p),pal,power);
    if(!j||j===points.length-1)tri(ring[k],ring[h],p.slice(0,3),j?t:t.map(q=>-q),pal,power);
   }
   prev=ring;
  }
 }
 function crag(x,z,base,top,w,dx=0,dz=0,pal=0){
  const h=top-base,k=.42+rnd()*.26;
  const path=[[0,1.28],[k*.62,1.08],[k,.83],[k+.11,.90],[.9,.48],[.98,.30],[1,.05]];
  sweep(path.map(([f,r])=>[x+f*dx+w*(rnd()-.5)*.35,base+h*f,z+f*dz+w*(rnd()-.5)*.28,w*r]),pal,7,.64,.69+.48*rnd());
 }
 function bank(x,z,base,top,w,dx=0,dz=0){
  crag(x,z,base,top,w,dx,dz);
  for(let i=0;i<7;i++){
   const a=i*2.4,r=w*(.62+.36*rnd());
   crag(x+r*Math.cos(a),z+r*Math.sin(a),base,base+(top-base)*(.45+.55*rnd()),w*(.25+.32*rnd()),dx*.8,dz*.8,i%2);
  }
 }
 // Directional molten ribbons. Material 11 uses MP SHOOT's time uniform.
 function fall(x,z,y,width,drift=0){
  const knots=[[y,.64,0],[y-.45,1,.08],[y-2,.83,.27],[(y-31)/2,.62,.75],[-31,.7,1]];
  for(let j=0;j<3;j++){
   let prev;
   for(const [Y,r,t]of knots){
    const X=x+width*(j-1)*.38+drift*t,Z=z+(j===1?.12:0),w=r*width*(j===1?.32:.09);
    const l=[X-w,Y,Z],h=[X+w,Y,Z+.1];
    if(prev)for(const side of [-1,1])f5Quad207(flow,...prev,h,l,[0,0,side]);
    prev=[l,h];
   }
  }
 }
 function flush(){
  const t=atlas312();
  for(const [data,tex,mat]of [[faces,t.paint,0],[flow,t.lava,11]]){
   if(!data.length)continue;
   const o=box9(0,0,0,1,1,1,C9.white,false,1,tex,mat);
   o.mesh=mesh9(data);o.inferno312=section;o.f5Moving=true;
   // Already one batched mesh. Frustum testing uses its actual world bounds.
  }
 }
 return {rnd,tri,quad,sweep,bank,crag,fall,flush};
}
