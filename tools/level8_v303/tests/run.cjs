// Named local browser checks; used when the sandbox requires loopback/Chromium permission.
const allowed=new Set(['baseline','access','visuals','checks','live','offline','mechanics','profile']);
const name=process.argv[2];
if(!allowed.has(name))throw Error('Choose a named Level 8 V303 test');
require('./'+name+'.cjs');
