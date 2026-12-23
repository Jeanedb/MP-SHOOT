// The only non-standard chair on the conference room inventory.
function chair316(){
 const g=forge312('inside',6606),{block,rod,rim}=workshop316(g);
 const X=97.19,Y=3,Z=-4;
 // Foot, stepped bronze plinth, skirt and a deep padded seat.
 block(0,.095,-.08,3.19,.19,2.52,1);
 block(0,.21,-.08,3.02,.08,2.37,6,1.1);
 block(0,.34,-.08,2.92,.21,2.27,3,1.34);
 block(0,.69,-.09,2.69,.55,2.08,4);
 block(0,.99,-.09,2.79,.12,2.12,6);
 block(0,1.18,.04,2.29,.29,1.89,5);
 for(const y of [1.081,1.276])rod([-1.12,y,.989],[1.12,y,.989],.028,6);
 // Quilted leather, pinched at the brass upholstery tacks.
 block(0,2.53,-.923,2.6,4.25,.39,3,2);
 const stud=(u,v)=>[u*1.06,1.29+v*2.84,-.605-.133*v];
 for(let i=-3;i<=2;i++)for(let j=0;j<7;j++){
  const a=stud(i/3,j/7),b=stud((i+1)/3,j/7),c=stud((i+1)/3,(j+1)/7),d=stud(i/3,(j+1)/7);
  const p=stud((i+.5)/3,(j+.5)/7);p[2]+=.109;
  for(const [l,r]of [[a,b],[b,c],[c,d],[d,a]])g.tri(l,r,p,[0,0,1],5);
  if(i>-3&&j)rod(a,[a[0],a[1],a[2]+.046],.043,6,1.55,.024);
 }
 // The crown and the halo are visible from both the entrance and the dais.
 for(const depth of [-1.18,-.82]){
  rim(0,4.47,depth,1.52,.093,3,2.5,44);
  rim(0,4.47,depth,1.406,.031,7,1,44);
  for(let j=-7;j<=7;j++){
   const t=.219*j,point=(r,d)=>[Math.sin(t)*r,4.47+Math.cos(t)*r,d];
   rod(point(1.43,depth),point(1.85+(j%2?.06:.37)*Math.cos(t),depth),.089,6,1.1,.006);
  }
 }
 for(const s of [-1,1]){
  const curve=(p,pal,k=1)=>g.sweep(p.map(([x,y,z,r])=>[s*x,y,z,r]),pal,10,.072,k);
  // Long recurved, ribbed bone horns flanking the seat.
  const horn=[[.51,4.67,-.38,.354],[.95,4.78,-.25,.319],[1.47,5.03,-.17,.251],
   [1.84,5.45,-.13,.191],[1.93,5.94,0,.139],[1.72,6.38,.21,.086],[1.32,6.68,.49,.006]];
  for(let j=1;j<horn.length;j++){
   const a=horn[j-1],b=horn[j];
   curve([a,b],j<3?6:2,1.25-j*.09);
   for(const t of [.18,.55,.89]){
    const at=u=>a.map((v,i)=>v+(b[i]-v)*u);
    const l=at(t),r=at(t+.064);l[3]*=1.067;r[3]*=1.054;
    curve([l,r],3,1.87);
   }
  }
  // Thorned iron wings, a vertebral column and hooked armrests.
  for(let i=0;i<5;i++){
   const y=1.38+i*.46,w=1.73+i*.12;
   curve([[1.21,y,-.8,.175],[w,y+.21,-.89,.121],[w+.2,y+.77,-.99,.087],[w+.32,y+1.19+.084*i,-1,.012]],3,2.63);
   curve([[1.23,y+.061,-.64,.042],[w,y+.23,-.76,.039],[w+.22,y+.86,-.89,.009]],7);
  }
  block(s*1.19,2.73,-.72,.314,3.84,.42,3,2.74);
  for(let i=0;i<11;i++){
   const y=1.4+i*.276;
   curve([[1.17,y,-.55,.121],[1.17,y+.116,-.5,.156],[1.17,y+.22,-.508,.084]],6,1.04);
  }
  block(s*1.254,1.19,.72,.367,1.43,.414,3,2.3);
  for(const y of [.62,.94,1.56])block(s*1.254,y,.72,.46,.097,.5,6);
  curve([[1.19,2.33,-.59,.184],[1.26,2.01,-.23,.163],[1.25,1.945,.81,.217]],3,2.48);
  curve([[1.19,2.44,-.58,.087],[1.26,2.13,-.23,.075],[1.25,2.1,.78,.079]],6,1.32);
  skull312(g,s*1.254,1.89,.891,.29,s*.18,0,.029);
  rod([s*.303,4.58,-.118],[s*.303,4.58,.179],.115,7,1,.069);
 }
 skull312(g,0,4.51,-.29,.744,0,0,.12);
 // Three bronze claw marks on the back, visible from Last Parade.
 for(const i of [-1,0,1])rod([i*.41,1.4,-1.153],[i*.57,3.96-Math.abs(i)*.34,-1.153],.044,6,1.1,.103);
 relief316(g,X,Y,Z,true,19);
 const body=box9(X+.04,Y+1.09,Z,2.43,2.18,3.08,C9.dark,true);
 body.mechanicalBatched=body.f5Moving=body.fpInvisiblePortal=true;
 f9.shadows.push([X,Z,1.26,1.64]);
 f9.pools.push([X-1,Z,5.72,.91,.13,.03]);
 sign9(95.55,4.447,-4,1.18,.258,'THE CHAIR',true,'#ffe7a5','#401b0f');
 box9(95.55,4.332,-4,.39,.042,1.26,C9.brass);
}
