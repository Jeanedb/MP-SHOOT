// Exposed crossings share the same flat collision deck and drop line as the map.
// Crust and fault lines hug its surface. All the tall spurs sit out in the lava.
const rawStone319=new Set(['approach','petition','march','leave','return319','discipline']);
function faults319(g,x,z,xDir,zDir,length){
 const segment=(a,b,w,p)=>g.sweep([[...a,w],[...b,w*.8]],p,4,.2);
 for(let i=0;i<length;i++){
  let p=[x,.006,z];
  const w=.011+g.rnd()*.018;
  for(let k=0;k<5;k++){
   const q=[p[0]+xDir*.17+(g.rnd()-.5)*.25,.006,p[2]+zDir*.17+(g.rnd()-.5)*.27];
   segment(p,q,w*1.8,4);segment([p[0],.034,p[2]],[q[0],.034,q[2]],w*.58,k%4?5:7);
   p=q;
  }
  if(i===1)segment(p,[x+.19,.018,z+.68],.017,5);
  x=p[0];z=p[2];
 }
}
function crust319(g,r){
 const side=r.id==='return319',mid=side?70:(r.z+r.Z)/2;
 const at=(t,u)=>side?[mid+u,r.z+t]:[r.x+t,mid+u];
 const span=side?r.Z-r.z:r.X-r.x;
 for(let i=0;i<span;i++){
  for(const s of [-1,1]){
   const [x,z]=at(i+.5,s*3.22);
   g.crag(x,z,-2.24,.03+g.rnd()*.25,.66,.05,.07,i%2);
   if(i%3===1){
    const [a,b]=at(i+.5,s*2.88);
    faults319(f9.rock,a,b,side?-s:.38,side?.28:-s,2);
   }
  }
  if(i%2===1){
   const [x,z]=at(i,0);
   f9.pools.push([x,z,3.1,.28,.047,0]);
  }
 }
}
// The length of the approach is inside a dead thing. Break off a few ribs
// to keep the crown and the eclipse visible through the silhouette.
function ribs319(g,rock,x0,x1,z,high){
 const n=7,axis=[];
 for(let i=0;i<n;i++){
  const t=i/(n-1),x=x0+(x1-x0)*t,y=high+1.4*Math.sin(t*Math.PI)+g.rnd()*.45;
  axis.push([x,y,z,.46]);
  g.sweep([[x-.51,y,z,.56],[x,y,z,.72],[x+.5,y,z,.53]],2,8,.22,.86);
  g.sweep([[x,y+.12,z,.47],[x+.29,y+1.1,z,.21],[x+.99,y+2.61,z,.016]],6,7,.27);
  for(const d of [-1,1]){
   const X=x+(g.rnd()-.5)*.83;
   const pts=[[x,y,z,.65],[X,y-.22,z+d*1.64,.42],[X-.19,y-.59,z+d*2.86,.35],
    [X+.06,y*.81,z+d*4.43,.3],[X+.51,y*.62,z+d*5.07,.32],[X+.89,y*.46,z+d*5.26,.26],
    [X+1.18,y*.28,z+d*5.07,.21],[X+1.07,1.27,z+d*4.47,.31],[X+.27,-.69,z+d*3.75,.53]];
   if(i===2&&d>0||i===4&&d<0){pts.splice(5);pts[4][3]=.045;}
   g.sweep(pts,2,8,.17,.88);
   rock.crag(X+.36,z+d*4.1,-15,.26+g.rnd(),1.08,0,.12*d,i%2);
  }
 }
 g.sweep(axis,6,8,.23);
}
// The wall of hands uses the articulated hands from Beyond Jurisdiction.
// Keep each group separate so a distant cluster does not upload vertex data.
function reach319(rock,x0,x1,z,dense){
 const hands=forge312('stone',319+x0*43);
 const n=dense?9:5;
 for(const side of [-1,1]){
  for(let i=0;i<n;i++){
   const rnd=hands.rnd,x=x0+(x1-x0)*(i+.45*rnd()+.25)/n;
   const y=dense?rnd()*2.5-.76:rnd()*.77-.85;
   const size=(dense?2.25:1.56)+rnd()*1.32;
   const Z=z+side*(3.55+size*.59);
   rock.crag(x,Z,-10,y+1.45,1.49,0,side*.25,i%2);
   petitioner313(hands,[x,y,Z],size,[rnd()*.47-.24,.55+rnd()*.57,-side*.8],
    [-.9,.6,-side*.23],i%2?1:-1,true);
   if(dense&&i%2===0){
    const p=[x+.17,4.95+rnd(),Z+side*.65];
    rock.crag(p[0],p[2],10,p[1]-.62,.94,-.04,0);
    petitioner313(hands,p,size,[.3,-1,-side*.71],[-1,-.3,0],side,true);
   }
  }
 }
 hands.flush(13);
}
// Rough ceiling over the optional branch, open along the edges to the abyss.
function canopy319(g,x,z,w,d,h){
 const nx=Math.ceil(w/1.55),nz=Math.ceil(d/1.55);
 let prev;
 for(let i=0;i<=nx;i++){
  const row=[];
  for(let j=0;j<=nz;j++){
   const X=x+w*i/nx,Z=z+d*j/nz,Y=h+g.rnd()*1.46+.63*Math.sin(X*.7+Z*.15);
   row.push([X,Y,Z]);
   const chimney=x===46&&X>=54&&X<68&&Z>=-58&&Z<=-52;
   if(i&&j&&!chimney)g.quad(prev[j-1],prev[j],row[j],row[j-1],[0,-1,0],1);
   const aboveDesk=x===46&&X>51&&X<69&&Z< -48;
   if(!aboveDesk&&g.rnd()<.34){
    const k=g.rnd();
    g.crag(X,Z,Y+1.3,Y-1.25-k*2.61,.39+k*.63,g.rnd()-.5,g.rnd()-.5);
   }
  }
  prev=row;
 }
 if(x===46){
  // Three lift chains through a single iron-lined shaft. Leave clear headroom
  // above the registry sign and hide the cut edge of the basalt ceiling.
  for(const [X,Z,W,D] of [[60,-59.1,16,1.6],[60,-52.1,16,1.6],[52.8,-55.6,1.7,7],[67.2,-55.6,1.7,7]]){
   box9(X,17.5,Z,W,12.5,D,ink318);
   box9(X,11.24,Z,W+.17,.3,D+.17,C9.brass);
   box9(X,11.07,Z,W+.14,.07,D+.14,C9.warm,false,1);
  }
  box9(60,23.7,-55.6,16,.28,8,C9.warm,false,1);
 }
 for(const s of [0,1]){
  for(let i=0;i<=nx;i++)g.crag(x+i*w/nx,z+s*d,h-1.2,h+1.91+g.rnd()*2.8,1.36);
  for(let i=0;i<=nz;i++)g.crag(x+s*w,z+i*d/nz,h-1.2,h+2.52+g.rnd()*2.7,1.39);
 }
}
function inferno319(){
 const g=f9.rock,rock=forge312('stone',100319);
 for(const r of plan311.cells)if(rawStone319.has(r.id)&&r.zone==='air')crust319(rock,r);
 ribs319(g,rock,-20,-7,0,9.84);
 reach319(rock,-20,-7,0,false);
 ash314('stone',-21,-7,1,0);
 // A mortuary passage under the paperwork. A blood-red skylight opens on the court.
 canopy319(rock,26,-54,20,14,9.3);
 reach319(rock,26,46,-47,true);
 ash314('stone',26,46,1,-47);
 for(const side of [-1,1]){
  for(let i=0;i<7;i++){
   const x=27.5+i*2.6,z=-47+side*(7.4+rock.rnd()*.8);
   rock.crag(x,z,-28,11+rock.rnd()*3,2.21,0,-side*.73,i%2);
   if(i%3===1)rock.fall(x,z-side*1.48,6.2,1.17);
  }
 }
 // Approach to Operations. A broken chain, a seam of lava and two leaning piers.
 reach319(rock,26,46,0,false);
 ash314('stone',27,45,1,0);
 for(const side of [-1,1]){
  const x=side>0?32:41;
  rock.bank(x,side*12,-31,17,4.9,1,-side*1.9);
  rock.fall(x,side*8,11,3.2);
  chain312(g,[x,12,side*10],[x+1,1,side*6],.66);
  cage312(g,x+1,.52,side*6.35,1.06,[x,10,side*9],side>0?Math.PI:0);
 }
 // The prison has an audience. Lit stone and split falls behind the actual seal.
 rock.bank(10,81,-32,23,8,0,-3);
 skull312(g,12,14.4,69,6.45,Math.PI,.04,.22,true);
 for(const s of [-1,1]){
  rock.crag(10+s*10,69,-30,20,4.3,0,-1.67);
  rock.fall(10+s*9.64,65.39,13.63,4,-s*.96);
  chain312(g,[10+s*3,14,68],[10+s*14,1,63],.77,3.11);
  for(let i=0;i<5;i++)faults319(g,10+s*8,38+4.08*i,-s,.54,4);
 }
 // The flanks outside the office are revealed when the walls fall.
 for(const s of [-1,1]){
  const x=s>0?108:119;
  rock.bank(x,s*37,-32,18,12,1,-s*1.25);
  skull312(g,x,7.2,s*29,8.25,s>0?Math.PI:0,s*.16,.19,true);
  for(const d of [-1,1]){
   rock.crag(x+d*8,s*29,-30,11,5,1,0);
   rock.fall(x+d*8,s*25.8,9,4,1);
   chain312(g,[x+d*4.8,7.71,s*28],[x+d*11,-3,s*22],1.05,1);
   const h=forge312('stone',1119+x+d);
   petitioner313(h,[x+d*10,-3,s*25],8,[d*.12,.94,-s*.64],[0,-.15,-s],s*d,true);
   h.flush(13);
  }
 }
 for(let i=0;i<7;i++){
  const x=52+i*3.08;
  rock.crag(x,-66,-31,16+rock.rnd()*7,4,.4,-.67,i%2);
  if(i%2===1)rock.fall(x,-63.84,10.7,3.06);
 }
 rock.bank(80,-51,-32,20,5.5,1,-1);
 canopy319(rock,46,-62,31,26,12);
 for(let i=0;i<5;i++)rock.crag(45,-56-i,-30,15+rock.rnd()*3,2.56);
 // The two paths out of the hearing remain open at deck height.
 for(const x of [62,78])rock.bank(x,-26,-32,13,3.53,1,-.34);
 for(const x of [49,55,62,69,74]){
  faults319(g,x,-61,.2,1,5);
  faults319(g,x,-37,-.28,-1,4);
 }
 rock.flush(12);
}
