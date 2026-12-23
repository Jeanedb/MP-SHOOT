function offices316(){
 const {gold,metal,dark,black,brass,red,olive,cyan,paper}=C9;
 const bones=forge312('inside',842);
 const f=workshop316(bones);
 // South loop. A paper ticket and a chair for every grievance.
 lamp9(-18.5,30,10,5.95,4);lamp9(-24,24,10,6.05);
 desk9(-18,32.3,2,4.63);cabinet314(-24.3,2,33.67,-1,6);
 coffee314(-15,2,33.23,-1);cooler9(-14.93,2,29.42,-1);
 for(const x of [-20.6,-15.4])box9(x,5.29,34.21,.18,1.54,1.4,metal);
 sign9(-18,5.29,33.49,6.6,1.83,'GRIEVANCES|NOW SERVING     0001',false,'#ffbe56','#250f10');
 sign9(-18,2.59,31.68,1.87,.34,'BY APPOINTMENT ONLY',false);
 for(const z of [22.5,25.1]){
  box9(-23.61,2.36,z,6.37,.16,.29,metal,true);
  for(const i of [-1,1])box9(-23.61+i*2.52,2.19,z,.26,.38,.69,dark);
  for(let j=0;j<6;j++){
   const x=-26.25+j*1.054,t=j===2?red:olive;
   box9(x,2.53,z,.96,.18,.91,t,true);
   box9(x,2.939,z-.426,.96,.84,.148,t,true);
   for(const d of [-1,1])box9(x+d*.466,2.643,z,.063,.37,.713,brass);
  }
 }
 // The last claimant has been here a while.
 skull312(bones,-24.145,2.81,25.1,.175,.29,-.18,.01);
 box9(-21,2.643,25.14,.52,.029,.39,paper).rot=.2;
 box9(-15.88,2.66,24.79,.61,1.32,.44,metal,true);
 box9(-15.88,3.36,24.79,.841,.475,.652,red,true);
 box9(-15.88,3.34,24.45,.44,.09,.028,black);
 box9(-15.88,3.304,24.371,.297,.026,.164,paper);
 sign9(-15.88,3.824,24.74,1.54,.386,'TAKE A NUMBER',false);
 // The disposal office is built around a working volcanic flue.
 lamp9(-34,24,12,5.85);desk9(-34,22,2,3.9,1);
 cabinet314(-35,2,33.43,-1,7);cabinet314(-39.5,2,20.33,1,4);
 box9(-41.72,6,28,1.86,8,6.26,black,true,.43,art9().clad);
 box9(-40.77,3.74,28,.095,3.21,4.09,C9.white,false,1,atlas312().lava,11);
 for(let i=-4;i<=4;i++)box9(-40.6,3.785,28+i*.441,.21,3.32,.102,dark);
 for(const y of [2.18,4.12,5.38])box9(-40.56,y,28,.28,.154,4.48,brass);
 for(const i of [-1,1]){
  box9(-40.56,4.018,28+i*2.36,.66,4.151,.581,metal,true);
  skull312(bones,-40.22,5.65,28+i*2.35,.308,Math.PI/2);
 }
 sign9(-40.58,6.44,28,5.17,1.47,'APPEALS|ALL DECISIONS ARE FINAL',true,'#ffdd90','#351112');
 box9(-39.72,2.61,28,2.22,.29,3.85,dark,true);
 for(let k=0;k<12;k++)box9(-40.34+k*.134,2.78,28,.085,.09,3.55,metal);
 for(let i=0;i<8;i++)box9(-39.35,2.838+i*.042,28+.062*Math.sin(i*2),.73,.04,.61,i%2?paper:brass).rot=.14*i;
 f9.pools.push([-39.73,28,7,1.36,.33,.02]);
 // North gallery. A model of the black sun sits in a suspended brass armillary.
 lamp9(61,-71,16,8.76);lamp9(50,-63,16,9.27);
 desk9(50,-62.4,5,4.32);cabinet314(55.13,5,-61.34,-1,4);
 lathe314(53.5,5,-67,[[0,1.93],[.26,1.93],[.37,1.74],[.94,1.61],[1,1.77],[1.21,1.77],[1.21,0]],brass);
 box9(53.5,5.56,-67,3.03,1.12,3.03,dark,true);
 f9.shadows.push([53.5,-67,1.72,1.72]);
 sign9(55.29,5.79,-67,2.44,.49,'OUTLOOK   /   TERMINAL');
 f.rod([53.5,6.22,-67],[53.5,8.22,-67],.114,6);
 for(let j=0;j<4;j++){
  const points=[],r=1.745+.26*j,a=.61+j*.71;
  for(let i=0;i<=40;i++){
   const theta=i/40*TAU312;
   points.push([53.5+Math.sin(theta)*r*Math.sin(a),8.83+r*Math.cos(theta),
    -67+Math.sin(theta)*r*Math.cos(a),.069]);
  }
  bones.sweep(points,j===0?7:6,6,.02,1.63);
 }
 const profile=[];
 for(let i=0;i<=16;i++)profile.push([Math.cos(i*Math.PI/16),Math.sin(i*Math.PI/16)]);
 lathe314(53.5,8.83,-67,profile.reverse(),black);
 for(const s of [-1,1])f.rod([53.5,10.66,-67],[53.5+s*1.61,16,-67],.035,3);
 f9.pools.push([53.5,-67,5.41,.83,.28,.01]);
 sign9(51,8.47,-61.25,7.8,2.04,'OFFICE OF OMENS|TOMORROW HAS BEEN CANCELLED',false);
 // The listening station transcribes all unanswered prayers.
 lamp9(91,-63,13,8.89);lamp9(84,-70,13,9.4);
 desk9(91,-64,5,4,1);cooler9(96.35,5,-62);coffee314(94,5,-61.43,-1);
 cabinet314(87.65,5,-61.42,-1,3);
 for(let i=0;i<5;i++){
  const z=-70.95+2.055*i;
  box9(96.3,6.69,z,1.13,3.39,1.978,metal,true);
  for(let j=0;j<3;j++){
   const y=5.665+j*1.061;
   box9(95.725,y,z,.115,.968,1.83,black);
   box9(95.654,y,z,.03,.528,1.073,[.013,.126,.117,1],false,1);
   for(let k=-8;k<=8;k++){
    const h=.038+.314*Math.abs(Math.sin(k*.175*i+j*3)*Math.cos(k*.73));
    box9(95.631,y,z+k*.057,.023,h,.033,cyan,false,1);
   }
   for(const d of [-1,1]){
    f.rod([95.68,y,z+d*.709],[95.51,y,z+d*.709],.116,3);
    box9(95.646,y+.249,z+d*.709,.047,.077,.092,d===1?red:gold,false,1);
   }
  }
 }
 sign9(95.55,9.36,-67,8.68,1.91,'LISTENING STATION|ALL PRAYERS ARE RECORDED FOR TRAINING');
 f9.pools.push([94,-67,4,.032,.32,.31]);
 bones.flush();
}
