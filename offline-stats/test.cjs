'use strict'
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict')
let line
const read=f=>fs.readFileSync(f,'utf8')
const source=['Core.js','language.js','technical.js','regions.js','stats.js'].map(read).join('\n')
const {rcTech48:t,takePair,printSummary}=vm.runInNewContext(source+'\n;({rcTech48,takePair,printSummary})',{Buffer,console:{log:s=>line=s}})
const same=(text,want)=>assert.deepEqual([...t.extract(text)].sort(),want.split(' ').filter(Boolean).sort())
same('Ｔ１ＷＩ t2wi DWI、ADC，Flair/SWI CTA CTU MPR CT值30HU，5mm 0.4cm 30mm² 3mm^3','T1WI T2WI DWI ADC FLAIR SWI CTA CTU MPR CT HU mm cm mm² mm³')
same('BI-RADS 4A、li rads、PI‑RADS5 C5／6 L4-L5 L5/S1 C7/T1 T12/L1','BI-RADS LI-RADS PI-RADS C5/6 L4/5 L5/S1 C7/T1 T12/L1')
same('0.3厘米 ２平方毫米 5立方厘米','cm mm² cm³')
same('PATIENT_CT ABCT T2WI_NAME CT1234 333DWI ID12mm C1/4 L6/7 T12/13 A4/5 L5/1 CTU_2 13579','')
for(const prefix of ['甲','乙','丙']){
 for(const n of [3,4,4]){
  const pair=[prefix+'，L'+n+'/'+(n+1)+' DWI DWI '+n+'mm，SYNTHETIC_98765'+(prefix==='丙'?'':' MPR'),'建议复查。CTA','0']
  takePair(Buffer.from(JSON.stringify(pair)).toString('base64'))
 }
}
printSummary(2)
const result=JSON.parse(line)
assert.deepEqual([result.records,result.forms,result.skipped],[6,3,2])
assert.deepEqual(result.findings.technical,[['DWI',3],['L3/4',3],['L4/5',3],['mm',3]])
assert.deepEqual(result.impression.technical,[['CTA',3]])
assert(!/SYNTHETIC|98765|MPR|4mm/.test(line))
console.log('Technical normalization, thresholds, deduplication and separation passed')

// The same report can mention multiple regions. Ambiguous fragments remain global only.
const reg=vm.runInNewContext(source+'\n;rcRegions481.counter()', {Buffer,console:{log(){}}})
for(const n of [1,2,3]){
 const f='双肺可见结节，直径约3.2mm，边界清楚；肝内可见小灶，动脉期强化，直径约1cm。肝及肺复查CTA。SWI。'
 const b='L4/5椎间盘突出。脑室旁DWI高信号。影像标记SECRET987654。'
 reg.take('form'+n,f,b);reg.take('form'+n,f+'肝内直径约2cm。',b.replace('L4/5','L3/4'))
 if(n<3)reg.take('low'+n,'乳腺BI-RADS3类。','前列腺PI-RADS 4。')
}
const toNative=x=>JSON.parse(JSON.stringify(x))
const [a481,b481]=[0,1].map(i=>toNative(reg.section(i)))
assert.deepEqual(a481.map(x=>[x.name,x.forms,x.technical]),[['胸部',3,[['mm',3]]],['腹部',3,[['cm',3]]]])
assert.deepEqual(b481.map(x=>[x.name,x.forms,x.technical]),[['颅脑',3,[['DWI',3]]],['脊柱',3,[['L3/4',3],['L4/5',3]]]])
assert(a481[0].phrases.some(([w,n])=>w==='边界清楚'&&n===3))
assert(!a481[1].phrases.some(([w])=>w==='边界清楚'))
assert(!/SECRET|987654|SWI|CTA|BI-RADS|PI-RADS/.test(JSON.stringify([a481,b481])))
assert.equal(result.regionVersion,1)
assert.deepEqual(result.impression.regions,[])
assert.deepEqual(result.findings.regions[0].technical,result.findings.technical)
console.log('Region thresholds, normalized variants, ambiguity and isolation passed')

const more481=vm.runInNewContext(source+'\n;rcRegions481.counter()',{Buffer,console:{log(){}}})
for(let n=0;n<3;n++)more481.take(n,'乳腺BI-RADS 3。颈内动脉CTA。肝内动脉期强化。盆腔未见明显异常。肩关节T2WI。','乳腺。胸腹部CT。')
const find481=toNative(more481.section(0))
assert.deepEqual(find481.map(x=>x.name),['头颈','腹部','盆腔','骨与关节','乳腺'])
assert.deepEqual(find481[4].technical,[['BI-RADS',3]])
assert.deepEqual(find481[2].phrases,[['未见明显异常',3]])
assert.deepEqual(toNative(more481.section(1)),[{name:'乳腺',forms:3,technical:[],phrases:[]}])
