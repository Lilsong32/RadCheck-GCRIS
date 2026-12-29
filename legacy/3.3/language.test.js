const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
const read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n')
const web=read('RadCheck-Viewer.user.js')
const code=read('Core.js')+'\n'+read('language.js')
const webcode=web.slice(web.indexOf('// lexicon-v4:start'),web.indexOf('const palette='))+'\n'+web.slice(web.indexOf('function languageProfile()'),web.indexOf('const weekly='))
const rows=require('./RC007.json')
for(const source of [code,webcode]){
 const profile=vm.runInNewContext(source+';languageProfile')
 for(const r of rows){
  const a=profile()
  for(const word of ['甲','乙','丙'])a.take({findings:word+'。'+r.fragment,impression:r.fragment+'。'+word})
  const c=a.finish()
  for(const field of [c.findings,c.impression]){
   const words=field.suggest.map(p=>p.word)
   if(r.allow)assert(words.includes(r.allow),r.id+' required '+r.allow+' '+words)
   if(r.block){
    assert(!words.includes(r.block),r.id+' unsafe '+words)
    assert(![...field.candidates,...field.style,...field.words].some(([w])=>w===r.block))
   }
   if(!r.allow)assert.equal(words.length,0)
   assert(words.every(w=>r.fragment.includes(w)))
  }
 }
 const b=profile()
 for(const s of ['约5mm，边界清楚','约6mm，边界清楚。','约7mm, 边界清楚','约7mm, 边界清楚'])b.take({findings:s,impression:'建议随诊'})
 const c=b.finish()
 assert.equal(c.records,3);assert.equal(c.forms,1)
 assert.equal(c.findings.suggest.length+c.impression.suggest.length,0)
 const p=profile()
 for(const side of ['左肺','右肺','双肺'])p.take({findings:side+'。无明显骨质破坏。',impression:'另见异常信号。'})
 p.take({findings:'明显骨质破坏。',impression:'另见异常信号。'})
 const learned=p.finish()
 assert(!learned.findings.suggest.some(m=>m.word==='骨质破坏'||m.word==='明显骨质破坏'))
 assert(learned.findings.suggest.some(m=>m.word==='无明显骨质破坏'&&m.count===3))
 assert(!learned.impression.suggest.some(m=>m.word.includes('骨质破坏')))
}
const allow=vm.runInNewContext(web.slice(web.indexOf('function allowMemoryPrefix('),web.indexOf('function memoryOffer('))+';allowMemoryPrefix')
assert(!allow('无明显骨质','骨质'));assert(!allow('不排除少量','少量'))
assert(allow('无明显骨质','无明显骨质'));assert(allow('无明显异常。边界','边界'))
assert(web.includes("weeklyKey='rcLanguage330_'"))
assert(web.includes("archivePrefix='rcPair1_'"))
console.log('RC007',rows.length,'both fields and both engines OK. Vote, dedup, context and cache checks passed.')
