// Evaluate the production layout and shell with lightweight geometry recorders.
// This complements the in-engine walkthrough by sampling the closed edges too.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const page=fs.readFileSync(path.resolve(__dirname,'../../../MP_SHOOT_V14_6B_317_PROOF_OF_LIFE.html'),'utf8');
const src=page.slice(page.indexOf('function f5Tri207'),page.indexOf('function f5Surface207'))+page.slice(page.indexOf('let f9=null'),page.indexOf('function horizon9()'))
 +page.slice(page.indexOf('const TAU312'),page.indexOf('function petitioner313'));
const objects=[];
function record(x,y,z,sx,sy,sz,t,c,solid){
 const o={x,y,z,sx,sy,sz,solid};
 objects.push(o);return o;
}
const build=new Function('objects','f6Box256',src+`
 f9={pools:[]};
 basalt314=()=>null;art9=()=>({});
 label9=()=>null;
 pitch9=()=>{};mesh9=x=>x;atlas312=()=>({});timbers313=()=>null;
 abyss314=()=>{};structure9();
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
assert(reach(false).has('entry'));
assert(!reach(false).has('corridor'));
assert.equal(reach(true).size,cells.length);
const solids=objects.filter(o=>o.solid&&!o.floor9);
let checks=0,exposed=0,seams=0;
const floors=objects.filter(o=>o.floor9).map(o=>o.floor9);
for(const r of cells.filter(r=>r.span)){
 const {point,L,W}=r.span;
 for(let i=0;i<500;i++){
  const [x,,z]=point((i+.5)*L/500,0,.48*W*Math.sin(i));
  const y=r.height(x,z);
  assert(floors.some(o=>x>=o.x0&&x<=o.x1&&z>=o.z0&&z<=o.z1&&Math.abs(o.a*x+o.b*z+o.c-y)<.0001));
 }
}
for(const r of cells){
 for(const [v,p,start,end] of [[true,r.x,r.z,r.Z],[true,r.X,r.z,r.Z],[false,r.z,r.x,r.X],[false,r.Z,r.x,r.X]]){
  const joins=links.filter(l=>l.vertical===v&&l.p===p&&(l.a===r.id||l.b===r.id));
  for(let i=0;i<(end-start)*10;i++){
   const q=start+(i+.5)/10,x=v?p:q,z=v?q:p,y=r.height(x,z);
   if(joins.some(l=>q>=l.lo&&q<=l.hi))continue;
   const other=cells.find(c=>c!==r&&c.x<=x&&x<=c.X&&c.z<=z&&z<=c.Z);
   if(!r.roof&&!other?.roof){
    if(other)seams++;
    else exposed++;
    assert(!solids.some(o=>o.guard9&&Math.abs(o.x-x)<o.sx/2&&Math.abs(o.z-z)<o.sz/2));
    continue;
   }
   assert(solids.some(o=>Math.abs(o.x-x)<=o.sx/2+.001&&Math.abs(o.z-z)<=o.sz/2+.001&&
     (o.guard9||(o.y-o.sy/2<y+1.85&&o.y+o.sy/2>y+.12))),r.id+' open edge at '+x+','+z);
   checks++;
  }
 }
}
console.log('PASS',cells.length,'cells,',links.length,'joins,',checks,'wall/rail samples,',exposed,'open edge samples,',seams,'balcony seam samples, 5000 span heights and lock graph');

// A ray from either side must meet the correct surface of a thin ramp.
// Use the same intersection function as the game's hitscan code.
const ray=new Function(page.slice(page.indexOf('function f8FoundationRay304'),page.indexOf('const rayBefore304='))+';return f8FoundationRay304;')();
const slabs=objects.filter(o=>o.floor9&&o.group9==='vault');
assert.equal(slabs.filter(o=>o.fp112Material===17).length,1);
let samples=0;
for(const cell of cells.filter(r=>r.zone==='vault')){
 for(let x=cell.x+.25;x<cell.X;x+=.5)for(let z=cell.z+.25;z<cell.Z;z+=.5){
  const hit=slabs.filter(({floor9:p})=>x>p.x0&&x<p.x1&&z>p.z0&&z<p.z1);
  assert.equal(hit.length,1,cell.id+' missing or overlapping slab');
  const foundation304=hit[0].floor9,y=cell.height(x,z);
  assert(Math.abs(ray(x,y+2,z,0,-1,0,{foundation304}).y-y)<1e-6);
  assert(Math.abs(ray(x,y-2,z,0,1,0,{foundation304}).y-y+.38)<1e-6);
  samples++;
 }
}
console.log('PASS',samples,'archive floor and underside pairs');
