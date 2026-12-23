const gatesOn316=new Set(['transfer','turn','landing','corridor','exit','queue','appeals','risk','forecast','omens','wire','radio','signal']);
// Keep the impossible hallway and the exposed sections of the bridges clear.
function gated316(l){
 return !!l.label&&(gatesOn316.has(l.a)||l.b==='guard'||l.b==='intel'||l.b==='cross');
}
// Each face names the destination. For the two-ended suspension bridges
// name the room across the lava, even before the bridge is visible.
function destination316(l,side){
 const coordinate=l.vertical?'x':'z';
 const a=plan311.index[l.a];
 const aPositive=a[coordinate]===l.p;
 let id=aPositive===(side<0)?l.a:l.b;
 if(['queue','denied','forecast','wire','signal'].includes(id)){
  const other=plan311.links.find(q=>q!==l&&(q.a===id||q.b===id));
  id=other.a===id?other.b:other.a;
 }
 return ({guard:'SECURITY',lobby:'RECEPTION',view:'OBSERVATION GALLERY',appeals:'GRIEVANCES',
  hub:'STRATEGIC COMMAND',landing:'COMMAND CAUSEWAY',intel:'INTELLIGENCE',cross:'REGISTRY',
  exec:'CONFERENCE',exit:'OUTER DEFENCE'})[id]||plan311.index[id].name.toUpperCase();
}
function gate316(l){
 const {x,z,vertical:v}=l,w=l.hi-l.lo,h=l.label==='STRATEGIC COMMAND'?6:3.45;
 const y=height9(x,z),W=w/2,g=forge312('stone',316+f9.gates.length);
 const {block,rod,rim}=workshop316(g);
 const radius=Math.min(w*.228,h*.26),mid=h*.54;
 // Black iron plates, recessed fire and opposing chevrons below the seal.
 block(0,h/2,0,w+.02,h,.19,4);
 for(let i=0;i<12;i++){
  const u=w*((i+.5)/12-.5);
  block(u,h*.5,0,w/12-.024,h-.12,.235,3,i%2?1.47:1.09);
 }
 for(const s of [-1,1]){
  for(const i of [-1,1]){
   block(i*(W-.19),h*.5,s*.133,.16,h,.069,3,2.4);
   block(i*(W-.37),h*.5,s*.128,.043,h-.44,.052,5);
   for(let j=0;j<7;j++){
    const a=h*(j+.5)/7;
    rod([i*(W-.19),a,s*.15],[i*(W-.19),a,s*.22],.063,6,1,.037);
   }
   for(const d of [-1,1]){
    const a=[i*(W-.23),mid+d*h*.358,s*.167],b=[0,mid+d*radius*.69,s*.167];
    rod(a,b,.103,3,2.5);
    rod([a[0],a[1]+d*.074,s*.213],[0,b[1]+d*.074,s*.213],.027,7);
   }
  }
  for(const j of [.06,.94]){
   block(0,h*j,s*.146,w-.075,.158,.111,3,2);
   block(0,h*j,s*.208,w-.101,.022,.028,6);
  }
  rod([0,mid,s*.14],[0,mid,s*.246],radius,4,1);
  rim(0,mid,s*.256,radius,.077,6);
  rim(0,mid,s*.26,radius*.81,.026,7);
  for(let j=0;j<20;j++){
   const a=TAU312*j/20;
   rod([radius*.82*Math.cos(a),mid+radius*.82*Math.sin(a),s*.27],
    [radius*.98*Math.cos(a),mid+radius*.98*Math.sin(a),s*.272],.029,6,.9);
  }
  // A cast skull acts as the lock boss. The eyes are set into the sockets.
  const S=radius*.55;
  skull312(g,0,mid,s*.293,S,s>0?0:Math.PI,0,.044,true);
  for(const d of [-1,1]){
   const line=[[.56,.46,.22,.25],[1,.65,.27,.19],[1.23,1.18,.39,.124],[1.12,1.7,.47,.008]];
   g.sweep(line.map(([a,b,c,r])=>[a*S*d,mid+b*S,s*(.293+c*S),r*S]),2,9,.07);
   rod([d*S*.41,mid+.098*S,s*(.29+S*.34)],[d*S*.41,mid+.098*S,s*(.29+S*.62)],S*.115,7,1,S*.06);
  }
 }
 const leaf=relief316(g,x,y,z,v,18,[y+h,1,1,1]);
 const frame=forge312('stone',1201);
 const f=workshop316(frame);
 for(const d of [-1,1]){
  const a=d*(W+.12);
  f.block(a,h*.5,0,.36,h+.33,.96,1,1.2);
  for(const j of [.15,h*.26,h*.75,h-.08])f.block(a,j,0,.49,.16,1.04,3,2);
  for(const s of [-1,1]){
   f.block(a,h*.5,s*.49,.12,h*.42,.08,5);
   f.block(a,h*.5,s*.535,.044,h*.41,.027,7);
   for(const j of [-1,1])f.rod([a+d*.09,h*.5+j*h*.2,s*.53],[a+d*.11,h*.5+j*(h*.2+.59),s*.62],.109,6,1.1,.006);
  }
 }
 f.block(0,h+.3,0,w+.63,.62,1.18,3,1.4);
 for(const s of [-1,1])f.block(0,h+.075,s*.6,w+.63,.047,.053,6);
 relief316(frame,x,y,z,v);
 if(!['transfer','turn','corridor'].includes(l.a)){
  for(const s of [-1,1])sign9(x+(v?s*.667:0),y+h+.32,z+(v?0:s*.667),w-.08,.54,destination316(l,s),v,'#ffcf78','#241515');
 }
 const body=box9(x,y+h*.5,z,v?.32:w,h,v?w:.32,C9.dark,true);
 body.mechanicalBatched=body.f5Moving=body.fpInvisiblePortal=body.gate316=true;
 f9.gates.push({x,z,y,w,h,v,leaf,body,amount:0,hold:0,raising:false});
 f9.pools.push([x,z,3.9,.49,.11,.022]);
}
function gates316(dt){
 for(const a of f9.gates){
  const {x,y,z,w,h,v,body,leaf}=a;
  const along=Math.abs(v?player.x-x:player.z-z),across=Math.abs(v?player.z-z:player.x-x);
  const close=along<3.52&&across<w/2+.51&&Math.abs(player.y-y-1.62)<3;
  if(close)a.hold=1.35;
  else a.hold=Math.max(0,a.hold-dt);
  const lifting=a.hold>0;
  if(lifting!==a.raising){
   a.raising=lifting;
   if(uiVolume>0&&along<9)noiseBurst(.54,lifting?.071:.047,205);
  }
  const next=Math.max(0,Math.min(1,a.amount+dt*(lifting?1.12:-.75)));
  if(next===a.amount)continue;
  a.amount=next;
  const raised=next*next*(3-2*next);
  leaf.y=y+raised*h;
  leaf.fpInvisiblePortal=next===1;
  body.sy=Math.max(.01,h*(1-raised));
  body.y=y+h-body.sy*.5;
  body.open9=next===1;
  if(uiVolume>0&&along<10&&(next===0||next===1))noiseBurst(.19,.089,108);
 }
}
