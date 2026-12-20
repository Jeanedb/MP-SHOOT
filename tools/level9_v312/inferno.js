// Branching volcanic shelves frame the original eclipse. All rock, cages
// and fossils are outside the deck or fixed to existing architectural props.
function landscape9(){
 f9.sky=horizon9();
 const far=forge312('rim',547);
 for(let x=-112;x<=290;x+=13)for(const side of [-1,1]){
  const z=side*(86+far.rnd()*37),h=far.rnd()*35-13;
  far.crag(x,z,-34,h,10+far.rnd()*14,far.rnd()*15-9,-side*10,1);
  far.crag(x+5,z,-30,h+6,6,8,-side*12);
 }
 far.flush();
 box9(87,-29.5,0,580,1,400,[1,.73,.62,1],false,1,art9().lava,10);
 for(const [x,z,w,d,y]of [[-42,0,35,18,0],[-20,0,9,14,0],[10,0,6,9,0],[37,0,5,15,3],[57,0,27,27,3],[68,-24,33,16,3],[48,21,8,8,3],[86,-5,13,14,3],[110,-5,4,6,3],[144,-5,6,8,3],[168,-5,24,24,3]]){
  box9(x,(y-31)/2,z,w,30+y,d,[.52,.40,.34,1],false,.56,art9().clad,3);
  box9(x,y-1.7,z,w+.6,.35,d+.6,C9.brass);
 }
 westChasm312();eastChasm312();
}
// A low vault built into opposing rock fins. Uneven teeth grow down from
// the underside and up from the lava, leaving pockets of fire between them.
function cavern312(g,x,z,w,y,side){
 const a=x-w,b=x+w;
 for(const i of [-1,1]){
  g.bank(x+i*w,z+side*4,-33,y+6+g.rnd()*7,w*.41,-i*2,-side*2);
  g.crag(x+i*w*.68,z,-31,y*.62,3,-i*2,0,1);
 }
 g.sweep([[a,y-1,z,6],[a+w*.52,y+3,z+side,6.4],[x,y+5,z+side*3,6],[b-w*.4,y+2,z,5.4],[b,y-1,z,5.8]],1,10,.78);
 for(let i=0;i<18;i++){
  const u=g.rnd()*2-1,h=y+3-u*u*4,r=.55+g.rnd()*2.1;
  g.crag(x+w*u,z+g.rnd()*3,h,h-r*(2+g.rnd()*4),r,g.rnd()*3-1,-side*r*.8,i%2);
  g.crag(x+w*u,z-side*3,-33,-21+g.rnd()*20,r*1.53,-u*2,-side*2);
 }
 for(let i=0;i<5;i++){
  const p=x+(i-2)*w*.28;
  g.fall(p,z+side*6,y+1,g.rnd()*2.1+.36,g.rnd()*1.7-1);
 }
}
function ribs312(g,x,z,y,length,side,count){
 for(let i=0;i<count;i++){
  const a=x+i*3.9,h=length*(.62+.4*Math.sin((i+.4)*Math.PI/count)),w=1.15+g.rnd()*.46;
  const bend=(u,v,t,r)=>[a+u,y+v*h,z+side*t*h,w*r];
  const path=[bend(1,-.46,.14,1.14),bend(0,0,.06,1.3),bend(-1,.21,.10,1.04),bend(-1.4,.50,.07,.85),
   bend(-1.1,.77,-.03,.63),bend(-.4,.92,-.19,.46)];
  if(i===1||i===count-1)path.pop();
  else path.push(bend(.58,1,-.39,.06));
  g.sweep(path,6,8,.28,.96);
 }
}
// Channels spill over a dark stone lip. Stay well below the playable
// surface when a vent is at the foot of a formation.
function vent312(g,x,z,y,w,drift=0){
 const back=z<0?-1:1;
 g.sweep([[x,-32,z+back*w*1.9,w*2.7],[x+drift*2,y-5,z+back*w*1.56,w*1.73],
  [x,y-.55,z+back*w,w*1.23],[x,y+.65,z+back*w*1.46,w*.78]],1,8,.36);
 g.sweep([[x,y+.1,z+back*w*1.28,w*.36],[x,y+.1,z,w*.38],[x,y-.6,z,w*.25]],5,7,.23);
 g.fall(x,z,y,w,drift);
}
// Broken masonry climbs away from the land without any supports.
// Each section has a broad cap and a fractured, narrowing rock underside.
function span312(g,x,z,y,count,rise){
 for(let i=0;i<count;i++){
  const a=x+5.2*i,b=y+i*rise,c=z+Math.sin(i*.84)*1.4;
  if(i===2||i===6)continue;
  g.crag(a,c,b,b-3-g.rnd()*5,1.94,.65,-.4,1);
  box9(a,b+.27,c,4.8,.62,4.2,C9.dark,false,.69,art9().clad,3);
  for(const side of [-1,1]){
   box9(a,b+.84,c+side*1.85,4.85,.58,.4,C9.metal,false,.44);
   box9(a+1.84,b+1.34,c+side*1.85,.66,1.6,.71,C9.dark);
  }
  if(i%3===1)chain312(g,[a,b,c],[a,b-9,c],.23);
 }
}
function westChasm312(){
 const g=forge312('west',284);
 // Bone and iron are framed against a curtain of black basalt on the north bank.
 g.bank(11,-27,-34,12,8,1,2);
 g.bank(-10,-32,-34,25,8,3,2);
 g.bank(-28,-22,-32,17,7,3,1);
 g.bank(32,-37,-33,8,6,-4,3);
 g.bank(7,-20,-31,.5,5,-.8,1.3);
 g.crag(0,-19,-29,4,3.3,-.2,1.45);
 g.crag(9,-22,-32,-.5,6,-1,3,1);
 g.crag(4,-19,-32,-2,4,-1,1);
 g.crag(14,-16,-31,4.4,3.8,-2,-1);
 skull312(g,6.7,5.28,-20,5.16,-.808,.17,.26);
 vent312(g,4.5,-16.6,-.9,1.54,-.24);
 vent312(g,10.85,-15.44,-.1,.44,-.52);
 vent312(g,.6,-17.35,2.26,.66,.22);
 for(let i=0;i<14;i++)g.crag(-3+g.rnd()*26,-14-g.rnd()*7,-31,-17+g.rnd()*14,1.4+g.rnd()*2,2,2,i%2);
 chain312(g,[-10,20,-31],[11,11,-25],.46,3.3);
 cage312(g,-9.7,.86,-14,1.02,[-10,19,-31],-.9);
 // The far service gallery cuts across a giant, partially exposed rib cage.
 cavern312(g,17,47,22,17,1);
 g.bank(-21,24,-32,24,9,2,-4);
 g.bank(42,40,-32,11,7,-3,2);
 g.bank(24,35,-32,-1,7,-5,-2);
 ribs312(g,8,31,-7,24,1,6);
 vent312(g,19.5,29,-3,1.4);vent312(g,24,29,-2,.57);
 chain312(g,[-21,13,22],[6,11,33],.32,7);
 cage312(g,10.5,1.2,28,1.21,[15,16,46],3.2);
 // Stalactites and an eroded arch over the approaches to the original room.
 g.sweep([[-33,12,-20,9],[-26,20,-13,6],[-23,24,-3,6.6],[-23,21,10,6],[-22,11,23,10]],1,9,.76);
 for(let i=0;i<15;i++)g.crag(-23+g.rnd()*5,-15+g.rnd()*32,22,11+g.rnd()*7,.84+g.rnd()*1.9,2,0,1);
 span312(g,2,-53,12,8,1.48);
 span312(g,26,58,28,6,-1.75);
 g.flush();
}
function eastChasm312(){
 const g=forge312('east',618);
 // The conference room looks directly into two occupied caverns.
 cavern312(g,122,-39,15,20,-1);
 g.bank(122,-18,-31,9,5.1,1,-1);
 g.bank(115,-16,-32,1.5,4.2,0,0);
 skull312(g,120,5.95,-15.75,3.74,-1.24,-.24,.12,true);
 vent312(g,113.9,-13.9,1.83,.74,-.2);
 vent312(g,114,-21,6.1,.83,.48);
 chain312(g,[107,16,-35],[133,13,-32],.42,7.3);
 cavern312(g,122,27,12,16,1);
 g.bank(116,12,-33,1.6,5,4,1);
 g.crag(109,21,-31,13.8,3.8,0,-.7);
 vent312(g,109,17,11.8,2.34,.21);
 vent312(g,112,17,11.6,.74,.4);
 cage312(g,110,2.88,6,1.47,[113,15.7,23],-1.86);
 chain312(g,[108,15,25],[135,17,25],.48,4.5);
 // Last Parade is a pit ringed by rib-like buttresses and basalt.
 for(const side of [-1,1]){
  const z=-5+side*47;
  cavern312(g,172,z,20,19,side);
  g.bank(211,z,-31,29,10,-5,side);
  ribs312(g,152,z-side*12,-6,25,side,8);
  vent312(g,155,z-side*6,9,2.4);vent312(g,193,z-side*6,11,2.6);
  g.bank(207,-5+side*26,-33,14,7,4,-side*2);
  g.crag(224,-5+side*17,-31,21,5,-2,-side*1.4,1);
  for(let i=0;i<6;i++){
   const u=190+i*4;
   g.crag(u,-5+side*(13+g.rnd()*4),-31,3+g.rnd()*10,2.5,2,side,1);
  }
  chain312(g,[190,13,z],[222,16,-5+side*16],.36,7);
 }
 g.bank(240,-5,-32,13,13,5,-2);
 g.sweep([[194,19,-46,12],[205,32,-25,10],[211,35,-5,9],[208,34,20,11],[202,23,40,11]],1,10,.8);
 for(let i=0;i<26;i++)g.crag(203+12*g.rnd(),-31+i*2.23,34,19+8*g.rnd(),1.3+1.6*g.rnd(),-3,0,1);
 // The outer pylons are shackled to the vault. Keep the centre of
 // the gate open so the violet rings are visible from the courtyard.
 for(const side of [-1,1]){
  const u=-5+side*10,v=-5+side*19;
  chain312(g,[211,20.6,u],[205,33,v],.48,3.3);
  cage312(g,204,12,-5+side*10,1.65,[210,32,-5+side*9],-1.6);
  g.sweep([[217,26,-5+side*8,1.7],[215,29,-5+side*8.7,1.2],
   [214,31,-5+side*10.4,.65],[213,33,-5+side*14,.12]],6,8,.28,.79);
 }
 span312(g,110,48,21,7,1.12);
 span312(g,132,-65,22,7,-1.45);
 g.flush();
}
function relics312(){
 const g=forge312('inside',700);
 // Surge strip lights still work. The Commander keeps a paperweight on
 // the conference table and a matched pair on the command chart.
 skull312(g,94,4.54,-3,.183,-1.45,-.12,.01);
 skull312(g,53.18,4.57,2.54,.244,-1.7,0,.02,true);
 skull312(g,53.18,4.57,-2.54,.244,-1.35,0,.02,true);
 for(const s of [-1,1]){
  skull312(g,7,2.68,s*6,.32,-1.58,-s*.19,.1);
  skull312(g,36,5.74,s*6,.36,-1.59,s*.2,.08,true);
 }
 g.flush();
}
