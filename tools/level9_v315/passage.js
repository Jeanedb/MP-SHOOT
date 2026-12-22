// Executive Access. An arch is five metres long. Every eastward step beyond
// the landing moves the repeating stonework past the player by that distance.
// Westward motion is always ordinary movement, including backpedalling.
const period315=5, lip315=102, landing315=105.25;
function advance315(){
 if(f9.order||player.x<=landing315||player.z< -9||player.z> -1||player.x>112)return;
 const d=player.x-landing315;
 player.x=landing315;
 const h=f9.hall;
 h.phase=(h.phase+d)%period315;
 h.walked+=d;
 if(!h.noticed&&h.walked>=period315*2){
  h.noticed=true;
  hudToast('NO FORWARDING ADDRESS','Turn back. Collect your posting order at Central Registry.','standard',3.5);
 }
}
function hallMesh315(n,vanish){
 const data=[];
 // First texture coordinate carries a material index. Second is the unshifted
 // stone coordinate, so the stripes, cracks and lights move with each arch.
 function face(a,b,c,d,normal,kind){
  const i=data.length;
  f5Quad207(data,a,b,c,d,normal);
  for(let k=i;k<data.length;k+=8){
   data[k+3]=kind;data[k+4]=data[k]-lip315;
  }
 }
 function stone(x,y,z,w,h,d,kind){
  const a=x-w/2,b=x+w/2,l=y-h/2,r=y+h/2,u=z-d/2,v=z+d/2;
  for(const s of [-1,1]){
   const X=s<0?a:b,Y=s<0?l:r,Z=s<0?u:v;
   face([X,l,u],[X,l,v],[X,r,v],[X,r,u],[s,0,0],kind);
   face([a,Y,u],[b,Y,u],[b,Y,v],[a,Y,v],[0,s,0],kind);
   face([a,l,Z],[a,r,Z],[b,r,Z],[b,l,Z],[0,0,s],kind);
  }
 }
 for(let i=0;i<n;i++){
  const x=lip315+i*period315,X=x+period315;
  face([x,3.016,-7],[X,3.016,-7],[X,3.016,-3],[x,3.016,-3],[0,1,0],0);
  face([x,6.41,-7],[X,6.41,-7],[X,6.41,-3],[x,6.41,-3],[0,-1,0],1);
  const a=x+1.55;
  for(const s of [-1,1]){
   const z=-5+s*2;
   face([x,3,z],[X,3,z],[X,6.43,z],[x,6.43,z],[0,0,-s],1);
   // Iron shoes and paired strips of molten metal in the buttresses.
   stone(a,4.42,z-s*.08,.46,2.84,.18,2);
   stone(a,3.25,z-s*.12,.62,.5,.26,1);
   for(const d of [-.19,.19])stone(a+d,4.69,z-s*.18,.033,1.97,.043,3);
   stone(a,4.71,z-s*.19,.091,.83,.065,4);
   for(const h of [3.52,5.73])stone(a,h,z-s*.11,.56,.09,.21,3);
   // The sloped shoulders project well above the player's head.
   for(let j=0;j<4;j++)stone(a,5.84+.147*j,z-s*(.16+.14*j),.54,.154,.34+j*.279,2);
   stone(x+2.5,3.032,z-s*.53,5,.022,.042,3);
   stone(x+2.5,3.037,z-s*.49,5,.018,.023,4);
  }
  stone(a,6.293,-5,.5,.23,2.15,2);
  stone(a,6.126,-5,.34,.123,1.07,3);
  stone(a,6.05,-5,.215,.047,.87,5);
 }
 if(vanish){
  const x=lip315+n*period315;
  face([x,3,-7],[x,6.42,-7],[x,6.42,-3],[x,3,-3],[-1,0,0],6);
 }
 return {x:0,y:0,z:0,sx:1,sy:1,sz:1,t:basalt314(),tint:C9.white,mesh:mesh9(data),fp112Material:15};
}
function executive315(){
 f9.hall={phase:0,walked:0,noticed:false,loop:hallMesh315(17,true),straight:hallMesh315(2,false)};
 // The backing rock is outside the passage and matches the narrow opening.
 for(const z of [-7.09,-2.91])box9(107,5.15,z,10,4.32,.18,C9.white,true,1,basalt314(),12);
 // A landmark seen over the shoulder, even after several minutes walking.
 for(const z of [-7.34,-2.66]){
  box9(101.5,4.61,z,.33,3.22,.4,C9.dark,true);
  for(const y of [3.32,4.48,5.94])box9(101.5,y,z,.38,.105,.45,C9.brass);
  box9(101.5,5.17,z,.39,1.05,.113,C9.cyan,false,1);
 }
 box9(101.48,5.91,-5,.47,.644,4.66,C9.dark);
 sign9(101.22,5.91,-5,3.91,.54,'LAST PARADE    /    48 m');
 sign9(101.74,5.91,-5,3.91,.54,'←  CENTRAL REGISTRY   /   A7',true,'#b5ffff');
}
function hallView315(vp){
 if(player.x<38||player.x>166||f9.inStacks)return;
 const h=f9.hall;
 if(f9.order){renderObj(h.straight,vp);return;}
 if(player.x>landing315+.1)return;
 // Perspective along a ray is unchanged when its depth is compressed.
 // Fit the extra arches inside the existing 10 m bay, so nothing clips
 // against or projects past the real passage into the Narrows.
 const k=1/(111-player.x),m=m4(),clip=m4();
 id(m);
 for(const [i,e]of [player.x,player.y,player.z,1].entries()){
  m[i]+=e*k;m[12+i]-=e*k*lip315;
 }
 mul(clip,vp,m);
 h.loop.x=-h.phase;
 renderObj(h.loop,clip);
}
