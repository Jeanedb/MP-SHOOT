// Rectangular deck cells, with one top surface per footprint. Every shared
// edge is closed unless it has a link. A link is also a map opening and route.
let f9=null, building9=false;
function plan9(){
 const cells=[],links=[],index={};
 function cell(id,name,x,z,X,Z,y=0,roof=6,zone='hq',rise=0,along='x'){
  const r={id,name,x,z,X,Z,y,roof,zone,rise,along};
  r.height=(a,b)=>y+rise*(along==='x'?(a-x)/(X-x):(b-z)/(Z-z));
  if(cells.some(s=>s.x<X&&x<s.X&&s.z<Z&&z<s.Z)||index[id])throw Error('Floor 9 overlap '+id);
  cells.push(r);index[id]=r;
 }
 // The offset security turn keeps the panorama out of sight until the gallery.
 cell('transfer','Involuntary Personnel Reception',-64,-5,-52,5,0,8);
 cell('lobby','Command Reception',-52,-7,-32,11,0,7);
 cell('guard','Security Office',-50,-17,-38,-7);
 cell('turn','Visitor Screening',-32,-5,-24,11,0,5);
 cell('view','Observation Gallery',-24,-10,-12,8,0,0,'air');
 cell('bridge','Command Causeway',-12,-4,4,4,0,0,'air');
 cell('post','Sector 47 Outpost',4,-8,16,8,0,0,'air');
 cell('incline','Command Approach',16,-4,34,4,0,0,'air',3);
 cell('landing','Command Landing',34,-10,42,10,3,0,'air');
 cell('branch','Service Walk',6,8,12,17,0,0,'air');
 cell('elbow','Service Junction',6,17,12,23,0,0,'air');
 cell('lookout','Styx Overlook',-3,16,6,26,0,0,'air');
 cell('walk','South Service Ramp',12,17,30,23,0,0,'air',3);
 cell('elbow2','Annex Approach',30,17,40,23,3,0,'air');
 cell('return','Landing Return',34,10,40,17,3,0,'air');
 cell('hub','Strategic Command Centre',42,-15,72,15,3,17,'command');
 cell('intel','Intelligence and Assessment',45,-36,62,-15,3,10,'intel');
 cell('risk','Risk Analysis',48,-48,64,-36,3,8,'intel');
 cell('comms','Communications',62,-36,78,-26,3,9,'intel');
 cell('support','Command Support',62,-26,78,-15,3,9,'intel');
 cell('brief','Briefing Room',78,-36,90,-15,3,11,'intel');
 cell('liaison','Executive Liaison',72,-12,78,3,3,8);
 cell('exec','Executive Conference Chamber',78,-15,102,7,3,12,'exec');
 cell('annex','Records Retention • A7',42,15,54,27,3,8);
 cell('cross','Registry Return',82,7,94,15,3,8);
 // The small A7 annex and the upper return are the two archive interfaces.
 const bay=(id,name,x,z,X,Z,y=3,rise=0,axis='x')=>cell(id,name,x,z,X,Z,y,34,'vault',rise,axis);
 bay('west','Eternal Archives • West Gallery',54,15,62,61);
 bay('north','Eternal Archives • Intake',62,15,100,25);
 bay('east','Eternal Archives • East Gallery',92,25,100,61);
 bay('down','Stacks • West Ramp',62,25,76,34,3,-5);
 bay('pit','Lower Index',76,25,78,34,-2);
 bay('up','Stacks • East Ramp',78,25,92,34,-2,5);
 bay('aisle','Eternal Archives • Lower Stacks',62,34,92,40,-2);
 bay('left','Retention Bay A',62,40,74,53,-2);
 bay('rise','Index Ramp',74,40,80,53,-2,5,'z');
 bay('right','Retention Bay B',80,40,92,53,-2);
 bay('index','Central Registry',62,53,92,61);
 cell('entry','Executive Access',102,-9,112,-1,3,8);
 cell('corridor','Endless Corridor • Reserved',112,-8,140,-2,3,7);
 cell('exit','Outer Defence Post',140,-10,150,0,3,10);
 cell('court','Last Parade',150,-23,186,13,3,0,'end');
 for(const [i,z,Z] of [['N',-31,-23],['S',13,21]]){
  cell('rear'+i,'Defence Access '+i,150,z,155,Z,3,0,'end');
  cell('front'+i,'Defence Return '+i,181,z,186,Z,3,0,'end');
  cell('r'+i,'Defence Ramp '+i,155,z,165,Z,3,0,'end',4);
  cell('dp'+i,'Defence Balcony '+i,165,z,171,Z,7,0,'end');
  cell('d'+i,'Forward Ramp '+i,171,z,181,Z,7,0,'end',-4);
 }
 cell('ascent','Threshold Ascent',186,-11,206,1,3,0,'end',5);
 cell('gate','The Threshold',206,-16,220,6,8,0,'end');
 function link(a,b,mid,w,label,lock=false){
  const s=index[a],t=index[b],vertical=s.X===t.x||s.x===t.X;
  if(!vertical&&s.Z!==t.z&&t.Z!==s.z)throw Error('No edge '+a+b);
  const p=vertical?Math.max(s.x,t.x):Math.max(s.z,t.z);
  const lo=vertical?Math.max(s.z,t.z):Math.max(s.x,t.x),hi=vertical?Math.min(s.Z,t.Z):Math.min(s.X,t.X);
  if(mid==null){mid=(lo+hi)/2;w=hi-lo;}
  const l={a,b,p,vertical,lo:mid-w/2,hi:mid+w/2,x:vertical?p:mid,z:vertical?mid:p,label,lock};
  if(l.lo<lo||l.hi>hi||w<=0)throw Error('Invalid passage '+a+b);
  for(const q of [l.lo,l.hi]){
   const xy=vertical?[p,q]:[q,p];
   if(Math.abs(s.height(...xy)-t.height(...xy))>.001)throw Error('Unmatched deck '+a+b);
  }
  links.push(l);
 }
 link('transfer','lobby',0,4,'COMMAND RECEPTION');
 link('lobby','guard',-44,3,'SECURITY');
 link('lobby','turn',7,4,'OBSERVATION   /   01');
 link('turn','view',-1,5,'COMMAND CAUSEWAY');
 link('view','bridge');link('bridge','post');link('post','incline');link('incline','landing');
 link('post','branch');link('branch','elbow');link('elbow','lookout');link('elbow','walk');
 link('walk','elbow2');link('elbow2','return');link('return','landing');
 link('landing','hub',0,7,'STRATEGIC COMMAND');
 link('hub','intel',53,5,'INTELLIGENCE');
 link('intel','risk',56,4,'RISK ANALYSIS');link('intel','comms',-31,4,'COMMS');
 link('comms','brief',-31,4,'BRIEFING');link('intel','support',-20,4,'SUPPORT');
 link('comms','support',69,4,'SUPPORT');link('support','brief',-20,4,'BRIEFING');
 link('brief','exec',84,4,'CONFERENCE');
 link('hub','liaison',-5,5,'EXECUTIVE');link('liaison','exec',-5,4,'CONFERENCE');
 link('hub','annex',48,4,'RECORDS   /   A7');
 link('annex','west',21,3.2,'A7   /   RETENTION');
 link('exec','cross',88,4,'REGISTRY');link('cross','north',88,4,'ARCHIVES');
 for(const pair of ['west north','north east','west down','down pit','pit up','up east','pit aisle','aisle left','aisle rise','aisle right','rise index','west index','index east'])link(...pair.split(' '));
 link('exec','entry',-5,4,'COMMAND ACCESS',true);
 link('entry','corridor',-5,4,'CORRIDOR  09');link('corridor','exit',-5,4,'OUTER DEFENCE');
 link('exit','court',-5,6,'LAST PARADE');
 for(const i of ['N','S']){link('court','rear'+i);link('rear'+i,'r'+i);link('r'+i,'dp'+i);
  link('dp'+i,'d'+i);link('d'+i,'front'+i);link('court','front'+i);}
 link('court','ascent');link('ascent','gate');
 return {cells,index,links};
}
const plan311=plan9();
function room9(x,z){return plan311.cells.find(r=>x>=r.x&&x<=r.X&&z>=r.z&&z<=r.Z);}
function height9(x,z){return room9(x,z)?.height(x,z)??-29;}
