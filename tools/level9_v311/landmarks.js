// Architectural scale models and orientation cues. Smaller props, combat,
// dimensional changes and the final voice pass belong to subsequent stages.
function lamp9(x,z,y,bottom,width=3){
 box9(x,bottom+.08,z,width+.2,.17,.56,C9.dark);
 box9(x,bottom,z,width,.07,.45,C9.lamp,false,1);
 for(const d of [-.37,.37])box9(x+width*d,(bottom+y)/2,z,.04,y-bottom,.04);
 f9.pools.push([x,z,width+5,.33,.38,.37]);
}
function desk9(x,z,y,w=4){
 box9(x,y+.54,z,w,1.08,1.13,C9.olive,true);
 box9(x,y+1.12,z,w+.14,.1,1.22,C9.paper);
 box9(x,y+1.24,z,.14,.38,.12);
 box9(x,y+1.61,z,.94,.56,.12,C9.black);
 box9(x,y+1.61,z,.83,.45,.135,[.06,.63,.63,1],false,.78);
}
function cooler9(x,y,z){
 box9(x,y+.55,z,.64,1.1,.64,C9.paper,true);
 box9(x,y+1.33,z,.49,.55,.49,[.11,.62,.79,1],false,.57);
 box9(x,y+1.62,z,.36,.06,.36,C9.white);
 box9(x,y+.69,z,.66,.36,.66,C9.dark);
 for(const i of [-1,1])box9(x,y+.78,z+i*.1,.72,.08,.07,i>0?C9.red:C9.cyan);
}
function terminal9(x,y,z,label){
 box9(x,y+.97,z,.74,1.94,1.35,C9.dark,true);
 box9(x,y+1.45,z,.78,.92,1.45,C9.cyan,false,.78);
 sign9(x-.416,y+1.45,z,1.37,.84,label,true,'#99ffff','#0c2734');
 box9(x,y+.14,z,1,.28,1.65,C9.black,true);
 f9.pools.push([x,z,5,.13,.50,.56]);
}
function reception9(){
 const {dark,gold,paper,cyan,black,red,metal}=C9;
 // Mouth of the shaft over the arrival pad.
 for(const i of [-1,1]){
  box9(-60+2*i,7,0,.34,2,4.2,metal);box9(-60,7,2*i,4.2,2,.34,metal);
  box9(-60,6,2*i,4.2,.11,.37,gold,false,1);
  box9(-60,.012,2*i,4,.02,.08,gold);
  box9(-60+2*i,.012,0,.08,.02,4,gold);
 }
 box9(-60,7.94,0,4,.1,4,black);
 sign9(-52.24,2.11,-3.42,2.61,2.22,'TRANSFER COMPLETE|CPL MAGNUM|METHOD   GRAVITATIONAL|CONSENT   PRESUMED|STATUS   VOLUNTARY',true,'#94ebd8');
 sign9(-52.24,2,3.47,2.35,1.5,'09|COMMAND HQ');
 lamp9(-55,-1,8,4.9);
 desk9(-42,-3.2,0,8);
 sign9(-42,3.8,-6.79,10.5,2,'INVOLUNTARY PERSONNEL|RECEPTION CENTRE',false);
 for(const x of [-49,-35]){
  box9(x,3,-6.72,1.9,5,.16,red);
  sign9(x,4,-6.6,1.66,1.48,'MP',false,'#ffe7a9','#6b1216');
 }
 for(const z of [3,6]){
  box9(-45,.32,z,5,.64,1.15,dark,true);
  box9(-45,.95,z+.51,5,.7,.13,metal);
 }
 cooler9(-34,0,-5);
 sign9(-32.21,2,0,6.6,1.53,'VISITOR CONTROL|POSSESSION DOES NOT CONSTITUTE ID',true);
 for(const x of [-47,-37])for(const z of [-2,7])lamp9(x,z,7,5.4,4);
 desk9(-44,-14,0,6);lamp9(-44,-12,6,4.55);
 sign9(-44,2.5,-16.8,6,1,'SECURITY  /  24 HRS',false);
 lamp9(-28,3,5,4.42);
 sign9(-24.22,2,7,6,1,'←   OBSERVATION GALLERY');
 box9(-28,.016,3,.11,.03,10,gold,false,.6);
 for(const z of [-9,7]){
  box9(-20,3,z,.5,6,.5,dark,true);box9(-20,4.9,z,.56,.16,.56,cyan,false,1);
 }
 box9(-20,6,-1,.59,.49,16.65,dark);
 box9(-20,5.77,-1,.38,.07,15,paper,false,1);
 for(const [lo,hi,y]of [[-12,4,0],[4,16,0],[34,42,3]]){
  for(const i of [-1,1])box9((lo+hi)/2,y+.016,3.45*i,hi-lo,.025,.12,gold,false,.7);
 }
 for(const x of [-10,1,7,14,36])for(const side of [-1,1]){
  const z=side*(x<4?3.7:6),y=x>20?3:0;
  box9(x,y+1.1,z,.23,2.2,.24,dark,true);box9(x,y+2.14,z,.29,.4,.29,cyan,false,1);
 }
 for(const z of [-12,12]){
  box9(41.33,9,z,1.4,14,2,black,true);box9(40.58,9,z,.18,12,.26,gold,false,.84);
  box9(41.1,17.1,z,2,1.2,3,metal);
 }
 sign9(41.74,13,0,16,3.5,'COMMAND HQ    /    09|INFERNAL SECTOR NORTH');
 sign9(41.76,6.2,21,10,2.32,'A7   /   RECORDS RETENTION',true,'#bdfff3');
 box9(48,8.5,21,11,1,11,dark);
 for(let i=0;i<4;i++){
  box9(43+i*1.8,9,25,.15,1+i*.7,.15,metal);
 }
 box9(6.15,1.41,14,.08,2.82,4.1,dark,true);
 sign9(6.21,1.8,14,4,.84,'SERVICE WALK  →');
 cooler9(-1,0,24);
}
function ops9(){
 const {black,cyan,metal,olive,red,brass,dark,gold}=C9;
 for(const x of [47,67])for(const z of [-10,10]){
  box9(x,10,z,1.38,14,1.38,dark,true);box9(x,6,z,1.44,.14,1.44,brass);
  box9(x,15,z,2,4,2,metal);
 }
 for(const z of [-11,-6,6,11])lamp9(57,z,17,11,12);
 for(const z of [-9,9])desk9(57,z,3,7);
 // Operational chart on the planning table and a ring of suspended displays.
 box9(57,3.55,0,9,1.1,6,black,true);
 box9(57,4.12,0,9.4,.16,6.4,brass);
 box9(57,4.22,0,9,.08,6,olive);
 for(let i=-4;i<=4;i++)box9(57+i,4.27,0,.032,.03,6,cyan,false,.8);
 for(let i=-2;i<=2;i++)box9(57,4.27,i,9,.03,.032,cyan,false,.8);
 for(let j=0;j<28;j++){
  const x=57+Math.sin(j*2.3)*3,z=Math.cos(2*j)*2;
  box9(x,4.49,z,.52,.46,.54,j%4?metal:red);
 }
 box9(57,10,0,8,4.25,10,dark);
 for(const s of [-1,1]){
  sign9(57+s*4.05,10,0,9.8,4,'COMMAND TRANSFORMATION|MORTALITY   100%|AVAILABILITY   100%|READINESS   GREEN',true,'#9cfce1');
  sign9(57,10,5.05*s,7.7,4,'AREAS OF RESPONSIBILITY|47 SECTORS|STYX   /   ABYSS   /   SOUTH',false);
  box9(57+s*3,14.3,0,.21,5.4,.21,metal);
 }
 sign9(61,5,14.78,10,1.2,'A7   /   RECORDS RETENTION   →',false,'#8bf6e4');
 for(const [x,z,w,name]of [[53,-24,8,'THREAT ASSESSMENT'],[56,-44,6,'RESIDUAL RISK'],[70,-34,6,'SIGNALS'],[70,-17,7,'HEADQUARTERS SUPPORT'],[84,-26,6,'BRIEFING']]){
  desk9(x,z,3,w);lamp9(x,z,room9(x,z).roof,7.3,w*.75);
  const h=room9(x,z);sign9(x,h.id==='intel'?8.5:h.id==='support'?8:5.75,h.z+.21,w,1,name,false);
 }
 sign9(48.21,5.3,-42,8,2.3,'ETERNAL DAMNATION|LIKELIHOOD   CERTAIN|RISK   ACCEPTED BY COMMAND');
 cooler9(60,3,-17);lamp9(75,-4,8,7);
 // The conference table leaves circulation on all four sides.
 box9(90,3.6,-4,12,1.2,3.5,brass,true);
 box9(90,4.22,-4,12.3,.18,3.8,[.40,.18,.11,1]);
 for(const s of [-1,1])for(let i=-2;i<=2;i++){
  const x=90+i*2.3,z=-4+3*s;
  box9(x,3.45,z,1.24,.90,1.22,dark,true);box9(x,4.36,z+.55*s,1.24,1.12,.17,black);
 }
 lamp9(90,-4,12,8,13);
 sign9(94,7.1,-14.75,10,4.6,'COMMAND TRANSFORMATION|MORTALITY-RELATED VACANCIES   0|RETENTION   PERMANENT|ALL OBJECTIVES ACHIEVED',false);
 lamp9(88,11,8,7);
}
function archives9(){
 lamp9(48,21,8,7);
 sign9(48,5.2,26.75,8,1.6,'A7   /   RECORDS RETENTION|ETERNITY PLUS SEVEN YEARS',false);
 f9.vaultBuild=true;
 for(const x of [67.5,86.5])for(const z of [43,49]){
  box9(x,11,z,8,26,2.2,C9.white,true,.36,art9().file,3);
  for(const y of [2,9,16,23])box9(x,y,z,8.2,.2,2.42,C9.brass);
 }
 for(const x of [54.55,99.45])for(const z of [31,43,55])box9(x,17,z,.8,28,10,C9.white,true,.43,art9().file,3);
 for(const x of [60,71,83,94])for(const z of [15.54,60.46]){
  if(z<16&&x===83)continue;
  box9(x,18,z,9.6,25,.78,C9.white,false,.39,art9().file,3);
 }
 for(const z of [26,38,51])for(const h of [12,22,31]){
  box9(77,h,z,45,.68,1.22,C9.dark);box9(77,h+.69,z,45,.07,.1,C9.gold,false,.63);
  box9(77,h-.38,z,41,.1,.25,C9.lamp,false,.97);
 }
 for(const x of [59,77,95])for(const z of [20,37,57])lamp9(x,z,34,9.6,5);
 for(const x of [64,90]){
  sign9(x,7,53.1,4.6,3,x===64?'A|01 — 46':'B|47 — ∞',false);
  for(const s of [-1,1])box9(x+s*1.8,9.5,53.1,.06,5,.06);
 }
 sign9(77,8.3,59.91,10,2.2,'CENTRAL REGISTRY|POSTING ORDERS',false,'#ffcf68');
 for(const x of [75.5,78.5])box9(x,4.8,58,.14,3.6,.14,C9.cyan,false,1);
 terminal9(77,3,58,'A7|ORDER|09');
 f9.vaultBuild=false;
}
function perimeter9(){
 for(const x of [107,115,122,129,136,145])lamp9(x,-5,room9(x,-5).roof,6.55,2.4);
 for(const x of [115,122,129,136]){
  box9(x,4.42,-7.77,1.65,2.84,.16,C9.olive);
  sign9(x,4.9,-7.65,.80,.32,'09  /  '+(x-114),false);
 }
 cooler9(116,3,-2.7);
 for(const z of [-17,7])for(const x of [158,178]){
  box9(x,7,z,3,8,3,C9.metal,true,.45,art9().clad,3);
  box9(x,11,z,3.5,.4,3.5,C9.black);
  box9(x,10.5,z,3.1,.11,3.1,C9.violet,false,1);
 }
 for(const z of [-12,2])box9(168,3.9,z,6,1.8,2.3,C9.dark,true);
 // Concentric segmented rings frame the sealed domain. No playable geometry beyond it.
 for(const i of [-1,1])for(const j of [0,1,2]){
  const h=13+j*3;
  box9(211+j*3,8+h/2,-5+i*(10-j),2.3,h,1.9,C9.metal,true,.57,art9().clad,3);
  box9(209.82+j*3,8+h/2,-5+i*(10-j),.12,h-1,.13,C9.violet,false,1);
 }
 for(const [radius,width,tint,depth,em] of [[7.6,7.6,C9.black,218,.2],[7.4,.14,C9.violet,217.7,1],[8,.45,C9.plum,217.6,.8],[8.7,.12,C9.violet,217.5,1],[9.4,.6,C9.black,217.4,.6]]){
  const data=[],pt=(i,r)=>[depth,15+Math.sin(i)*r,-5+Math.cos(i)*r];
  for(let i=0;i<64;i++){const a=i*Math.PI/32,b=(i+(radius===9.4?.80:1))*Math.PI/32;
   f5Quad207(data,pt(a,radius),pt(b,radius),pt(b,radius-width),pt(a,radius-width),[-1,0,0]);}
  box9(0,0,0,1,1,1,tint,false,em).mesh=mesh9(data);
 }
 box9(218.22,14.8,-5,.32,14,14.2,C9.black,true);
 box9(217.4,14.8,-5,.09,13.6,.11,C9.violet,false,1);
 sign9(216.99,13,-5,7,1.46,'THE THRESHOLD|COMMAND ACCESS',true,'#deceff','#221830');
 terminal9(214,8,-5,'COMMAND|ACCESS|09');
}
function landmarks9(){reception9();ops9();archives9();perimeter9();}
