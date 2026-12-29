'use strict'
const fs=require('fs'),path=require('path'),crypto=require('crypto'),vm=require('vm'),assert=require('assert/strict');
const read=f=>fs.readFileSync(path.resolve(__dirname,f),'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n');
const banks={};
for(const [ver,prefix] of [['4.5.0','P'],['4.5.1','B'],['4.6.1','C'],['4.7.0','D']]){
 const rows=read('practice-'+ver+'.txt').trim().split('\n').map((line,i)=>{
  const [modality,region,findings,impression,facts]=line.split('|');
  return {id:prefix+String(i+1).padStart(3,'0'),modality,region,findings,impression,facts}
 });
 const id=crypto.createHash('sha256').update(JSON.stringify(rows)).digest('hex').slice(0,16);
 assert.equal(id,ver==='4.5.0'?'bbb661a92b1f9cde':prefix==='B'?'bca3f93053e5fb1b':prefix==='C'?'9bf1f7df7910c07d':'bb1bda7947c2de83');
 banks[id]=Object.fromEntries(rows.map(q=>[q.id,q]))
}
const template=read('dictionary.js')+'\n';
const lib=read('../offline-stats/technical.js')+';\n'+read('../offline-stats/regions.js')+';\n'+read('engine.js')+'\nconst banks='+JSON.stringify(banks)+';\n'+template+'\n'+read('learn.js');
const mod=vm.runInNewContext(lib+'\n;({rc46,update,training,vocabulary46,evidence,banks})');
module.exports=mod;
if(require.main===module){
 const seed={practice:{},pack:{schema:mod.rc46.schema,enabled:[]}};
 const source=lib+'\nconst seed='+JSON.stringify(seed)+';\n'+read('region-view.js')+'\n'+read('ui.js');
 assert(!/<\/script/i.test(source));new vm.Script(source);
 const out=path.join(__dirname,'RadCheck-Memory-4.8.1.html');
 const html=read('ui.html').replace('/*APP*/',()=>source)
 const temp=out+'.'+crypto.randomUUID()+'.tmp'
 fs.writeFileSync(temp,html,{flag:'wx'})
 assert.equal(read(temp),html)
 fs.renameSync(temp,out)
}
