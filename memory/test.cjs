const {rc46,banks,update,evidence,vocabulary46}=require('./build.cjs');
const fs=require('fs'),assert=require('assert/strict'),vm=require('vm');
const schema=rc46.schema,pack={schema,enabled:[...rc46.ids]};
const text='右侧骨远端，信号 信号。约 1.2 cm。实测？？HU。腰 4/5 椎间盘长T2。';
const engine=vm.runInNewContext(fs.readFileSync(__dirname+'/../desktop/Core.js','utf8')+'\n;runLocal',{Buffer,console:{log:s=>result=JSON.parse(s)}});
let result;
for(const [id,f,d] of [
 ['slots','小结节（IM实际层数）。','待核对'],['repeat','未见 明显明显异常。','示例'],
 ['bone','右侧骨近端。','示例'],['mm','约 1.3 cm。','示例'],['level','胸 12 椎体。','示例'],
 ['sequence','长 T1 信号。','示例'],['layout','胸腔。'+'示例。'.repeat(25)+'肝。','示例'],['comparison','测试。','较前相仿。']
]){
 const p={schema,enabled:[id]};
 const messages=rc46.hints(f,d,p);
 assert.equal(messages.length,1,id);
 engine(Buffer.from(JSON.stringify([f,d,p])).toString('base64'));
 assert.equal(JSON.stringify(result.personal),JSON.stringify(messages));
 assert.equal(rc46.hints(f,d,null).length,0);
 assert.equal(rc46.hints(f,d,{schema,enabled:[]}).length,0);
}
for(const x of [{},null,{schema,enabled:['mm','mm']},{schema,enabled:['test']},{...pack,report:'unexpected'},'bad']){
 assert.throws(()=>rc46.parse(x));
 assert.equal(rc46.hints(text,'示例',x).length,0)
}
assert.equal(rc46.hints('上次 2025-01-01，IM 75，12 mm，右侧桡骨近端。','较前相仿。',pack).length,0);
assert.equal(rc46.hints('1 cm。','',pack).length,0);
const state={practice:{}};
for(const bank of Object.keys(banks)){
 const keys=Object.keys(banks[bank]),id=keys.shift(),q=banks[bank][id];
 const p={schema:'rc-studio-1',bank,premise:id.startsWith('D')?'given-facts-both-fields':'given-facts-locked-impression',queue:keys,done:{[id]:{id,action:'edit',text:{findings:'示例标记勿留存 信号 信号。',impression:q.impression},reopened:false,missed:true,votes:[],confirmed:false}}};
 update(state,p);update(state,p);
 assert(!JSON.stringify(state).includes('勿留存'));
 if(id.startsWith('D')){
  const badVote=structuredClone(p);badVote.done[id].votes=['free text'];assert.throws(()=>update(state,badVote))
  const change=structuredClone(p);change.done[id].text.impression+='附注。';change.done[id].votes=['误报','有用','不确定']
  update(state,change);update(state,change)
  const row=state.practice[bank][id]
  assert(row.missed&&row.falseAlarms===1&&row.unsure===1&&row.useful===1&&row.change==='findings+impression')
  assert.throws(()=>update(state,{...p,premise:''}))
 }
 if(id.startsWith('C')){
  const wrong=structuredClone(p);wrong.done[id].text.impression+='X';assert.throws(()=>update(state,wrong));
  assert.throws(()=>update(state,{...p,premise:''}));
  for(const [action,reopened] of [['image',false],['edit',true]]){
   const copy=structuredClone(p),tmp={practice:{}};
   Object.assign(copy.done[id],{action,reopened});update(tmp,copy);
   assert.equal(evidence(tmp,'repeat').length,0);
  }
 }
 const bad=structuredClone(p);bad.queue.push('unknown');assert.throws(()=>update(state,bad));
 const invalid=structuredClone(p);invalid.done[id].action='keep';assert.throws(()=>update(state,invalid));
}
assert.equal(evidence(state,'repeat').length,4);
assert.throws(()=>update(state,{schema:'rc-studio-1',bank:'bad'}));
const mock={samples:10,suggest:[{word:'T2WI高信号',count:7},{word:'测试勿保留123',count:7}]};
const s={schema:'RadCheck-Language-1',forms:10,records:11,findings:mock,impression:{samples:10,suggest:[]}};
update(state,s,'web');update(state,s,'web');
assert.equal(state.web.findings.length,1);assert.equal(state.web.findings[0][1],7);
assert(!JSON.stringify(state).includes('测试勿保留'));
assert.throws(()=>vocabulary46({...s,forms:12}));
const stats={samples:10,style:[['未见明显异常',5]],words:[['高信号',7]],candidates:[['高信号',7]]};
update(state,{...s,findings:stats,impression:stats},'desk');
assert.equal(state.desk.findings.length,2);assert.equal(state.desk.findings[1][1],7);
const extended={...s,scope:'cumulative',skipped:0,technicalVersion:1,
 findings:{...stats,technical:[['T2WI',8],['mm³',4],['L5/S1',3]]},
 impression:{...stats,technical:[['PI-RADS',3]]}};
update(state,extended,'desk');
assert.equal(state.desk.technical.findings.length,3);
assert.equal(state.desk.technical.impression[0][0],'PI-RADS');
assert.throws(()=>update(state,extended,'web'));
const before=JSON.stringify(state);
for(const terms of [[['NAME',6]],[['CT',11]],[['CT',2]],[['CT',4],['CT',5]],[['CT',3,'raw']],undefined]){
 assert.throws(()=>update(state,{...extended,findings:{...stats,technical:terms}},'desk'));
 assert.equal(JSON.stringify(state),before);
}
console.log('PASS technical allowlist, malformed counts, duplicates and wrong source');
console.log('PASS four banks, deduplication, filtering, negative controls and desktop adapter for all 8 categories')

const row481={name:'颅脑',forms:7,technical:[['T2WI',5]],phrases:[['可见',3]]}
const desk481={...extended,regionVersion:1,findings:{...extended.findings,regions:[row481]},impression:{...extended.impression,regions:[]}}
update(state,desk481,'desk')
const safe481=JSON.stringify(state)
update(state,desk481,'desk')
assert.equal(JSON.stringify(state),safe481)
for(const patch of [{name:'自由文字'},{forms:11},{technical:[['T2WI',8]]},{technical:[['CTA',3]]},{phrases:[['原始文本',3]]},{phrases:[['可见',2]]},{phrases:[['可见',4],['可见',5]]}]){
 assert.throws(()=>update(state,{...desk481,findings:{...desk481.findings,regions:[{...row481,...patch}]}},'desk'))
}
assert.throws(()=>update(state,extended,'desk'))
assert.throws(()=>update(state,{...desk481,regionVersion:2},'desk'))
assert.throws(()=>update(state,{...desk481,findings:{...desk481.findings,regions:[row481,row481]}},'desk'))
assert.equal(JSON.stringify(state),safe481)
console.log('PASS region import validation, same-source replacement, no silent downgrade')
