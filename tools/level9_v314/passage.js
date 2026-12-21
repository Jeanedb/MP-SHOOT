// Same cross sections for the trail mesh, overhead plan and foot placement.
// Full-width runouts mate with the two portals at the far ends.
function lip314(x,side){
 const t=x+98,bend=Math.min(1,t/6,(46-t)/7);
 return .78*bend*Math.sin(.36*t)+side*(2+bend*(.16*Math.sin(.85*t+side)+.12*Math.sin(3.7*t)-.27));
}
function edge314(x,side){
 const a=Math.floor(x*2)*.5;
 return lip314(a,side)+(lip314(a+.5,side)-lip314(a,side))*2*(x-a);
}
function cause314(){
 const g=forge312('gorge',7914),rand=g.rnd;
 let prev;
 for(let i=0;i<=92;i++){
  const x=-98+i*.5,a=lip314(x,-1),b=lip314(x,1),row=[];
  for(let j=0;j<=8;j++){
   const z=a+(b-a)*(j+(j%8?(rand()-.5)*.54:0))/8;
   const y=(i===92?0:(rand()-.56)*(j%8?.045:.12));
   row.push([x,y,z]);
   if(i&&j)g.quad(prev[j-1],prev[j],row[j],row[j-1],[0,1,0],0);
  }
  if(i)for(const s of [-1,1]){
   const j=s===1?8:0,a=prev[j],b=row[j];
   g.quad(a,b,[x,-30,b[2]-s*.48],[x-.5,-30,a[2]-s*.48],[0,0,s],0);
   const w=.13+rand()*.27;
   g.crag(x,b[2]-s*.12,-2.5-rand()*5,.02+rand()*.19,w,0,0);
   if(rand()<.68)g.crag(x,b[2]-s*(.17+rand()*.44),-.18,.03+rand()*.13,.06+rand()*.095,.04,.05);
  }
  if(!i)g.quad(row[0],row[8],[x,-30,b],[x,-30,a],[-1,0,0],0);
  prev=row;
 }
 g.flush(12);
 box9(-77,-29.51,0,67,1,44,C9.white,false,1,art9().lava,10);
}
// A fissure in the rock, crossed by arches with long, broken dripstone.
// The supporting wall is set back so the nearer limbs silhouette against fire.
function abyss314(east){
 const x0=east?112:-99,x1=east?140:-52,y=east?3:0,z=east?-5:0;
 const region=east?'narrows':'gorge',g=forge312(region,east?603:122),r=g.rnd;
 const coals=forge312(region,3149);
 // Confine the crags and arch feet to this cleft. Keep adjoining rooms clear.
 const clip=(x,b,c)=>[Math.min(x1-.025,east?Math.max(x0+.025,x):x),b,c];
 g.shape(clip);
 const ridge=(x,s)=>z+s*((east?3.76:4.35)+.43*Math.sin(x*.72+s)+.17*Math.cos(x*2));
 const wall=(x,s)=>z+s*(7.3+1.75*Math.cos(x*.56+s));
 for(const s of [-1,1]){
  let prev;
  for(let x=x0-2;x<x1+3;x+=.87){
   const band=[];
   for(const [j,dy]of [-30,-8,-3,0,1.5,4,6,9,12,15,18,22].entries()){
    const d=wall(x,s)+s*(r()*1.35+1.54-.048*dy);
    band.push([x,y+dy+r()*.91,d]);
    if(prev&&j)g.quad(prev[j-1],prev[j],band[j],band[j-1],[0,0,-s],0);
   }
   prev=band;
   if(r()<.57)g.crag(x,wall(x,s),y-13,y+2+r()*12,.49+r()*1.32,.77,-s*.42);
   if(r()<.7)g.crag(x,wall(x,s),y+15,y+2+r()*10,.61+r()*.89,-1,-s*.84);
   if(r()<.25&&x>x0+1&&x<x1-1){
    const h=r()*7-.4;
    coals.fall(x,wall(x,s)-s*1.52,y+h,.19+r()*.59,.81);
   }
  }
  for(let x=x0+.6;x<x1;x+=.46+r()*.56){
   const t=r(),d=ridge(x,s)+s*.56;
   if(t<.29)continue;
   const h=.35+3.6*r();
   vein314(g,x,d,y-6,6+h,1.05,.3);
   for(let i=0;i<3;i++)g.crag(x+.7*r(),d-s*r()*.55,y-4,y+r()*h,.21+r()*.4,.36,-s*.21);
   if(t>.78)g.crag(x,d,y+10,y+4+r()*2.9,.88,.36,s*.4);
  }
 }
 ceiling314(g,x0-1,z-11,x1+2,z+11,y+16,4.6);
 for(let j=0;j<(east?3:5);j++){
  const x=x0+5+j*9.3,b=4.7+r()*4.1;
  for(let i=0;i<4;i++){
   const run=[];
   for(let k=-6;k<=6;k++){
    const t=k/6;
    run.push([x+Math.sin(t*2)+i*.52,y+b+2.2-5.1*t*t+r()*.39+i*.41,z+6.1*t,.66+r()*.78]);
   }
   g.sweep(run,1,8,.62);
  }
  for(let i=0;i<25;i++){
   const t=r()*2-1,h=y+b+2.2-5.1*t*t;
   g.crag(x+Math.sin(t*2)+r()*1.8,z+t*6,h+.48,Math.max(y+3.42,h-r()*3-.66),.13+r()*.43,.18,-.22);
  }
  for(const s of [-1,1])g.bank(x+.4,z+s*6.6,-16,y+b+4,1.58,1.1,-s*.25);
 }
 if(!east){
  face314(g,true,x0-4,-13,13,-30,18,1);
  face314(g,true,x1+.1,-14,14,7,18,-1,true);
  for(const s of [-1,1])face314(g,true,x1+.1,s<0?-14:6,s<0?-6:14,-30,8,-1);
 }
 if(east){
  for(const [x,dir,roof]of [[x0,1,8],[x1,-1,10]]){
   face314(g,true,x,z-13,z+13,roof-.28,20,dir,true);
   for(const s of [-1,1])face314(g,true,x,s<0?z-13:z+3.8,s<0?z-3.8:z+13,-29,roof+.5,dir);
  }
  for(let i=0;i<102;i++)g.crag(x0+.4+r()*27.2,z+(i%2?1:-1)*(1.9+r()*.12),y-4,y+.04+r()*.17,.11+.19*r());
 }
 g.flush(12);coals.flush();
 ash314(region,x0,x1,y,z);
 // Each hand is attached to a knuckle of rock, a bent forearm, or the wall.
 // Keep the batched animation ranges small enough to skip distant groups.
 for(let block=x0;block<x1;block+=12){
  const arm=forge312(region,Math.abs(block)*433),rock=forge312(region,114+block);
  rock.shape(clip);
  for(const s of [-1,1]){
   for(let j=0;j<12;j++){
    const x=block+j+.07+r()*.89;
    if(x>x1-1.21||x<x0+1.53)continue;
    const pos=j+(s===1?1:0),hero=(pos%3===0&&r()>.18)||(!east&&j===5&&s===-1);
    const high=!hero&&r()>.48;
    const d=east?3.15:3.7+.20*Math.sin(x*1.28);
    const a=y+(high?3.4+2.15*r():hero?-.27+2.07*r():-2.4+r()*2.5);
    const root=[x,a,z+s*d];
    const sz=hero?(east?1.96:2.47)+.63*r():1.12+1.19*r();
    const axis=[-.64+1.09*r(),high?-.69+r()*.77:hero?-.21+r()*.99:.46+.83*r(),-s];
    const palm=[r()>.18?-1:.52,-.9+r()*2.12,0];
    const w=.50+.33*r();
    rock.sweep([[x+.52,a-1.23,z+s*(d+2.72),1.91],[x-.15,a-.46,z+s*(d+.8),w*1.42],[x,a,z+s*(d-.13),w],[x-.15,a+.12,z+s*(d-.37),.07]],0,7,.51);
    if(!high)rock.crag(x,z+s*(d+.68),y-8,a+.36,.7,.25,-s*.29);
    else rock.crag(x,z+s*(d+.68),y+11,a-.31,.92,.12,-s*.25);
    petitioner313(arm,root,sz,axis,palm,r()<.64?s:-s,true);
   }
  }
  rock.flush(12);arm.flush(13);
 }
}


// Flickering embers. One pooled mesh per chasm, no particle objects.
function ash314(section,x0,x1,y,z){
 const g=forge312(section,x1+71);
 for(let i=0;i<(x1-x0)*13;i++){
  const x=x0+g.rnd()*(x1-x0),b=y-1.72+g.rnd()*7.25,d=z+(g.rnd()<.5?-1:1)*(1.9+g.rnd()*3.7);
  const s=.007+g.rnd()*.017;
  g.tri([x,b-s,d-s],[x,b,d+s],[x+.009,b+s*2,d],[-1,0,0],7);
  g.tri([x,b-s,d-s],[x,b,d+s],[x+.009,b+s*2,d],[1,0,0],7);
 }
 g.flush(14);
}
