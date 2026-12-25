// Stable audio IDs match app.js. Reading forms are taken from data.js.
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(__dirname, '../data.js'), 'utf8'), ctx);
const entries = vm.runInContext(`[
  ...grammar.map((g,i)=>({id:'g'+i,text:g[3],kind:'grammar'})),
  ...vocab.map((v,i)=>({id:'v'+i,text:v[1],reading:v[2],kind:'vocab'})),
  ...kanji.map((k,i)=>({id:'k'+i,text:k[3].split('（')[0],reading:k[3].split('（')[1].split('）')[0],kind:'kanji'})),
  ...listening.map((l,i)=>({id:'l'+i,text:l.body,kind:'listening'}))
]`, ctx);
process.stdout.write(JSON.stringify(entries));
