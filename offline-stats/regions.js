// A region is a textual mention, not an inferred exam or a clinical label.
const rcRegions481=(()=>{
 const keys=[
  ['颅脑',/颅脑|头颅|颅内外|颅内|大脑|小脑|脑[干室沟池膜白灰桥叶部]|脑实质|脑组织|脑梗|脑出血|额叶|顶叶|颞叶|枕叶|基底节|丘脑|半卵圆中心|放射冠|鞍区|垂体|胼胝体/],
  ['头颈',/头颈|颈部|颈(?:总|内|外)?[动静]脉|甲状腺|鼻窦|鼻腔|上颌窦|筛窦|额窦|蝶窦|鼻咽|口咽|喉部|声带|眼眶|眼球|腮腺|颌下腺|下颌骨|中耳|内耳|乳突/],
  ['胸部',/胸部|胸腹|胸腔|胸膜|肺|心脏|心影|心包|纵隔|气管|冠脉|冠状动脉|胸主动脉|食管/],
  ['腹部',/腹部|胸腹|腹盆|腹腔|腹膜|腹主动脉|肝|胆囊|胆管|胰|脾|胃|十二指肠|小肠|结肠|肠系膜|肾|输尿管上段/],
  ['盆腔',/盆腔|腹盆|盆底|子宫|宫颈|宫腔|附件区|卵巢|膀胱|输尿管下段|前列腺|精囊|直肠|肛管/],
  ['脊柱',/脊柱|脊髓|颈椎|胸椎|腰椎|骶椎|椎间|椎体|椎管|椎弓|硬膜囊|马尾神经/],
  ['骨与关节',/骨盆|关节|半月板|韧带|肩袖|肌腱|滑囊|肩胛|肱骨|尺骨|桡骨|掌骨|指骨|股骨|髌骨|胫骨|腓骨|距骨|跟骨|跖骨|趾骨|肋骨|锁骨|胸骨|髂骨|耻骨|坐骨|髋臼|四肢/],
  ['乳腺',/乳腺|乳房|乳头后方|乳晕/]
 ]
 const regions=keys.map(([k])=>k)
 const phrases='可见 可疑 考虑 可能 倾向 建议复查 建议随访 建议结合临床 较前增大 较前缩小 较前相仿 较前减少 较前吸收 较前无明显变化 大小约 直径约 最大径约 较大者 边界清楚 边界尚清 边界欠清 边界不清 轮廓清晰 形态规则 形态不规则 类圆形 斑片状 点片状 条索状 片状 结节状 多发 散在 未见明显异常 未见明确异常 未见明显强化 未见强化 未见异常信号 未见明显异常信号 未见明显肿大淋巴结 动脉期 门静脉期 静脉期 延迟期 增强后 平扫 脂肪抑制 脂抑'.split(' ')
 const vocab=new Set(phrases),phrasePattern=new RegExp(phrases.slice().sort((a,b)=>b.length-a.length).join('|'),'g')
 const tokens=[...rcTech48.allowed,...phrases],index=new Map(tokens.map((t,i)=>[t,1n<<BigInt(i)]))
 function extract(t){
  const groups=new Map()
  // Do not inherit a heading, side or organ from another fragment or column.
  for(const part of t.split(/[。；;!！?？\r\n]|(?<![0-9０-９])[.．]|[.．](?![0-9０-９])/)){
   if(!part.trim())continue
   const tech=rcTech48.extract(part)
   const names=keys.filter(([,r])=>r.test(part)).map(([name])=>name)
   if([...tech].some(w=>w.includes('/'))&&!names.includes('脊柱'))names.push('脊柱')
   if(names.length!==1)continue
   const key=names[0]
   let mask=groups.get(key)||0n
   for(const word of tech)mask|=index.get(word)
   for(const m of part.matchAll(phrasePattern))mask|=index.get(m[0])
   groups.set(key,mask)
  }
  return groups
 }
 function counter(){
  // Retain only two masks per (form,region). Same-form numeric variants union terms.
  const store=[new Map(),new Map()]
  function take(form,a,b){
   for(const [i,t] of [a,b].entries()){
    for(const [name,bits] of extract(t)){
     if(!store[i].has(name))store[i].set(name,new Map())
     const forms=store[i].get(name)
     forms.set(form,(forms.get(form)||0n)|bits)
    }
   }
  }
  function section(i){
   const result=[]
   for(const name of regions){
    const forms=store[i].get(name)
    if(!forms||forms.size<3)continue
    const counts=new Array(tokens.length).fill(0)
    for(const mask of forms.values())for(let bits=mask;bits;bits&=bits-1n)counts[bitIndex.get(bits&-bits)]++
    const list=tokens.map((w,j)=>[w,counts[j]]).filter(([,n])=>n>=3).sort(([a,n],[b,m])=>m-n||(a<b?-1:1))
    result.push({name,forms:forms.size,technical:list.filter(([w])=>rcTech48.allowed.has(w)),phrases:list.filter(([w])=>vocab.has(w))})
   }
   return result
  }
  const bitIndex=new Map(tokens.map((t,i)=>[index.get(t),i]))
  return {take,section}
 }
 return {regions,vocab,counter}
})()
