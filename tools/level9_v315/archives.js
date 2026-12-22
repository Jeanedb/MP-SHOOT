// The playable level crosses a shaft. All distant tiers share one mesh and
// a mipmapped drawer atlas, so the number of collision objects stays small.
function records315(){
 if(records315.texture)return records315.texture;
 const rand=rand9(641);
 const t=tex(tc(512,q=>{
  q.fillStyle='#100f12';q.fillRect(0,0,512,512);
  for(let i=0;i<4;i++)for(let j=0;j<6;j++){
   const x=i*128,y=Math.round(j*512/6);
   q.fillStyle=['#5c6968','#77796a','#7e887b','#56605d','#575856'][Math.floor(rand()*5)];
   q.fillRect(x+3,y+4,122,78);
   q.fillStyle='#bbad88';q.fillRect(x+3,y+4,122,3);
   q.fillStyle='#262931';q.fillRect(x+4,y+78,119,4);
   q.fillStyle='#2c2721';q.fillRect(x+32,y+15,64,24);
   q.fillStyle='#d6a766';q.fillRect(x+34,y+16,60,21);
   q.fillStyle='#e4dabc';q.fillRect(x+37,y+19,54,15);
   q.fillStyle='#1e1719';q.font='bold 12px monospace';q.fillText('A7-'+(j*4+i+101),x+41,y+31);
   q.fillRect(x+38,y+51,52,15);q.fillStyle='#b18548';q.fillRect(x+38,y+48,52,8);
   q.fillStyle='#ffdea2';q.fillRect(x+38,y+48,52,2);
   if(rand()<.28){q.fillStyle='#8e2717';q.fillRect(x+94,y+17,18,9);}
   for(let k=0;k<110;k++){
    q.fillStyle=k%2?'#00000021':'#dfd6bb20';q.fillRect(x+rand()*125,y+rand()*82,rand()*7+1,1.6);
   }
  }
 }));
 gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 return records315.texture=t;
}

function infinite315(){
 const data=[],lo=-154,hi=158;
 // Material keys are carried in the first UV component.
 function panel(x,z,X,Z,b,t,kind,normal){
  const start=data.length;
  f5Quad207(data,[x,b,z],[x,t,z],[X,t,Z],[X,b,Z],normal);
  for(let k=start;k<data.length;k+=8)data[k+3]=kind;
 }
 function slab(x,z,X,Z,y,kind,dir){
  const i=data.length;
  f5Quad207(data,[x,y,z],[X,y,z],[X,y,Z],[x,y,Z],[0,dir,0]);
  for(let k=i;k<data.length;k+=8)data[k+3]=kind;
 }
 function beam(x,z,X,Z,y,t,kind,caps=true){
  panel(x,z,X,z,y,y+t,kind,[0,0,-1]);panel(x,Z,X,Z,y,y+t,kind,[0,0,1]);
  panel(x,z,x,Z,y,y+t,kind,[-1,0,0]);panel(X,z,X,Z,y,y+t,kind,[1,0,0]);
  if(caps){slab(x,z,X,Z,y,kind,-1);slab(x,z,X,Z,y+t,kind,1);}
 }
 // The four perimeter faces turn into drawers high above the rock chamber.
 // Below the walkways the lining starts just under the surface of the deck.
 for(const [b,t] of [[lo,-2.38],[10,hi]]){
  panel(54.62,15.62,54.62,60.38,b,t,0,[1,0,0]);
  panel(99.38,15.62,99.38,60.38,b,t,0,[-1,0,0]);
  panel(54.62,15.62,99.38,15.62,b,t,0,[0,0,1]);
  panel(54.62,60.38,99.38,60.38,b,t,0,[0,0,-1]);
 }
 slab(54,15,100,61,hi,6,-1);slab(54,15,100,61,lo,6,1);
 // A narrower well below the working galleries. The rims sit under the
 // existing rock edges and leave the main ramps entirely clear.
 for(const x of [61.94,92.06])panel(x,24.94,x,53.06,lo,2.63,0,[Math.sign(77-x),0,0]);
 for(const z of [24.94,53.06])panel(61.94,z,92.06,z,lo,2.63,0,[0,0,Math.sign(39-z)]);
 const stacks=[[63.12,42.84,69.74,48.44],[84.26,42.84,90.88,48.44]];
 // Upright filing towers over the lower galleries, with projecting bands.
 for(const [x,z,X,Z] of stacks){
  beam(x,z,X,Z,lo,hi-lo,0,false);
  for(const a of [x,X])for(const b of [z,Z])beam(a-.1,b-.1,a+.1,b+.1,lo,hi-lo,1,false);
  for(let y=-138;y<=138;y+=8){
   beam(x-.19,z-.19,X+.19,Z+.19,y,.22,1);
   beam(x-.2,z-.2,X+.2,Z+.2,y+.19,.061,2);
   for(const a of [x+.5,X-.5])beam(a-.07,z-.12,a+.07,z-.04,y+.33,.24,4);
   beam(x+1.86,z-.13,X-1.86,z-.02,y+6.65,.098,3);
  }
 }
 // Stack faces visible at the entrances reach unbroken into the high tiers.
 for(const x of [54.71,99.29])for(const z of [31,43,55])
  beam(x-.41,z-4.84,x+.41,z+4.84,3,hi-3,0,false);
 for(const x of [61,72,83,94])for(const z of [15.72,60.28]){
  if(z<16&&x===83)continue;
  beam(x-4.93,z-.42,x+4.93,z+.42,5.5,hi-5.5,0,false);
 }
 // Each level has its own balcony. Cold service lamps above, amber below.
 for(let y=-138;y<=138;y+=8){
  if(y>-9&&y<10)continue;
  const upper=y>0,x=upper?55.24:62.05,X=154-x,z=upper?16.26:25.05,Z=upper?59.74:52.95;
  for(const s of [-1,1]){
   const a=s<0?x:X-1.03,b=s<0?z:Z-1.03;
   beam(a,z,a+1.03,Z,y,.26,1);
   beam(x,b,X,b+1.03,y,.26,1);
   for(const h of [.34,1.19]){
    beam(a+.47,z,a+.61,Z,y+h,.063,2);
    beam(x,b+.47,X,b+.61,y+h,.063,2);
   }
   for(let j=0;j<5;j++){
    const u=x+(X-x)*(j+.5)/5,v=z+(Z-z)*(j+.5)/5;
    beam(a+.43,v-.057,a+.56,v+.057,y+.27,.96,1,false);
    beam(u-.057,b+.43,u+.057,b+.56,y+.27,.96,1,false);
    const light=(j+(y+2)/8+s)%3===0?4:upper?5:3;
    // The inspection pane shows the top of each lower landing.
    const faceY=upper?y-.091:y+.251;
    beam(a-.013,v-1.14,a+1.044,v+1.14,faceY,.094,light);
    beam(u-1.14,b-.013,u+1.14,b+1.044,faceY,.094,light);
   }
  }
 }
 // The lower crossing has a clear view between both sets of lift cables.
 for(const x of [63.5,90.5])for(const z of [32.6,41.43]){
  beam(x-.063,z-.063,x+.063,z+.063,lo,hi-lo,2,false);
  for(let y=-94;y<99;y+=8)beam(x-.12,z-.12,x+.12,z+.12,y,.43,1);
 }
 const o=box9(0,0,0,1,1,1,C9.white,false,1,records315(),16);
 o.mesh=mesh9(data);o.f5Moving=true;
}

function archives9(){
 lamp9(48,21,8,7);
 sign9(48,5.2,26.3,8,1.6,'A7   /   RECORDS RETENTION|ETERNITY PLUS SEVEN YEARS',false);
 f9.vaultBuild=true;
 infinite315();
 for(const x of [59,77,95])for(const z of [20,37,57])lamp9(x,x===77&&z===37?32:z,154,9.6,4.4);
 for(const x of [66.43,87.57]){
  sign9(x,2.55,42.78,4.6,2.65,x<77?'A|01 — 46':'B|47 — ∞',false);
 }
 sign9(77,7.9,59.56,10,2.2,'CENTRAL REGISTRY|POSTING ORDERS',false,'#ffcf68');
 for(const x of [75.5,78.5])box9(x,4.8,58,.14,3.6,.14,C9.cyan,false,1);
 terminal9(77,3,58,'A7|ORDER|09');
 f9.vaultBuild=false;
}
