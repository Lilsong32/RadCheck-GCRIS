const fs=require('fs'),vm=require('vm'),assert=require('assert/strict')
let adapter
const {combined,category47,topics47,runLocal}=vm.runInNewContext(fs.readFileSync('Core.js','utf8')+';({combined,category47,topics47,runLocal})',{Buffer,console:{log:s=>adapter=JSON.parse(s)}})
assert.deepEqual(JSON.parse('['+fs.readFileSync('Feedback47.cs','utf8').match(/Labels=\{(.*?)\}/)[1]+']'),Array.from(topics47))
const cases=require('./cases47.json')
for(const [a,b,target,exclude] of cases){
 const f={value:a},d={value:b},h=combined(f,d).hits
 const context=JSON.stringify([a,b,h.map(x=>x.msg)])
 if(target)assert.equal(h.filter(x=>x.msg.includes(target)).length,1,context)
 else assert(!h.some(x=>x.i===47),context)
 if(exclude)assert(!h.some(x=>x.msg.includes(exclude)),context)
 runLocal(Buffer.from(JSON.stringify([a,b,null,true])).toString('base64'))
 assert.deepEqual(adapter.topics,adapter.messages.map(category47))
 assert.deepEqual(adapter.messages,Array.from(new Set(h.map(x=>x.msg))))
 assert(adapter.topics.every(t=>t===''||topics47.includes(t)))
 assert.equal(f.value,a);assert.equal(d.value,b)
}
console.log('4.7 checks, topic allowlist and unchanged text:',cases.length)
