const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n')
const cases=[]
function add(k,id,f,d,target){
 assert(f&&d)
 cases.push({k,id,f,d,target})
}
const unique=new Set(),areas={}
for(const row of require('./RC003.json')){
 const {id,area,a,b,findings,same,conflict,reason}=row
 assert.deepEqual(Object.keys(row).sort(),['a','area','b','conflict','findings','id','reason','same'])
 assert.equal(id,unique.size+1)
 const key=[a,b].map(x=>x.replace(/[左右]/,'')).sort().join('|')
 assert(reason&&a!==b&&!unique.has(key))
 unique.add(key);areas[area]=(areas[area]||0)+1
 assert.equal(findings.split(a).length,2)
 assert.equal(same,findings.replace(a,b))
 assert.equal(conflict,same.replace(/[左右]/,s=>s==='左'?'右':'左'))
 for(const s of [findings,same,conflict])assert(s.length<=45&&s.match(/[左右]/g).length===1)
 add(3,id+'-same',findings,same,'OK')
 add(3,id+'-swap',findings,conflict,'SIDE')
}
assert.deepEqual(Object.values(areas),[6,6,6,6])
for(const k of [4,5,6]){
 const rows=require('./RC00'+k+'.json')
 assert.equal(new Set(rows.map(r=>r.findings+'|'+r.impression)).size,rows.length)
 for(const r of rows)add(k,r.id,r.findings,r.impression,r.target)
}
function evaluate(check,x){
 const f={value:x.f},d={value:x.d}
 const {hits,skip}=check(f,d)
 assert.equal(f.value,x.f);assert.equal(d.value,x.d)
 for(const h of hits){
  for (const r of h.refs){
   assert(r.el===f||r.el===d)
   assert.equal(r.el.value.slice(r.pos,r.pos+r.t.length),r.t)
   const [word,off]=h.i===1||h.i===4?[r.measure,r.measurePos]:h.i===8?[r.unitWord,r.unitPos]:[r.sideWord,r.sidePos]
   assert(word&&off>=0&&r.t.slice(off,off+word.length)===word,'location '+x.k+'/'+x.id)
  }
 }
 const pair=h=>h.refs.some(r=>r.el===f)&&h.refs.some(r=>r.el===d)
 const one=(pattern,both=true)=>hits.length===1&&pattern.test(hits[0].msg)&&(!both||pair(hits[0]))
 switch(x.target){
 case 'OK':return hits.length===0&&skip.length===0
 case 'SKIP':return !hits.length&&skip.length>0
 case 'SIDE':return one(/侧别/) && hits[0].refs.every(r=>r.sideWord.includes(r.el.value[0])||x.k!==3)
 case 'SITE':return one(/部位不同/)
 case 'MISSING':return one(/未匹配|仅匹配到其他/)
 case 'SIZE1':case 'SIZE2':return hits.length===Number(x.target.at(-1))&&hits.every(h=>pair(h)&&[1,4].includes(h.i)&&h.msg.includes('尺寸'))
 case 'FORMAT':return one(/漏写|数字格式/,false)
 case 'UNIT':return one(/长度单位/,false)
 case 'NEG':return one(/否定|有无表述冲突/)
 case 'LEVEL':return one(/^诊断写有 .+椎间盘/) && hits[0].msg.includes(({3:'L3/4',14:'L2/3',19:'L4/5'})[x.id])
 default:throw Error('unknown target')
 }
}
const check=vm.runInNewContext("'use strict';\n"+read('Core.js')+';combined')
assert.equal(cases.length,120)
for(const x of cases)assert(evaluate(check,x),'RC00'+x.k+' case '+x.id+' expected '+x.target)
console.log('RC003–006 passed:',cases.length)
