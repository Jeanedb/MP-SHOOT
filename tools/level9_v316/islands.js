// Eroded pedestals under both outstations. Keep all of the ridges outside
// the usable floors, including the low points of the suspension bridges.
function islands316(){
 const g=forge312('north',9637),rand=g.rnd;
 function base(x,z,X,Z,y){
  const a=(x+X)/2,b=(z+Z)/2,dx=(X-x)*.5,dz=(Z-z)*.5;
  const ring=[];
  for(const [h,r]of [[y-.94,1],[y-2,1.014],[-7,.73],[-18,.96],[-32,1.33]]){
   const row=[];
   for(let i=0;i<32;i++){
    const angle=i*TAU312/32,c=Math.cos(angle),s=Math.sin(angle),m=r/Math.max(Math.abs(c),Math.abs(s));
    const jitter=h< -4?rand()*.24:.013*rand();
    row.push([a+dx*c*(m+jitter),h-jitter*9,b+dz*s*(m+jitter)]);
   }
   const prev=ring.at(-1);
   if(prev)for(let i=0;i<32;i++){
    const j=(i+1)%32;g.quad(prev[i],prev[j],row[j],row[i],[row[i][0]-a,0,row[i][2]-b],i%2);
   }
   ring.push(row);
  }
 }
 for(const name of ['appeals','disposal','omens','radio','comms','brief','risk']){
  const {x,z,X,Z,y,roof}=plan311.index[name];
  base(x,z,X,Z,y);
  g.shape((a,b,c)=>[Math.max(x+.02,Math.min(X-.02,a)),Math.max(roof+.02,b),Math.max(z+.02,Math.min(Z-.02,c))]);
  for(let i=x+1;i<X;i+=2.1)for(let j=z+1;j<Z;j+=2.25){
   const k=Math.min(i-x,X-i,j-z,Z-j);
   const h=roof+.6+rand()*2.8+Math.max(0,k*.77);
   g.crag(i,j,roof+.03,h,1.44+rand(),.24,-.36,i%2?1:0);
  }
 }
 g.shape(null);
 // Iron chains run between the tooth-like outcrops above the signal route.
 for(const [x,z,r,h] of [[46,-57,3,24],[68,-60,1.91,17],[78,-61,1.55,23],[94,-55,3.2,27],
   [91,-44,2.55,15],[53,-54,1.61,13],[73,-43,2.62,12],[-24,16,2,15],[-11,30,1.94,14],[-8,17,1.23,7]]){
  // Distort each column against the exterior wall in the narrow gaps.
  g.shape((a,b,c)=>{
   if(x>0)return [x+Math.min(1,2.65/r)*(a-x),b,Math.min(-36.02,Math.max(-59.98,c))];
   return x===-24?[a,b,Math.min(18.98,c)]:[Math.max(-12.98,a),b,c];
  });
  g.crag(x,z,-32,h,r,.43,.61,1);
  for(let j=0;j<6;j++){
   const d=j*TAU312/6;
   g.crag(x+Math.cos(d)*r,z+Math.sin(d)*r,-31,h*(.45+.48*rand()),.46*r,-.21,.17);
  }
  g.shape(null);
 }
 g.flush(12);
 const t=forge312('north',6544);
 chain312(t,[46,21,-57],[78,20,-61],.32,4.1);
 chain312(t,[78,19,-61],[94,22,-55],.26,5.1);
 chain312(t,[-24,13,16],[-11,12,30],.19,1.1);
 cage312(t,73,5.9,-59.95,1.03,[73,17.83,-60.36],-1.41);
 cage312(t,89,3.25,-56.88,1.21,[89,16.86,-56.88],-1.48);
 vent312(t,73,-45.17,6.91,1.11,.38);
 vent312(t,-9.55,29.5,7.62,1.28,.61);
 // Beyond the north windows, a mass of chained rock catches the last light.
 t.bank(68,-92,-31,11,8);
 skull312(t,69,9.42,-85,5.61,.09,-.15,.12,true);
 chain312(t,[47,19,-94],[93,21,-96],.42,6);
 for(const x of [47,93])t.bank(x,-95,-31,27,6);
 for(const x of [63,73])vent312(t,x,-85.3,8,.75,.72);
 t.flush();
}
