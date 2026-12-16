const F8_CELLS301=[
 {id:'cell-58_-30.5',n:'01',lo:-36,hi:-25,back:-68,front:-58,other:-68,sign:1,offence:['UNAUTHORIZED RELAXATION'],bed:[-33.7,-64]},
 {id:'cell-58_-19.5',n:'02',lo:-25,hi:-14,back:-68,front:-58,other:-68,sign:1,offence:['REFLECTION INSUFFICIENTLY','ENTHUSIASTIC'],bed:[-22.7,-64]},
 {id:'cell-50_-19.5',n:'03',lo:-25,hi:-14,back:-44,front:-50,other:-44,sign:-1,offence:['TARNISH BY ASSOCIATION'],bed:[-20,-46.2]}
];
function f8CellGate301(d){const w=d.sx,h=d.sy,depth=.13,bars=[];for(let x=-w/2+.10;x<w/2;x+=.245)bars.push({x,y:0,z:0,sx:.065,sy:h-.12,sz:depth});for(const y of [-h/2+.09,0,h/2-.09])bars.push({x:0,y,z:0,sx:w,sy:y===0?.10:.15,sz:depth+.02});
 const data=[];for(const b of bars){const box=[];f8BoxData301(box,b.x,b.y,b.z,b.sx,b.sy,b.sz);for(let i=0;i<box.length;i+=8)data.push(box[i]/w,box[i+1]/h,box[i+2]/d.sz,box[i+3],box[i+4],box[i+5],box[i+6],box[i+7]);}const m=mesh(data);f6.meshes.push(m);d.cell301=true;d.cellMesh301=m;d.cellBars301=bars;}
function f8Cells301(){const a=f8Art301(),white=[.91,.94,.88,1];f8.cells301=[];
 for(const c of F8_CELLS301){const x0=X297(c.lo),x1=X297(c.hi),z0=Z297(c.back),zf=Z297(c.front),lo=Math.min(z0,zf),hi=Math.max(z0,zf),w=x1-x0,depth=hi-lo,d=f6.gates[c.id];f8CellGate301(d);f8.cells301.push({id:c.id,x0,x1,z0,zf});
  f8Box301((x0+x1)/2,.011,(lo+hi)/2,w-.30,.025,depth-.30,a.plain,[.65,.66,.56,1],false,.28,'cell-clean-floor');
  for(let x=x0+1.4;x<x1-.2;x+=1.4)f8Box301(x,.026,(lo+hi)/2,.018,.008,depth-.30,a.brass,F8_FINISH301.brass,false,.25,'cell-floor-seam');
  // Brass panels sit against the real existing walls; a low lid closes every upper join.
  f8Box301((x0+x1)/2,3.90,(lo+hi)/2,w-.24,.20,depth-.12,a.brass,F8_FINISH301.brass,false,.25,'cell-ceiling');
  const panel=(x,z,pw,pd)=>{f8Box301(x,1.90,z,pw,3.8,pd,a.brass,F8_FINISH301.brass,false,.34,'cell-brass');for(const y of [.16,3.76])f8Box301(x,y,z,pw+.015,.065,pd+.015,a.plain,F8_FINISH301.gold,false,.22,'cell-trim');};
  for(const x of [x0+.17,x1-.17])for(let z=lo+.2;z<hi-.2;z+=1.18){const end=Math.min(hi-.17,z+1.14);panel(x,(z+end)/2,.045,end-z);}
  for(let x=x0+.2;x<x1-.2;x+=1.18){const end=Math.min(x1-.17,x+1.14);panel((x+end)/2,z0+c.sign*.17,end-x,.045);}
  for(const [left,right]of [[x0+.17,d.x-d.openingWidth/2-.06],[d.x+d.openingWidth/2+.06,x1-.17]])if(right>left)panel((left+right)/2,zf-c.sign*.17,right-left,.045);
  for(const side of [-1,1])f8Box301(d.x+side*(d.openingWidth/2+.06),1.63,zf,.16,3.30,.24,a.brass,F8_FINISH301.gold,false,.2,'cell-frame');
  f8Box301(d.x,3.50,zf,d.openingWidth+.25,.62,.24,a.brass,F8_FINISH301.brass,false,.25,'cell-transom');
  // Rigidly aligned metal cot, crisp white bedding and a folded burgundy blanket.
  const bx=X297(c.bed[0]),bz=Z297(c.bed[1]),along=c.n==='03',bw=along?3.65:1.72,bd=along?1.72:3.65;
  f8Box301(bx,.47,bz,bw,.18,bd,a.brass,F8_FINISH301.brass,true,.18,'cell-cot');f8Box301(bx,.64,bz,bw-.10,.18,bd-.10,a.plain,white,false,.25,'cell-linen');
  for(const dx of [-bw/2+.11,bw/2-.11])for(const dz of [-bd/2+.11,bd/2-.11])f8Box301(bx+dx,.24,bz+dz,.10,.48,.10,a.brass,F8_FINISH301.gold,false,.16,'cell-cot-leg');
  f8Box301(bx+(along?-1.30:0),.81,bz+(along?0:-1.30),along?.70:1.45,.18,along?1.45:.70,a.plain,white,false,.25,'cell-pillow');
  f8Box301(bx+(along?1.10:0),.77,bz+(along?0:1.10),along?.62:1.57,.08,along?1.57:.62,a.plain,[.40,.055,.08,1],false,.25,'cell-fold');
  const tx=x1-1.1,tz=z0+c.sign*.35;f8Box301(tx,.90,tz,1.10,.09,.58,a.brass,F8_FINISH301.brass,false,.22,'cell-cleaning-shelf');f8Box301(tx,.98,tz,.86,.07,.40,a.plain,[.19,.24,.23,1],false,.2,'cell-cleaning-tray');
  f8Box301(tx,1.035,tz,.56,.025,.055,a.plain,white,false,.3,'toothbrush');for(let j=0;j<7;j++)f8Box301(tx+.12+j*.032,1.062,tz,.020,.04,.065,a.plain,white,false,.3,'toothbrush-bristles');
  f8Plaque301(tx,1.35,z0+c.sign*.21,1.7,.40,['AUTHORIZED BRUSH / 1'],'h','white');
  f8Plaque301(x0+1.62,1.84,zf+c.sign*.19,2.57,1.20,['CELL '+c.n+' / INSPECTION',...c.offence,'POLISH UNTIL CORRECTED'],'h','white');
  for(const side of [-1,1])f8Box301(d.x+side*.25,.025,zf-c.sign*.64,.16,.04,.47,a.plain,[.83,.75,.46,1],false,.28,'cell-toe-line');
  const lamp=f6Lamp256((x0+x1)/2,(lo+hi)/2,3.74,2.0);lamp.tint=[.94,1,.96,1];lamp.em=1;
  f8Speaker301('CELL '+c.n,(x0+x1)/2,3.05,z0+c.sign*.20,c.sign>0?Math.PI:0,.55,'holding');
 }
}
