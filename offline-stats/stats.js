const regionRollup=rcRegions481.counter()
const techForms48=new Map()
function observe48(form,a,b){
 regionRollup.take(form,a,b)
 let seen=techForms48.get(form)
 if(!seen){seen=[new Set(),new Set()];techForms48.set(form,seen)}
 for(const [i,t] of [a,b].entries())for(const label of rcTech48.extract(t))seen[i].add(label)
}
function ranked48(i){
 const counts=new Map()
 for(const pair of techForms48.values())for(const label of pair[i]){
  if(!rcTech48.allowed.has(label))throw Error('Unexpected label')
  counts.set(label,(counts.get(label)||0)+1)
 }
 return [...counts].filter(([,n])=>n>=3).sort(([a,n],[b,m])=>m-n||(a<b?-1:1))
}
const summaryProfile=languageProfile()
function takePair(encoded){
 const [findings,impression]=JSON.parse(Buffer.from(encoded,'base64').toString('utf8'))
 summaryProfile.take({findings,impression})
}
function printSummary(skipped){
 const totals=summaryProfile.finish()
 if(totals.forms!==techForms48.size)throw Error('Form mismatch')
 function section({samples,avg,words,style,candidates},index){
  const frequent=items=>items.filter(([word,n])=>n>=3&&/^[\u3400-\u9fff]{2,14}$/.test(word)).slice(0,100)
  return {regions:regionRollup.section(index),technical:ranked48(index),samples,avg,words:frequent(words),style:frequent(style),candidates:frequent(candidates)}
 }
 console.log(JSON.stringify({schema:'RadCheck-Language-1',scope:'cumulative',technicalVersion:1,regionVersion:1,skipped,records:totals.records,forms:totals.forms,
     findings:section(totals.findings,0),impression:section(totals.impression,1)}))
}
