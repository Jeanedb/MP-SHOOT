// Evaluate the production layout and shell with lightweight geometry recorders.
// This complements the in-engine walkthrough by sampling the closed edges too.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const src=['layout','shell'].map(s=>fs.readFileSync(path.join(__dirname,'..',s+'.js'),'utf8')).join('\n');
const objects=[];
function record(x,y,z,sx,sy,sz,t,c,solid){
 const o={x,y,z,sx,sy,sz,solid};
 objects.push(o);return o;
}
const build=new Function('objects','f6Box256',src+`
 f9={};
 art9=()=>({});
 label9=()=>null;
 pitch9=()=>{};
 structure9();
 return plan311;
`);
const {cells,links}=build(objects,record);
function reach(unlocked){
 const seen=new Set(['transfer']);
 for(const id of seen)for(const l of links){
  if(l.lock&&!unlocked)continue;
  if(id===l.a)seen.add(l.b);
  if(id===l.b)seen.add(l.a);
 }
 return seen;
}
assert.equal(reach(false).has('gate'),false);
assert(reach(false).has('index'));
assert.equal(reach(true).size,cells.length);
const solids=objects.filter(o=>o.solid&&!o.floor9);
let checks=0;
for(const r of cells){
 for(const [v,p,start,end] of [[true,r.x,r.z,r.Z],[true,r.X,r.z,r.Z],[false,r.z,r.x,r.X],[false,r.Z,r.x,r.X]]){
  const joins=links.filter(l=>l.vertical===v&&l.p===p&&(l.a===r.id||l.b===r.id));
  for(let i=0;i<(end-start)*10;i++){
   const q=start+(i+.5)/10,x=v?p:q,z=v?q:p,y=r.height(x,z);
   if(joins.some(l=>q>=l.lo&&q<=l.hi))continue;
   if(r.id==='bridge'&&z===-4&&x>-7&&x< -3)continue;
   assert(solids.some(o=>Math.abs(o.x-x)<=o.sx/2+.001&&Math.abs(o.z-z)<=o.sz/2+.001&&
     (o.guard9||(o.y-o.sy/2<y+1.85&&o.y+o.sy/2>y+.12))),r.id+' open edge at '+x+','+z);
   checks++;
  }
 }
}
console.log('PASS',cells.length,'cells,',links.length,'joins,',checks,'closed edge samples and correct lock graph');
