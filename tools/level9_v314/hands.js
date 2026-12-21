// The opposing thumb is on the radial side of each hand. A soft ring of
// knuckles and three separate phalanges let each finger curl independently.
function petitioner313(g,root,size,axis,facing,flip,embedded=false){
 const v=norm312(axis),u=norm312(cross312(v,facing)),w=cross312(u,v),rnd=g.rnd;
 const pt=(a,b,c,r)=>[...root.map((x,i)=>x+size*(flip*a*u[i]+b*v[i]+c*w[i])),r*size];
 const start=g.vertex(),k=(rnd()-.5)*.17;
 const limb=(points,sides=7)=>g.sweep(points,6,sides,.042);
 const arm=[pt(k*2,-.14,-.14,.14),pt(k,.12,-.073,.145),pt(k*.7,.23,-.04,.116),
  pt(.014,.39,-.002,.074),pt(.006,.434,0,.08),pt(0,.49,.02,.073)];
 if(embedded)arm.unshift(pt(k*2,-.31,-.13,.17));
 else if(root[2]>26)arm.unshift([root[0],root[1]-.5,30.24,size*.138]);
 else arm.unshift([root[0],root[1]-2.24,root[2],size*.166]);
 limb(arm,9);
 // Widen and cup the palm. The pad of the thumb overlaps the heel.
 const palm=[[.425,.06,.049,0],[.483,.082,.065,0],[.546,.109,.06,.007],
  [.614,.128,.047,.011],[.665,.135,.047,.023],[.692,.116,.036,.028]];
 let prev;
 for(const [y,rx,rz,z]of palm){
  const ring=[],mid=pt(0,y,z,0);
  for(let j=0;j<12;j++){
   const a=j*TAU312/12;
   ring.push(pt(rx*Math.cos(a),y,rz*Math.sin(a)+.02*Math.abs(Math.cos(a))+z,0).slice(0,3));
  }
  for(let j=0;j<12;j++){
   const m=(j+1)%12;
   if(prev)g.quad(prev[j],prev[m],ring[m],ring[j],vec312(ring[j],mid),6);
   if(y===.692)g.tri(ring[j],ring[m],mid.slice(0,3),v,6);
  }
  prev=ring;
 }
 const curl=rnd()*.85,spread=.16+.94*rnd();
 for(let i=0;i<4;i++){
  const x=(i-1.5)*.063,len=[.283,.315,.287,.226][i]*(.91+.15*rnd());
  const a=x*spread*3.4+.14*(rnd()-.5);
  const b=.65*curl+.28*rnd()-.34,c=b+.14+curl*.76+.47*rnd(),d=c+.49*rnd()+.22;
  const h=.674-.014*Math.abs(i-1.1),thick=[1,1,.93,.82][i];
  const path=[pt(x*.91,h-.044,.022,.036),pt(x,h,.035,.035*thick)];
  let X=x,Y=h,Z=.035;
  for(const [portion,angle,width]of [[.32,b,.025],[.12,b,.031],[.17,c,.023],[.1,c,.025],[.19,d,.021],[.065,d,.018],[.042,d,.007]]){
   const l=len*portion;
   X+=Math.sin(a)*l;Y+=Math.cos(a)*Math.cos(angle)*l;Z+=Math.sin(angle)*l;
   path.push(pt(X,Y,Z,width*thick));
  }
  limb(path,6);
 }
 const reach=rnd()*.076;
 limb([pt(-.046,.46,.012,.032),pt(-.071,.52,.046,.061),pt(-.122,.552,.074,.046),
  pt(-.166,.591,.095,.038),pt(-.197,.631,.119,.031),
  pt(-.216,.665,.138,.033),pt(-.222,.719-reach*.59,.164+reach*.5,.023),
  pt(-.218,.735-reach*.65,.182+reach*.5,.009)]);
 g.hands.push({root,size,v,w,u,start,end:g.vertex()});
}
