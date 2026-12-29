'use strict'
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
const read=p=>fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'')
const [webPath,corePath,pairsPath,tagsPath]=process.argv.slice(2)
const web=read(webPath),core=read(corePath)
const shared=web.slice(web.indexOf('// lexicon-v4:start'),web.indexOf('const palette='))
assert.equal(shared,core.slice(core.indexOf('// lexicon-v4:start'),core.indexOf('function runLocal(')))
const combined=vm.runInNewContext(shared+'\n;combined')
let desktop
const run=vm.runInNewContext(core+'\n;runLocal',{Buffer,console:{log:s=>desktop=JSON.parse(s)}})
const {rc41Patterns,rc41Change,rcSameSentences}=vm.runInNewContext(
 web.slice(web.indexOf('function rc41Patterns('),web.indexOf('function rc41Panel('))+
 '\n;({rc41Patterns,rc41Change,rcSameSentences})')
const pairs=JSON.parse(read(pairsPath)),tags=JSON.parse(read(tagsPath))
assert.equal(tags.length,pairs.length)
for(const [index,[a,b]] of pairs.entries()){
 const f={value:a},d={value:b}
 const {hits,skip,count}=combined(f,d)
 desktop=null
 run(Buffer.from(JSON.stringify([a,b])).toString('base64'))
 assert.deepEqual({messages:[...new Set(Array.from(hits,h=>h.msg))],skip:Array.from(skip),count},desktop,'QC '+index)
 assert.equal(f.value,a);assert.equal(d.value,b)
 for(const hit of hits)for(const r of hit.refs){
  const word=r.sideWord||r.unitWord||r.measure,offset=r.sidePos??r.unitPos??r.measurePos
  assert(r.el===f||r.el===d)
  assert(word&&r.el.value.slice(r.pos+offset,r.pos+offset+word.length)===word,'location '+index)
 }
 assert.deepEqual(Array.from(rc41Patterns(a,b)).sort(),tags[index].sort(),'memory '+index)
}
assert.equal(rc41Change('甲。乙。','乙。甲。'),'仅调整句序')
assert(!rcSameSentences('甲。甲。乙。','甲。乙。'))
assert(combined({value:'腰椎生理曲度正常。'},{value:'L2/3椎间盘突出。'}).hits.length)
console.log('Matched desktop QC, memory candidates and source positions:',pairs.length)
