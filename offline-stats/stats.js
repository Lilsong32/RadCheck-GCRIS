const summaryProfile=languageProfile()
function takePair(encoded){
 const [findings,impression]=JSON.parse(Buffer.from(encoded,'base64').toString('utf8'))
 summaryProfile.take({findings,impression})
}
function printSummary(skipped){
 const totals=summaryProfile.finish()
 function section({samples,avg,words,style,candidates}){
  const frequent=items=>items.filter(([word,n])=>n>=3&&/^[\u3400-\u9fff]{2,14}$/.test(word)).slice(0,100)
  return {samples,avg,words:frequent(words),style:frequent(style),candidates:frequent(candidates)}
 }
 console.log(JSON.stringify({schema:'RadCheck-Language-1',scope:'cumulative',skipped,records:totals.records,forms:totals.forms,
     findings:section(totals.findings),impression:section(totals.impression)}))
}
