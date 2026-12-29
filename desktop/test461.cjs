const fs=require('fs'),assert=require('assert/strict'),vm=require('vm')
const check=vm.runInNewContext(fs.readFileSync('Core.js','utf8')+';combined')
const cases=require('./cases461.json')
for(const [a,b,expected] of cases){
 const F={value:a},D={value:b}
 const all=check(F,D).hits
 if(expected)assert.ok(!all.some(h=>/侧别不同，请核对是否同一病灶/.test(h.msg)))
 const hits=all.filter(h=>h.i===46)
 assert.equal(hits.length,expected?1:0,JSON.stringify([a,b,expected]))
 assert.equal(F.value,a);assert.equal(D.value,b)
 for(const h of hits){
  assert.ok(h.msg.includes(expected))
  assert.ok(h.refs.some(r=>r.el===F)&&h.refs.some(r=>r.el===D))
  for(const r of h.refs)assert.equal(r.el.value.slice(r.pos+r.sidePos,r.pos+r.sidePos+r.sideWord.length),r.sideWord)
 }
}
console.log('4.6.1 targeted cases and offsets:',cases.length)
