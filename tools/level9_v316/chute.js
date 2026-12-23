// Match the 5 x 3.6 metre, brass-banded personnel chute on Floor 8.
function chute316(){
 const x=-94,lip=3.62,top=27,steel=C9.metal;
 const B=(u,y,z,w,h,d,c,e=.24,t=art9().plain)=>box9(x+u,y,z,w,h,d,c,false,e,t);
 for(const s of [-1,1]){
  B(s*2.63,(top+lip)/2,0,.26,top-lip,4.1,steel,.27,art9().clad);
  B(0,(top+lip)/2,s*1.93,5.43,top-lip,.26,steel,.27,art9().clad);
  for(let y=4;y<top;y+=4){
   B(s*2.443,y,0,.129,.17,3.58,C9.brass,.61);
   B(0,y,s*1.74,4.96,.17,.124,C9.brass,.61);
   B(s*2.404,y+.53,0,.118,.148,2.52,[1,.054,.009,1],1);
   for(const d of [-1,1])B(s*2.31,y,d*1.611,.29,.31,.29,C9.brass);
  }
  B(s*2.63,lip,0,.6,.45,4.64,C9.dark);
  B(0,lip,s*1.99,5.13,.45,.61,C9.dark);
  B(s*2.63,lip-.25,0,.15,.076,4.32,C9.gold,.92);
  B(0,lip-.25,s*1.99,4.98,.076,.15,C9.gold,.92);
  for(let j=-5;j<=5;j++)B(j*.426,lip-.25,s*2.17,.23,.042,.13,C9.red,1);
  for(const d of [-1,1]){
   B(s*2.31,(lip+top)/2,d*1.611,.14,top-lip,.14,C9.brass,.52);
   B(s*2.607,3.36,d*1.87,.38,.094,.34,C9.warm,1);
  }
 }
 B(0,top,0,5.28,.34,4,C9.black);
 sign9(-91.045,3.86,0,3.78,.73,'08  ↓  09   /   TRANSFER CHUTE',true,'#ffdc82','#261512');
 sign9(-96.194,3.89,0,3.57,.64,'08  /  RETURN NOT PROVIDED',true,'#ffdc82','#261512');
 f9.pools.push([x,0,3.68,.69,.12,.04]);
}
