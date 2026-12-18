// Approved local browser workbench: only these named, offline suites may run.
const fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const allowed=new Set(['court','access','checks','live','ending','mechanics','offline','profile']);
const repo=path.resolve(__dirname,'../../..'),root='/workspace/mp-shoot-v306',queue=path.join(root,'jobs.json'),out=path.join(repo,'docs/level8-v306');
fs.mkdirSync(root,{recursive:true});fs.mkdirSync(out,{recursive:true});const seen=new Set();let idle=0;
async function main(){console.log('READY: watching named test queue '+queue);while(idle<1800){let config={jobs:[]};try{config=JSON.parse(fs.readFileSync(queue,'utf8'));}catch{}if(config.stop)break;
 const job=(config.jobs||[]).find(j=>j&&typeof j.id==='string'&&!seen.has(j.id)&&allowed.has(j.suite));
 if(!job){idle++;await new Promise(r=>setTimeout(r,1000));continue;}idle=0;seen.add(job.id);
 const log=path.join(out,(job.suite==='live'?'live-standard':job.suite)+'.log'),fd=fs.openSync(log,'w'),start=Date.now();
 const code=await new Promise(resolve=>{const p=spawn(process.execPath,[path.join(__dirname,job.suite+'.cjs')],{cwd:repo,env:{...process.env,MP_SHOOT_TEST_OUTPUT:out},stdio:['ignore',fd,fd]});p.on('exit',resolve);p.on('error',e=>{console.log('ERROR '+e.message);resolve(-1);});});fs.closeSync(fd);
 const lines=fs.readFileSync(log,'utf8').trim().split('\n');const result={id:job.id,suite:job.suite,code,seconds:Math.round((Date.now()-start)/1000),summary:lines.filter(l=>l.startsWith('PASS')||l.includes('Error')||l.includes('Assertion')).slice(-4)};
 fs.appendFileSync(path.join(out,'runs.jsonl'),JSON.stringify(result)+'\n');console.log('RESULT '+JSON.stringify(result));
 }}main().catch(e=>{console.error(e);process.exitCode=1});
