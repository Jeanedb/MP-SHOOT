// Persistent local test workbench. Only the named repository suites can run.
// Holding the approved test session open avoids repeated Chromium approvals.
const fs=require('fs'),path=require('path'),{spawn}=require('child_process'),readline=require('readline');
const allowed=new Set(['ending','access','structure','checks','mechanics','live','offline','profile']);
const out=path.resolve(__dirname,'../../../docs/level8-v305');fs.mkdirSync(out,{recursive:true});
const input=readline.createInterface({input:process.stdin,output:process.stdout,terminal:false});let busy=false;
console.log('READY: ending access structure checks mechanics live offline profile; quit');
input.on('line',line=>{const name=line.trim();if(name==='quit'&&!busy){input.close();return;}if(busy||!allowed.has(name)){console.log('REJECTED: busy or unknown suite');return;}busy=true;
 const log=path.join(out,(name==='live'?'live-standard':name)+'.log'),fd=fs.openSync(log,'w');
 const child=spawn(process.execPath,[path.join(__dirname,name+'.cjs')],{cwd:path.resolve(__dirname,'../../..'),env:{...process.env,MP_SHOOT_TEST_OUTPUT:out},stdio:['ignore',fd,fd]});
 child.on('exit',code=>{fs.closeSync(fd);busy=false;console.log(JSON.stringify({suite:name,code,tail:fs.readFileSync(log,'utf8').trim().split('\n').slice(-9)}));});
 child.on('error',e=>{fs.closeSync(fd);busy=false;console.log('ERROR '+e.message);});
});
