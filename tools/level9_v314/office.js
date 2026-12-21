// Everything has to stand on bare stone. Keep the fittings at human scale.
const paper314=[.94,.89,.71,1],wood314=[.47,.25,.135,1],steel314=[.36,.41,.38,1];
function lathe314(x,y,z,profile,tint,em=.15){
 const data=[],pt=(a,[h,r])=>[x+Math.cos(a)*r,y+h,z+Math.sin(a)*r];
 for(let i=0;i<16;i++)for(let j=1;j<profile.length;j++){
  const a=i*Math.PI/8,b=a+Math.PI/8;
  const lo=profile[j-1],hi=profile[j];
  const n=norm312([Math.cos(a)*(hi[0]-lo[0]),lo[1]-hi[1],Math.sin(a)*(hi[0]-lo[0])]);
  const A=pt(a,lo),B=pt(a,hi),C=pt(b,hi),D=pt(b,lo);
  for(const p of [A,B,C,A,C,D])data.push(...p,0,0,...n);
 }
 const o=box9(0,0,0,1,1,1,tint,false,em);
 o.mesh=mesh9(data);
}
function mug314(x,y,z,col=paper314){
 lathe314(x,y,z,[[0,.072],[.17,.081],[.18,.077],[.17,0]],col);
 lathe314(x,y,z,[[.176,.068],[.178,0]],C9.black);
 for(const h of [.038,.145])box9(x+.102,y+h,z,.095,.018,.028,col);
 box9(x+.151,y+.09,z,.018,.114,.025,col);
}
function cooler9(x,y,z,side=-1){
 f9.shadows.push([x,z,.37,.34]);
 const front=z+side*.32;
 box9(x,y+.565,z,.69,1.13,.63,paper314,true,.24);
 box9(x,y+.715,front,.53,.42,.04,C9.dark);
 for(const a of [-1,1]){
  box9(x+.122*a,y+.837,front+side*.048,.095,.089,.088,a<0?C9.red:C9.cyan,false,.68);
  box9(x+.122*a,y+.766,front+side*.073,.04,.09,.05,C9.paper);
 }
 for(let i=0;i<6;i++)box9(x,y+.17+i*.041,front,.39,.014,.016,C9.metal);
 sign9(x,y+1.01,front+.022*side,.42,.098,'POTABLE',false,'#285674','#edece0');
 box9(x,y+.506,front,.57,.046,.22,C9.black);
 box9(x,y+1.137,z,.74,.058,.665,C9.metal);
 lathe314(x,y,z,[[1.16,.12],[1.23,.12],[1.32,.25],[1.38,.27],[1.74,.27],[1.8,.256],[1.82,.22],[1.82,0]],[.052,.42,.76,1],.58);
 for(const h of [1.38,1.47,1.69,1.75])lathe314(x,y,z,[[h,.263],[h+.014,.281],[h+.035,.263]],[.23,.69,.86,1],.61);
 lathe314(x,y,z,[[1.51,.273],[1.66,.273]],[.44,.84,.92,1],.57);
 for(let i=0;i<9;i++)lathe314(x+.37,y+.94+i*.028,z,[[0,.046],[.092,.061],[.093,.049]],C9.white);
}
function cabinet314(x,y,z,side,count=2){
 f9.shadows.push([x,z,.46*count,.42]);
 for(let j=0;j<count;j++){
  const a=x+(j-(count-1)/2)*.91;
  box9(a,y+1,z,.892,2,.82,steel314,true);
  for(let k=0;k<4;k++){
   const h=y+.268+k*.481,d=side*(k===2&&j===0?.29:.041);
   box9(a,h,z+side*.395+d/2,.806,.43,Math.abs(d)+.035,[.45,.49,.40,1]);
   box9(a,h+.084,z+side*.43+d,.38,.131,.036,C9.brass);
   box9(a,h+.084,z+side*.452+d,.309,.076,.019,paper314);
   box9(a,h-.052,z+side*.472+d,.296,.05,.097,C9.black);
  }
  box9(a,2.15+y,z,.63,.288,.56,[.71,.48,.27,1]);
  box9(a,2.29+y,z,.67,.072,.59,paper314);
  box9(a,2.14+y,z+side*.283,.32,.116,.012,paper314);
 }
}
function coffee314(x,y,z,side){
 f9.shadows.push([x,z,.72,.41]);
 const {black,metal,red}=C9;
 box9(x,y+.49,z,1.42,.98,.76,wood314,true);
 for(const a of [-1,1]){
  box9(x+a*.345,y+.48,z+.39*side,.66,.83,.038,[.392,.193,.083,1]);
  box9(x+a*.087,y+.7,z+.43*side,.044,.184,.057,metal);
 }
 box9(x,y+1,z,1.54,.095,.85,paper314);
 box9(x-.19,y+1.1,z,.64,.085,.52,black);
 box9(x-.4,y+1.418,z,.21,.66,.48,metal);
 box9(x-.17,y+1.723,z,.68,.19,.53,black);
 box9(x-.17,y+1.726,z+side*.273,.55,.118,.044,steel314);
 box9(x-.36,y+1.729,z+side*.307,.065,.065,.032,red,false,1);
 lathe314(x-.06,y,z,[[1.14,.14],[1.21,.19],[1.34,.166],[1.43,.11],[1.46,0]],[.115,.044,.022,1]);
 lathe314(x-.06,y,z,[[1.345,.169],[1.376,.157]],C9.brass);
 lathe314(x-.06,y,z,[[1.441,.148],[1.49,.16],[1.516,0]],red,.48);
 box9(x+.155,y+1.3,z,.048,.23,.04,black);
 box9(x+.095,y+1.41,z,.145,.04,.05,black);
 mug314(x+.416,y+1.05,z+side*.19,red);
}
function desk9(x,z,y,w=3.48,side=-1){
 f9.shadows.push([x,z,w*.5,.64]);
 const {black,olive,brass}=C9;
 box9(x,y+.935,z,w,.118,1.32,wood314,true);
 box9(x,y+.505,z-side*.47,w-.18,.74,.14,olive,true);
 for(const i of [-1,1]){
  const a=x+i*(w/2-.42);
  box9(a,y+.46,z,.66,.9,1.16,steel314,true);
  for(let j=0;j<3;j++){
   box9(a,y+.21+.264*j,z+side*.594,.584,.245,.036,olive);
   box9(a,y+.23+.264*j,z+side*.62,.211,.027,.039,brass);
  }
 }
 // Typewriter, review folders, pen tray and the last cup of coffee.
 box9(x,y+1.07,z,.81,.151,.54,C9.metal);
 box9(x,y+1.195,z-side*.17,.906,.148,.27,black);
 box9(x,y+1.355,z-side*.166,.53,.393,.039,C9.paper);
 for(let i=0;i<4;i++)box9(x-.02,y+1.512-i*.047,z-side*.137,.4-i*.019,.011,.021,black);
 for(let i=-4;i<=4;i++)for(let j=0;j<3;j++)box9(x+i*.076,y+1.164,z+side*(.046+j*.08),.055,.042,.059,paper314);
 for(let i=0;i<9;i++)box9(x-.98+.028*Math.sin(i),y+1.012+i*.021,z+.04,.64,.02,.54,i%3?paper314:[.66,.38,.15,1]).rot=.05*i;
 mug314(x+.67,y+.995,z+side*.29);
 // Green glass banker's lamp with a pool at desk height.
 const a=x+w*.38;
 lathe314(a,y,z,[[.994,.184],[1.045,.144],[1.073,0]],brass);
 box9(a,y+1.28,z,.045,.485,.045,brass);
 box9(a,y+1.54,z,.64,.059,.34,[1,.84,.44,1],false,1.35);
 box9(a,y+1.64,z,.66,.158,.37,[.062,.47,.237,1],false,.53);
 box9(a,y+1.74,z,.56,.054,.24,[.065,.31,.16,1]);
 const b=z-side*1.11;
 box9(x,y+.57,b,.75,.15,.74,C9.red,true);
 box9(x,y+.99,b-side*.38,.74,.85,.13,C9.red);
 box9(x,y+.29,b,.11,.49,.12,black);
 for(const t of [0,Math.PI/2])box9(x,y+.071,b,.93,.088,.094,black).rot=t;
 f9.pools.push([x,z,4.54,.57,.51,.36]);
}
function reception9(){
 const {dark,gold,metal}=C9;
 spur314(-50.77,3.47,0,1.21,7.5);
 spur314(-42,.21,0,2.22,8.1);
 desk9(-47,8.63,0);cooler9(-50.2,0,8.99);
 coffee314(-44.26,0,8.93,-1);cabinet314(-42.28,0,9.17,-1);
 lamp9(-47,8.62,7,3.23,2.67);
 sign9(-47,2.38,10.36,3.89,1.04,'TEMPORARY FIELD OFFICE|ESTABLISHED  0001  •  AWAITING RELOCATION',false,'#17211d','#e4dab6');
 sign9(-47,.634,8.045,1.49,.32,'IN PERSON ONLY',false,'#f0d18f','#351d0f');
 desk9(-44,-13.1,0,3.55,1);lamp9(-44,-13,6,3.72);
 cabinet314(-47.6,0,-14,1);
 sign9(-44,2.61,-16.27,4.6,.84,'SECURITY  /  24 HRS',false);
 sign9(-32.75,1.74,2,3.7,.62,'OBSERVATION GALLERY   →');
 for(const x of [7,14,36])for(const side of [-1,1]){
  const z=side*6,y=x>20?3:0;
  box9(x,y+1.1,z,.23,2.2,.24,dark,true);box9(x,y+2.14,z,.23,.36,.24,[1,.51,.17,1],false,1);
 }
 sign9(40.53,11.3,0,9,1.96,'COMMAND HQ    /    09|INFERNAL SECTOR NORTH');
 sign9(40.62,6.2,21,7,1.42,'A7   /   RECORDS RETENTION',true,'#bdfff3');
