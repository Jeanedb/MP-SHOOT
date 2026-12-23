// Work in local coordinates. X is across the face, Y is height and +Z faces
// the viewer. All the trim on a moving leaf shares a single draw call.
function workshop316(g){
 function block(x,y,z,w,h,d,pal=3,k=1){
  const a=x-w/2,b=x+w/2,l=y-h/2,r=y+h/2,u=z-d/2,v=z+d/2;
  for(const s of [-1,1]){
   const X=s<0?a:b,Y=s<0?l:r,Z=s<0?u:v;
   g.quad([X,l,u],[X,l,v],[X,r,v],[X,r,u],[s,0,0],pal,k);
   g.quad([a,Y,u],[b,Y,u],[b,Y,v],[a,Y,v],[0,s,0],pal,k);
   g.quad([a,l,Z],[a,r,Z],[b,r,Z],[b,l,Z],[0,0,s],pal,k);
  }
 }
 function rod(p,q,r,pal=3,k=1.45,t=r){
  g.sweep([[...p,r],[...q,t]],pal,7,.04,k);
 }
 function rim(x,y,z,R,r,pal,k=1.32,segments=24){
  const path=[];
  for(let j=0;j<=segments;j++){
   const t=TAU312*j/segments;
   path.push([x+R*Math.cos(t),y+R*Math.sin(t),z,r]);
  }
  g.sweep(path,pal,6,.02,k);
 }
 return {block,rod,rim};
}
function relief316(g,x,y,z,vertical,material=0,tint=C9.white){
 const o=box9(x,y,z,1,1,1,tint,false,1,atlas312().paint,material);
 o.mesh=mesh9(g.faces);
 if(vertical)o.rot=-Math.PI/2;
 o.f5Moving=true;
 return o;
}
