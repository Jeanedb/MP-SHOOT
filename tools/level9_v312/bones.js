// A sculpted cranium with recessed sockets, cheekbones, nasal aperture and
// maxilla. Cache the surface net at two resolutions for cliffs and small props.
function skullNet312(detail){
 const cache=skullNet312.cache??=new Map();
 if(cache.has(detail))return cache.get(detail);
 const N=detail,S=N*N,D=2.7/(N-1),field=new Float32Array(S*N),centres=[],tris=[];
 const mix=(a,b,k)=>Math.min(a,b)-Math.max(0,k-Math.abs(a-b))**2/(4*k);
 const dist=(X,y,z)=>{
  const x=Math.abs(X);
  const ball=(u,v,w,a,b,c)=>(Math.sqrt(((x-u)/a)**2+((y-v)/b)**2+((z-w)/c)**2)-1)*Math.min(a,b,c);
  let d=ball(0,.33,-.13,.91,.88,.96);
  d=mix(d,ball(.34,.04,.29,.45,.57,.47),.2);
  d=mix(d,ball(.41,.37+.16*x,.61,.43,.16,.24),.15);
  d=mix(d,ball(.64,-.18,.53,.24,.22,.26),.10);
  d=mix(d,ball(0,-.46,.47,.49,.37,.39),.13);
  d=mix(d,ball(0,.01,.76,.14,.43,.18),.09);
  const eye=ball(.421,.06+x*.16,.749,.293,.27,.425);
  const nose=ball(.028,-.279,.851,.043+.225*Math.max(0,-y),.225,.323);
  return -mix(-d,Math.min(eye,nose,y+.705),.038)+.008*Math.sin(18*x+5*z)*Math.sin(y*25+z*3);
 };
 const xyz=(i,j,k)=>[i*D-1.35,j*D-1.35,k*D-1.35];
 for(let k=0;k<N;k++)for(let j=0;j<N;j++)for(let i=0;i<N;i++)
  field[i+N*j+S*k]=dist(...xyz(i,j,k));
 const axes=[1,N,S],corners=[0,1,N,N+1,S,S+1,S+N,S+N+1];
 for(let k=0;k<N-1;k++)for(let j=0;j<N-1;j++)for(let i=0;i<N-1;i++){
  const f=i+j*N+k*S;
  let n=0,x=0,y=0,z=0;
  for(let a=0;a<8;a++)for(let b=0;b<3;b++){
   if(a&(1<<b))continue;
   const q=f+corners[a],u=field[q],v=field[q+axes[b]];
   if((u<0)===(v<0))continue;
   const t=u/(u-v);
   x+=(a&1)+(b===0?t:0);y+=((a>>1)&1)+(b===1?t:0);z+=((a>>2)&1)+(b===2?t:0);n++;
  }
  if(!n)continue;
  centres[f]=xyz(i+x/n,j+y/n,k+z/n);
  for(let a=0;a<3;a++){
   if((field[f]<0)===(field[f+axes[a]]<0))continue;
   const b=axes[(a+1)%3],c=axes[(a+2)%3],p=centres[f],q=centres[f-b],r=centres[f-b-c],s=centres[f-c];
   const normal=[0,0,0];normal[a]=field[f]<0?1:-1;
   tris.push([p,q,r,normal],[p,r,s,normal]);
  }
 }
 cache.set(detail,tris);return tris;
}
// Local +Z points toward the viewer. Roll keeps the skulls from all
// sitting upright. Each individual tooth follows the curve of the jaw.
function skull312(g,x,y,z,scale,az,roll=0,jaw=.07,aged=false){
 const s=Math.sin(az),c=Math.cos(az),a=Math.cos(roll),b=Math.sin(roll);
 const move=([u,v,w])=>[c*(u*a-v*b)+s*w,u*b+v*a,c*w-s*(u*a-v*b)];
 const pt=p=>move(p).map((h,i)=>[x,y,z][i]+scale*h);
 const ivory=aged?6:2;
 for(const [p,q,r,n]of skullNet312(scale>2?34:14)){
  const X=Math.abs(p[0]+q[0]+r[0])/3,Y=(p[1]+q[1]+r[1])/3,Z=(p[2]+q[2]+r[2])/3;
  const eye=(X-.42)**2+((Y-.12)*1.09)**2<.089;
  const nose=X<.087-Y*.21&&Y<-.093&&Y>-.506;
  const depth=(eye||nose)&&Z>.21?Math.min(1,Math.max(0,((eye?.744:.848)-Z)*5)):0;
  const stain=(.74+.22*Math.sin(X*6+Y*4+Z)**2)*(Z<0?.61:1);
  g.tri(pt(p),pt(q),pt(r),move(n),depth>.87?4:ivory,stain*(1-.85*depth));
 }
 const line=(points,pal=ivory,power=1,sides=7)=>g.sweep(points.map(p=>[...pt(p),p[3]*scale]),pal,sides,.12,power);
 // The eastern specimen has two recurved, cracked horns, one broken.
 if(aged&&scale>2)for(const side of [-1,1]){
  const horn=[[.61,.46,-.15,.34],[.93,.67,-.1,.28],[1.15,.91,.02,.21],
   [1.19,1.17,.21,.149],[1.12,1.38,.39,.091],[.88,1.59,.56,.009]];
  if(side===1)horn.splice(4);
  for(let j=1;j<horn.length;j++){
   const [m,n]=horn.slice(j-1,j+1).map(([u,v,w,r])=>[u*side,v,w,r]);
   n[3]*=.84;
   line([m,n],6,1.2-.116*j,9);
  }
 }
 const base=-.99-jaw;
 line([[-.64,-.37,.08,.095],[-.55,base+.18,.19,.113],[-.36,base+.01,.52,.117],[0,base-.04,.69,.148],[.36,base+.01,.52,.117],[.55,base+.18,.19,.113],[.64,-.37,.08,.095]],ivory,.76);
 line([[0,-.56,.36,.385],[0,base,.33,.34]],4);
 for(let i=-4;i<=4;i++){
  const t=i*.094,Z=.815-.98*t*t,h=(i%3===0?.027:.005)+(aged&&i===-2?.06:0);
  line([[t,-.68,Z-.062,.06],[t,-.836+h,Z-.051,.043]],2,.94,5);
  if(i!==3||!aged)line([[t,base+.05,Z-.094,.057],[t*.98,base+.14+h,Z-.08,.04]],2,.88,5);
 }
}
function chain312(g,a,b,r,drop=0){
 const delta=vec312(b,a),len=Math.hypot(...delta),steps=Math.ceil(len/(r*2.22));
 const path=t=>[a[0]+delta[0]*t,a[1]+delta[1]*t-drop*4*t*(1-t),a[2]+delta[2]*t];
 for(let j=0;j<steps;j++){
  const mid=path((j+.5)/steps),t=norm312(vec312(path((j+1)/steps),path(j/steps)));
  let u=norm312(cross312(t,Math.abs(t[1])>.97?[1,0,-.6]:[0,1,0]));
  if(j%2)u=cross312(t,u);
  const loop=[];
  for(let k=0;k<=8;k++){
   const q=k*TAU312/8;
   loop.push([...mid.map((v,i)=>v+r*(.88*Math.cos(q)*u[i]+1.49*Math.sin(q)*t[i])),r*.315]);
  }
  g.sweep(loop,3,4,0,1.33);
 }
}
function remains312(g,x,y,z,s,az){
 const c=Math.cos(az),a=Math.sin(az);
 const pt=([u,v,w,r])=>[x+s*(c*u+a*w),y+s*v,z+s*(c*w-a*u),s*r];
 const bone=(path,power=1)=>g.sweep(path.map(pt),2,5,.15,power);
 skull312(g,x,y+s*1.64,z,s*.13,az,-.26,.13);
 bone([[0,.74,-.04,.04],[0,1.12,-.09,.05],[0,1.54,0,.043]],.75);
 for(const sign of [-1,1]){
  const side=pts=>bone(pts.map(([u,v,w,r])=>[u*sign,v,w,r]));
  side([[.02,1.42,0,.031],[.217,1.38,0,.04],[.28,1.09,.03,.023],[.25,.82,.11,.018],[.27,.7,.1,.035]]);
  for(let i=0;i<6;i++){
   const h=1.38-i*.052,w=.135+.045*Math.sin(.69*i);
   side([[0,h,-.076,.02],[w*.9,h-.014,-.062,.018],[w,h-.04,.054,.016],[.04,h-.064,.127,.014]]);
  }
  side([[.02,.79,-.04,.05],[.123,.9,-.035,.082],[.11,.77,0,.052],[.02,.76,.05,.03]]);
  side([[.11,.78,0,.045],[.09,.42,.022,.035],[.1,.38,.03,.045],[.14,.035,-.032,.023],[.136,.015,.123,.03]]);
 }
}
function cage312(g,x,y,z,r,anchor,az){
 chain312(g,[x,y+r*3.3,z],anchor,r*.13);
 const ring=(h,w,th)=>{
  const loop=[];
  for(let i=0;i<=12;i++)loop.push([x+r*w*Math.cos(i*TAU312/12),y+r*h,z+r*w*Math.sin(i*TAU312/12),th*r]);
  g.sweep(loop,3,5,0,1.4);
 };
 for(let i=0;i<10;i++){
  const c=Math.cos(i*TAU312/10),s=Math.sin(i*TAU312/10);
  g.sweep([[.66,0],[.77,2.17],[.58,2.72],[.04,3.23]].map(([w,h])=>[x+c*r*w,y+h*r,z+s*r*w,r*.038]),3,4,0,1.28);
 }
 ring(0,.68,.085);ring(2.16,.78,.075);ring(2.73,.6,.055);
 g.sweep([[x,y-.082*r,z,r*.74],[x,y+.06*r,z,r*.74]],3,10);
 remains312(g,x,y+.07*r,z,1.40*r,az);
}
