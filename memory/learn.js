// In-memory extraction only. Never persist edits, free text, identifiers, time or filenames.
const cols=['findings','impression'];
function insist(value){if(!value)throw Error('invalid data')}
function amount(t,u){
 const vals=[];
 for(const m of t.matchAll(/(\d+(?:\.\d+)?)\s*(?:[x×*]\s*(\d+(?:\.\d+)?)\s*)?(cm|mm|厘米|毫米)/gi)){
  if(u==='cm'?!/cm|厘米/i.test(m[3]):!/mm|毫米/i.test(m[3]))continue;
  for(const num of [m[1],m[2]])if(num&&+num>0)vals.push(Math.round(Number(num)*(u==='cm'?10000:1000)))
 }
 return vals
}
function extract(q,r){
 const before=q.findings+'\n'+q.impression,t=r.text,after=t.findings+'\n'+t.impression;
 const observed=new Set();
 const flags=rc46.matches(after);
 for(const id of ['slots','repeat','bone'])if(flags[id])observed.add(id);
 if(r.action==='edit'&&!r.reopened){
  for(const k of cols){
   const a=q[k],b=t[k];
   if(a===b)continue;
   if(amount(a,'cm').some(v=>!amount(b,'cm').includes(v)&&amount(b,'mm').includes(v)&&!amount(a,'mm').includes(v)))observed.add('mm');
   if(rc46.matches(a).level&&!rc46.matches(b).level&&/[CTLS]\s*\d/i.test(b))observed.add('level');
   if(rc46.matches(a).sequence&&!rc46.matches(b).sequence&&/T[12]WI/i.test(b))observed.add('sequence');
   if(!a.includes('\n')&&b.trim().includes('\n')&&/胸.*腹|头.*胸|颅.*胸/.test(q.region))observed.add('layout');
  }
  if(/较前|同前|与前/.test(before)&&/前(?:次检查|片)日期/.test(after))observed.add('comparison')
 }
 return {action:r.action,change:cols.filter(k=>q[k]!==t[k]).join('+'),reviewed:r.confirmed,reopened:r.reopened,observed:r.reopened||r.action==='image'?[]:[...observed]}
}
function training(b){
 insist(b?.schema==='rc-studio-1'&&Object.hasOwn(banks,b.bank));
 const fourth=b.bank==='bb1bda7947c2de83';
 if(fourth)insist(b.premise==='given-facts-both-fields');
 const fixed=b.bank==='9bf1f7df7910c07d';
 if(fixed)insist(b.premise==='given-facts-locked-impression');
 const pool=banks[b.bank],all=Object.keys(pool),keys=Object.keys(b.done);
 insist(Array.isArray(b.queue)&&keys.length>0&&keys.length+b.queue.length===all.length&&new Set([...keys,...b.queue]).size===all.length&&[...keys,...b.queue].every(id=>all.includes(id)));
 const rows={};
 for(const id of keys){
  const q=pool[id],r=b.done[id];
  insist(r.id===id&&cols.every(k=>typeof r.text?.[k]==='string'&&r.text[k].trim()&&r.text[k].length<=2000));
  if(fixed)insist(q.impression===r.text.impression);
  const changed=cols.some(k=>q[k]!==r.text[k]);
  insist([changed?'edit':'keep','image'].includes(r.action)&&typeof r.reopened==='boolean'&&typeof r.confirmed==='boolean');
  insist(!r.confirmed||(!r.reopened&&r.action==='edit'&&['仅改措辞','文字一致性'].includes(r.reason)));
  rows[id]=extract(q,r)
  if(fourth){
   insist(typeof r.missed==='boolean'&&Array.isArray(r.votes)&&r.votes.length<=100&&r.votes.every(v=>['','有用','误报','不确定'].includes(v)))
   rows[id].missed=r.missed
   rows[id].falseAlarms=r.votes.filter(v=>v==='误报').length
   rows[id].useful=r.votes.filter(v=>v==='有用').length
   rows[id].unsure=r.votes.filter(v=>v==='不确定').length
  }
 }
 return rows
}
function vocabulary46(p){
 const result={forms:p.forms,findings:[],impression:[]};
 const hasTech=Object.hasOwn(p,'technicalVersion')||cols.some(k=>Object.hasOwn(p[k]||{},'technical'));
 if(hasTech){
  insist(p.technicalVersion===1&&p.schema==='RadCheck-Language-1'&&p.scope==='cumulative'&&Number.isSafeInteger(p.skipped)&&p.skipped>=0);
  result.technical={};
  for(const k of cols){
   const terms=p[k].technical,seen=new Set();
   insist(Array.isArray(terms)&&terms.length<=rcTech48.allowed.size&&p[k].suggest===undefined);
   result.technical[k]=terms.map(pair=>{
    insist(Array.isArray(pair)&&pair.length===2);
    const [w,n]=pair;
    insist(rcTech48.allowed.has(w)&&!seen.has(w)&&Number.isSafeInteger(n)&&n>=3&&n<=p.forms);
    seen.add(w);return [w,n]
   })
  }
 }
 insist(Number.isSafeInteger(p.forms)&&p.forms>=(hasTech?1:5)&&p.forms<=2000000);
 const regional=Object.hasOwn(p,'regionVersion')||cols.some(k=>Object.hasOwn(p[k]||{},'regions'));
 if(regional){
  insist(hasTech&&p.regionVersion===1);
  result.regions={};
  for(const k of cols){
   const all=new Map(result.technical[k]),seen=new Set(),list=p[k].regions
   insist(Array.isArray(list)&&list.length<=rcRegions481.regions.length)
   result.regions[k]=list.map(r=>{
    const {name,forms}=r
    insist(rcRegions481.regions.includes(name)&&!seen.has(name)&&Number.isSafeInteger(forms)&&forms>=3&&forms<=p.forms)
    seen.add(name)
    function verified(terms,allowed,tech){
     const used=new Set()
     insist(Array.isArray(terms)&&terms.length<=allowed.size)
     return terms.map(pair=>{
      insist(Array.isArray(pair)&&pair.length===2)
      const [w,n]=pair
      insist(allowed.has(w)&&!used.has(w)&&Number.isSafeInteger(n)&&n>=3&&n<=forms)
      if(tech)insist(all.has(w)&&n<=all.get(w))
      used.add(w);return [w,n]
     })
    }
    return {name,forms,technical:verified(r.technical,rcTech48.allowed,true),phrases:verified(r.phrases,rcRegions481.vocab,false)}
   })
  }
 }
 if(p.schema==='RadCheck-Knowledge-4.2'){
  check42(p);
  for(const k of cols)result[k]=p[k].map(([w,n])=>[w,n])
 }else{
  insist(p.schema==='RadCheck-Language-1'&&Number.isSafeInteger(p.records)&&p.records>=p.forms);
  for(const k of cols){
   const seen=new Set();
   insist(p[k].samples===p.forms);
   let terms=p[k].suggest;
   if(terms===undefined){
    // GCRIS Stats omits suggest. Coverage can overlap between the three lists.
    const distinct=new Map();
    for(const section of ['style','words','candidates']){
     const list=p[k][section];insist(Array.isArray(list)&&list.length<=1500);
     for(const pair of list){
      insist(Array.isArray(pair)&&pair.length===2&&Number.isSafeInteger(pair[1])&&pair[1]>=1&&pair[1]<=p.forms);
      distinct.set(pair[0],Math.max(pair[1],distinct.get(pair[0])||0))
     }
    }
    terms=Array.from(distinct,([word,count])=>({word,count}))
   }
   insist(Array.isArray(terms)&&terms.length<=1500);
   for(const {word:w,count:n} of terms){
    insist(typeof w==='string'&&w.length<=30&&Number.isSafeInteger(n)&&n>0&&n<=p.forms&&!seen.has(w));seen.add(w);
    if(n<5||w.length<3||/(?:见|少量|少许|多发|局限性)$|^(?:多发|少许)脑白质$|^(?:明显)?骨质破坏$/.test(w))continue;
    if(token42(w)||/^(?:见)?(?:斑片状|片状|类圆形)?T[12]WI[高低]信号$/.test(w))result[k].push([w,n])
   }
  }
 }
 insist(hasTech||result.findings.length+result.impression.length>0);return result
}
function update(state,p,slot){
 if(p.schema==='rc-studio-1'){
  const rows=training(p),old=state.practice[p.bank]||{};
  insist(Object.keys(old).every(id=>Object.hasOwn(rows,id)));
  state.practice[p.bank]=rows
 }else if(p.schema===rc46.schema)state.pack=rc46.parse(p);
 else{
  insist(['web','lan','archive','desk'].includes(slot));
  if(p.schema==='RadCheck-Language-1'){
   if(p.scope==='cumulative'&&Object.hasOwn(p,'skipped'))insist(slot==='desk')
   if(slot==='lan')insist(Array.isArray(p.findings?.suggest)&&Array.isArray(p.impression?.suggest))
  }
  const summary=vocabulary46(p)
  if(p.schema==='RadCheck-Language-1'){
   summary.records=p.records
   if(Number.isSafeInteger(p.skipped)&&p.skipped>=0)summary.skipped=p.skipped
   if(cols.every(k=>Number.isSafeInteger(p[k].avg)&&p[k].avg>=0))summary.avg=cols.map(k=>p[k].avg)
  }
  if(slot==='desk'&&state.desk?.regions)insist(summary.regions);
  state[slot]=summary
 }
}
function evidence(state,id){
 return Object.values(state.practice).flatMap(group=>Object.keys(group).filter(k=>group[k].observed.includes(id))).sort()
}
