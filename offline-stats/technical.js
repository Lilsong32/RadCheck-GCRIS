// Only literal canonical labels from this closed vocabulary can leave the counter.
const rcTech48=(()=>{
 const labels='T1WI T2WI T2*WI PDWI DWI ADC FLAIR SWI STIR DCE MRCP MRA MRV MRI MR CT CTA CTU CTV HRCT MPR MIP CPR HU BI-RADS LI-RADS PI-RADS mm cm mm² mm³ cm² cm³'.split(' ')
 const levels='C1 C2 C3 C4 C5 C6 C7 T1 T2 T3 T4 T5 T6 T7 T8 T9 T10 T11 T12 L1 L2 L3 L4 L5 S1'.split(' ')
 const segments=new Map()
 for(let i=1;i<levels.length;i++){
  const a=levels[i-1],b=levels[i],label=a+'/'+(a[0]===b[0]?b.slice(1):b)
  segments.set(a+'/'+b,label);labels.push(label)
 }
 const allowed=new Set(labels)
 function extract(text){
  const out=new Set()
  const t=text.normalize('NFKC').toUpperCase().replace(/[‐‑‒–—−]/g,'-')
  for(const m of t.matchAll(/(?<![A-Z0-9_])([CTLS]\d{1,2})\s*[/\\-]\s*([CTLS]?\d{1,2})(?![A-Z0-9_])/g)){
   const a=m[1],b=/^\d/.test(m[2])?a[0]+m[2]:m[2]
   const label=segments.get(a+'/'+b)
   if(label)out.add(label)
  }
  for(const m of t.matchAll(/(?<![A-Z0-9_])(?:T[12]\s*\*?\s*WI|PDWI|DWI|ADC|FLAIR|SWI|STIR|DCE|MRCP|MRA|MRV|MRI|MR|CTA|CTU|CTV|HRCT|CT|MPR|MIP|CPR)(?![A-Z0-9_])/g)){
   const label=m[0].replace(/\s/g,'')
   if(allowed.has(label))out.add(label)
  }
  for(const m of t.matchAll(/(?<![A-Z0-9_])([BLP]I)\s*-?\s*RADS(?![A-Z_])(?=\d?[ABC]?(?![A-Z0-9_]))/g))out.add(m[1]+'-RADS')
  for(const m of t.matchAll(/(?<![A-Z0-9_])(?:\d+(?:\.\d+)?\s*)?(HU|[MC]M(?:\^?[23])?|毫米|厘米|平方毫米|立方毫米|平方厘米|立方厘米)(?![A-Z0-9_])/g)){
   const u=m[1].replace('平方毫米','MM2').replace('立方毫米','MM3').replace('平方厘米','CM2').replace('立方厘米','CM3').replace('毫米','MM').replace('厘米','CM')
   out.add(u==='HU'?u:u.toLowerCase().replace('^','').replace('2','²').replace('3','³'))
  }
  return out
 }
 return {allowed,extract}
})()
