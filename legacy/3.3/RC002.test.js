const fs=require('fs'), vm=require('vm'), assert=require('assert/strict')
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'')
const rows=JSON.parse(read('RC002.cases.json'))
const c=read('Core.js')
const dict=vm.runInNewContext(c.replace('const terms=','return mistakes;const terms=')+';inspect({value:""},{value:""})')
const t=vm.runInNewContext("'use strict';\n"+c+';combined')
const hold=[6,12,18,27]
const bounded=[4,5,7,11,16,17,22,23,24,25,26,28,29,30]
const safe=['双肺问题待评估。','心影影像显示欠清。','胸腔液性密度影。','胰线样低信号。','胰腺腺癌。','胆囊石灰化。','小脑于该层面显示欠清。','侧脑室室管膜下。','甲状腺节段性改变。','锁骨拆线后。','关节节段活动。','股骨随访。','胸骨随呼吸运动。','右侧值正常。','密度度量。','增强描述见上。','增强描绘欠佳。','信号号码。','胰腺腺管。','脑室室壁。','冠壮','盖化']
const expected=118
assert.equal(Object.keys(dict).length,expected)
assert.equal(new Set(rows.map(x=>x.wrong)).size,30)
assert.equal(rows.length,30)
function verify(input,rule,tag){
 for(let d=0;d<2;d++){
  const a={value:'对照。'}, b={value:'对照。'},el=d?b:a
  const text=el.value='示例。'+input
  const {hits}=t(a,b)
  const typo=hits.filter(h=>h.i===11||h.msg.includes('错字'))
  const id=[tag,d,input].join('/')
  assert.equal(typo.length,rule?1:0,id+':'+hits.map(h=>h.msg))
  assert.equal(el.value,text)
  if(rule){
   const hit=typo[0],r=hit.refs[0]
   assert(hit.msg.includes('「'+rule.right+'」'),id)
   assert.equal(r.el,el,id)
   assert.equal(r.sideWord,rule.wrong,id)
   assert.equal(r.pos+r.sidePos,text.indexOf(rule.wrong),id)
  }
 }
}
rows.forEach((r,i)=>{
 assert.equal(Object.keys(r).sort().join(','),'area,control,example,id,reason,right,type,wrong')
 assert.equal(r.id,i+1)
 assert(['胸部','腹盆','头颈','骨关节','通用'].includes(r.area))
 assert(['同音','形近','重复','漏字'].includes(r.type))
 assert(r.reason&&r.example.length<=50&&r.control.length<=50&&/^[一-龥]{2,12}$/.test(r.wrong))
 assert.equal(r.example.split(r.wrong).length,2)
 assert.equal(r.example.replace(r.wrong,r.right),r.control)
 assert(!rows.some(x=>r.control.includes(x.wrong)))
 const adopt=!hold.includes(r.id)
 assert(!Object.keys(dict).some(x=>r.example.includes(x)&&(!adopt||x!==r.wrong)))
 verify(r.example,adopt?r:null,r.id)
 verify(r.control,null,r.id)
 if(bounded.includes(r.id))verify(r.wrong+'。',null,r.id+' isolated')
})
for(const p of safe)verify(p,null,'safe')
console.log('3.3',expected,'rules;',rows.length,'pairs;',safe.length,'extra controls;',bounded.length,'context tests. Both fields.')
console.log(Object.entries(Object.groupBy(rows,r=>r.type)).map(([k,a])=>[k,a.length]))
console.log('Naive collisions:',safe.filter(s=>rows.some(r=>s.includes(r.wrong))).length)
