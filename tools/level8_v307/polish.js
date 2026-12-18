// Sign faces use the physical aspect ratio. Cache both sides, including across restarts.
function f8Sign307(x,y,z,text,axis='h',w=3,h=.5,warning=false){
 const cache=f8Art301().labels,key=['sign307',w,h,warning,text].join('/');
 if(!cache.has(key)){
  const c=document.createElement('canvas'),W=c.width=w>=6?1024:512,H=c.height=Math.max(48,Math.round(W*h/w));
  const q=c.getContext('2d'),trim=warning?'#ffbb44':'#cda868',lines=text.split('|');
  q.fillStyle=warning?'#601710':'#101c20';q.fillRect(0,0,W,H);
  q.lineWidth=Math.max(2,Math.round(H*.023));q.strokeStyle=trim;
  const b=q.lineWidth*1.5;
  q.strokeRect(b,b,W-2*b,H-2*b);
  for(const side of [-1,1]){
   q.fillStyle=trim;
   const r=Math.max(2,H*.021);
   q.fillRect(W/2+side*(W/2-3*b)-r,H/2-r,2*r,2*r);
  }
  q.textAlign='center';q.textBaseline='middle';
  const band=H*.80/lines.length;
  lines.forEach((line,i)=>{
   const size=Math.min(band*(i ? .81 : 1.02),W*1.65/line.length);
   q.font='bold '+size+'px monospace';
   q.fillStyle=i?'#efdbac':warning?'#fff0bf':'#ffce69';
   q.fillText(line,W/2,H*.11+(i+.5)*band,W-8*b);
  });
  cache.set(key,f6Readable257(c));
 }
 return f8Box301(x,y,z,axis==='v'?.06:w,h,axis==='v'?w:.06,cache.get(key),[1,1,1,1],false,.64,'sign307');
}

function f8Header307(d,id,axis,y,w,label){
 // Cell fronts already have numbered brass plates. Keep the door crest at intake clear.
 if(id.startsWith('cell')||id==='intake')return;
 const heavy=F8_BLAST298.has(id),offset=heavy ? .875 : .325;
 const shutters=/^S[1-6]$/.test(id);
 const titles={
  courtWest:['ADJUDICATION COURT','WEST ACCESS'],
  courtSouth:['SOUTH CLOISTER','ADJUDICATION COURT'],
  dispatch:['EAST ACCESS','ADJUDICATION COURT'],
  rear296:['CONTAINMENT','MOVEMENT REVOKED']
 };
 for(const side of [-1,1]){
  const t=titles[id]?.[side<0?0:1]||(shutters?'SHUTTER 0'+id[1]:label);
  f8Sign307(d.x+(axis==='v'?side*offset:0),y+.35,d.z+(axis==='h'?side*offset:0),
            t,axis,Math.min(w+(heavy?1:0),10),heavy ? .64 : .68,shutters||id==='rear296');
 }
}

function f8Wayfinding307(){
 const a=f8Art301(),metal=F8_FINISH301.bronze;
 // Duplicate the routes at head height beside the tall moving doors.
 for(const side of [-1,1]){
  f8Sign307(21.6+side*10,3.35,19.02,'THERMAL WORKS|PRESSURE CONTROL','h',6.4,1.36);
  f8Sign307(-.62,3.35,side*8.6,'PERSONNEL|MOVEMENT WARRANT','v',5.6,1.36);
  f8Sign307(43.82,3.35,side*8.6,'DISPATCH|INNER COMMAND','v',5.6,1.36);
  f8Sign307(107.82,4.1,side*6.3,'CONTAINMENT|NO RETURN','v',4.4,1.35,true);
  // The court nameplate hangs from the lower crossbar, clear of the rostrum.
  f8Box301(X297(side*12),10.92,Z297(-27.6),.095,3.38,.095,a.plain,metal);
 }
 // Last opportunity to turn around before the rear shutter.
 for(let i=-5;i<=5;i++){
  const o=f8Box301(106.72,.022,i*.42,.52,.018,.20,a.plain,[1,.57,.10,1],false,.45,'caution307');
  o.rot=-.52;
 }
}

function f8FaceSouth307(id){
 const p=f6.controls[id],{x,z}=p.screen;
 for(const o of objects)if(o.terminalOwner303===id){
  o.x=2*x-o.x;o.z=2*z-o.z;o.rot=(o.rot||0)+Math.PI;
  if(o.solid)o.collisionRot=o.rot;
 }
 p.x=x;p.z=z+.95;
}

function f8Passages307(ctx,X,Z){
 ctx.strokeStyle='#84c8a7';ctx.lineWidth=2;
 for(const a of f8.arches304||[]){
  const v=a.axis==='v';
  ctx.beginPath();
  ctx.moveTo(X(v?a.p:a.lo),Z(v?a.lo:a.p));
  ctx.lineTo(X(v?a.p:a.hi),Z(v?a.hi:a.p));
  ctx.stroke();
 }
}

// Move the light source, lens and housing together before the ceiling rod is built.
function f8OffsetLamp307(l,dz){
 for(const o of objects)if(o===l.o||(o.x===l.x&&o.z===l.z&&Math.abs(o.y-l.o.y-.07)<.001&&o.sy===.15))o.z+=dz;
 l.z+=dz;
}
function f8MountLights307(){
 const a=f8Art301(),steel=F8_FINISH301.steel;
 for(const {x,z,o} of f6.lamps){
  if(x<-40&&Math.abs(z)===7.7){
   const cx=x<-48?-53.8:-41,cz=Math.sign(z)*8.65;
   f8Box301(cx,3.52,(z+cz)/2,.14,.14,1.04,a.plain,steel);
   f8Box301(cx,3.4,z,.14,.25,.14,a.plain,steel);
  }else if((x===-29.6&&o.y===6.7)||(x>212&&o.y===7.2)){
   const top=f8Room294(x,z)[5],bottom=o.y+.1;
   f8Box301(x,(top+bottom)/2,z,.075,top-bottom,.075,a.plain,steel);
  }
 }
}
