// Shared browser / desktop lexical layer. Compile literal terms, never source regexes.
function vocabulary(){
 if(vocabulary.cached)return vocabulary.cached
 const [terms,typos,edges]=/*DATA*/
 const root={next:new Map(),out:[]}
 root.fail=root
 for(const [word,kind,canonical] of terms){
  let n=root
  for(const c of word.split('')){
   if(!n.next.has(c))n.next.set(c,{next:new Map(),out:[]})
   n=n.next.get(c)
  }
  n.out.push([word,kind,canonical])
 }
 const q=[...root.next.values()]
 for(const n of q)n.fail=root
 for(let i=0;i<q.length;i++)for(const [c,n] of q[i].next){
  let p=q[i].fail
  while(p!==root&&!p.next.has(c))p=p.fail
  n.fail=p.next.get(c)||root
  n.out.push(...n.fail.out)
  q.push(n)
 }
 function scan(t){
  const found=[]
  let n=root
  for(let i=0;i<t.length;i++){
   const c=t[i]
   while(n!==root&&!n.next.has(c))n=n.fail
   n=n.next.get(c)||root
   for(const [word,kind,canonical] of n.out)found.push({word,kind,canonical,index:i+1-word.length})
  }
  return found
 }
 return vocabulary.cached={scan,typos,edges}
}
function lexicalReview(f,d,rows,hits,add,ref){
 const vocab=vocabulary(), mentions=[],seen=new Set(),scans=new Map()
 const scan=t=>{if(!scans.has(t))scans.set(t,vocab.scan(t));return scans.get(t)}
 const uncertain=/可能|不排除|不能排除|未能排除|考虑|疑似|可疑|待排|除外|建议|既往|术后|病史|较前|前次|曾有|已吸收|已消失|未再|[?？]/
 const negative=/未见|未发现|未提示|未显示|未及|未示|否认|无(?!回声|明显变化)/
 const normal=/^(?:[双两左右]肺纹理清晰[，,]?)?(?:未见|未发现)(?:明显|明确)?异常(?:表现|改变)?[。！]*$/.test(f.value.replace(/\s/g,''))
 for(const r of rows)for(const m of r.t.matchAll(/[^，,]+/g)){
  const t=m[0]
  if(uncertain.test(t))continue
  const tokens=scan(t)
  const sites=tokens.filter(x=>x.kind==='ANAT').sort((a,b)=>a.index-b.index||b.word.length-a.word.length)
  const organ=sites[0]
  if(organ&&!sites.some(v=>v.index>=organ.index+organ.word.length)&&!negative.test(t)){
   const s=t.slice(0,organ.index).match(/([左右])侧?$/)
   const signs=tokens.filter(x=>x.kind==='SIGN'&&x.index>=organ.index+organ.word.length&&x.index-organ.index<15)
   if(s&&signs.length===1&&!/双|多发|、|及|伴有/.test(t)){
    const x=signs[0], start=organ.index-s[0].length
    mentions.push({el:r.el,word:organ.canonical+x.canonical,side:s[1],neg:false,link:ref(r,t.slice(start,x.index+x.word.length),m.index+start)})
   }
  }
  let until=0
  for(const x of tokens.filter(x=>['SIGN','DISEASE'].includes(x.kind)).sort((a,b)=>a.index-b.index||b.word.length-a.word.length)){
   if(x.index<until)continue
   until=x.index+x.word.length
   const before=t.slice(0,x.index).split(/但|另见|可见|而|伴有/).pop()
   const neg=negative.test(before)
   const side=before.match(/([左右双两])侧?(?:肺[上下中]叶|肺|肾|侧)?$/)?.[1]||''
   const link=ref(r,x.word,m.index+x.index)
   if(x.canonical==='气胸'||x.canonical==='胸腔积液'||x.kind==='DISEASE')mentions.push({el:r.el,word:x.canonical,neg,side,link})
   if(normal&&r.el===d&&!neg&&x.kind==='DISEASE'&&!seen.has(x.word)&&!hits.some(h=>h.msg.includes(x.word))){
    add(17,'所见仅写未见异常，诊断有'+x.word+'，请核对描述是否完整',link)
    seen.add(x.word)
   }
  }
  if(normal&&r.el===d&&!negative.test(t)){
   const tumor=/肺(?:上叶|中叶|下叶)?(?:腺癌|鳞癌|癌)/.exec(t)
   if(tumor&&!hits.some(h=>h.msg.includes('所见仅写未见异常')))add(17,'所见仅写未见异常，诊断有'+tumor[0]+'，请核对描述是否完整',ref(r,tumor[0],m.index+tumor.index))
  }
 }
 for(const y of mentions){
  if(y.el!==d||y.neg||seen.has(y.word)||hits.some(h=>h.msg.includes(y.word)&&/冲突|否定|侧别/.test(h.msg)))continue
  const same=mentions.filter(x=>x.el===f&&x.word===y.word)
  if(same.length!==1)continue
  const x=same[0]
  const opposite=/^[左右]$/.test(x.side)&&/^[左右]$/.test(y.side)&&x.side!==y.side
  if(x.neg&&!opposite&&(!x.side||'双两'.includes(x.side)||x.side===y.side))add(17,y.word+'：所见有否定措辞，诊断为肯定，请核对',x.link,y.link)
  else if(!x.neg&&opposite&&!hits.some(h=>/侧别/.test(h.msg)&&[x.link,y.link].every(a=>h.refs.some(b=>a.el===b.el&&a.pos===b.pos&&a.sidePos<b.sidePos+(b.sideWord||'').length&&b.sidePos<a.sidePos+a.sideWord.length))))add(17,y.word+'侧别不同，请核对',x.link,y.link)
  else continue
  seen.add(y.word)
 }
 // A bridge may rephrase a missing-text reminder only. Never discard a conflict.
 for(const [sign,diag] of vocab.edges){
  const site=diag.startsWith('胆')?'胆囊':diag.startsWith('肺')?'肺':'肾'
  const pick=(el,isFinding)=>{
   const found=[]
   for(const r of rows.filter(r=>r.el===el)){
    const t=r.t
    if(uncertain.test(t)||negative.test(t)||/双|两侧|多发|、|；|其余|余未/.test(t))continue
    const sites=[...t.matchAll(/肾上腺|输尿管|肾|胆囊|肝|脾|胰|肺|甲状腺|膀胱|乳腺|卵巢|子宫|前列腺|胆管/g)]
    if(sites.length!==1||sites[0][0]!==site)continue
    const pattern=isFinding?(sign==='强回声伴声影'?/强回声(?:[，,]?后方?|[，,])?伴声影/:new RegExp(sign)):new RegExp(diag==='肺腺癌'?'肺(?:上叶|中叶|下叶)?腺癌':diag)
    const hit=pattern.exec(t)
    if(scan(t).some(v=>v.kind==='ANAT'&&v.index!==sites[0].index&&!['肾盂','肾窦','肾盏','肺上叶','肺下叶','肺中叶'].includes(v.word)))continue
    if(!hit||hit.index<sites[0].index||hit.index-sites[0].index>12)continue
    const side=t.slice(0,sites[0].index).match(/([左右])侧?$/)?.[1]||''
    if(site!=='胆囊'&&!side)continue
    const start=sites[0].index-(side?(/侧$/.test(t.slice(0,sites[0].index))?2:1):0)
    found.push({side,lobe:t.match(/肺([上中下]叶)/)?.[1],link:ref(r,t.slice(start,hit.index+hit[0].length),start)})
   }
   return found
  }
  const a=pick(f,true),b=pick(d,false)
  if(a.length!==1||b.length!==1)continue
  const x=a[0],y=b[0]
  if(x.side!==y.side||x.lobe&&y.lobe&&x.lobe!==y.lobe){
   if(hits.some(h=>h.msg.includes(diag)&&/侧别|部位不同/.test(h.msg)))continue
   const prior=hits.find(h=>h.i>=16&&h.msg.includes(diag)&&h.msg.includes('未匹配')&&h.refs.some(v=>v.el===d&&v.pos===y.link.pos))
   const msg=diag+'与'+sign+'所标侧别或部位不同，请核对'
   if(prior){prior.msg=msg;prior.refs=[x.link,y.link]}
   else add(17,msg,x.link,y.link)
   continue
  }
  const h=hits.find(h=>h.i>=16&&h.msg.includes(diag)&&/未匹配|相关的措辞/.test(h.msg)&&h.refs.some(v=>v.el===d&&v.pos===y.link.pos))
  if(h){h.msg=diag+'：所见提及「'+sign+'」，请人工确认对应关系';h.refs=[x.link,y.link]}
  if(h&&diag==='肾积水'){
   const j=hits.findIndex(v=>v.i===17&&v.msg.startsWith('所见有肾盂扩张，诊断未匹配')&&v.refs.some(z=>z.el===f&&z.pos===x.link.pos))
   if(j>=0)hits.splice(j,1)
  }
  if(diag==='肺腺癌'){
   const n=hits.find(h=>h.msg.includes('所见有肺结节')&&h.refs.some(v=>v.pos===x.link.pos&&v.el===f))
   if(n){n.msg='所见为磨玻璃结节，诊断为肺腺癌，请核对诊断依据';n.refs=[x.link,y.link]}
  }
 }
}
