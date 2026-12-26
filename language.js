function languageProfile(){
 const chunks="左侧 右侧 双侧 双肺 两肺 左肺 右肺 双肾 左肾 右肾 上叶 中叶 下叶 上段 中段 下段 肺内 肝内 肝实质 肾内 椎间盘 可见 见 散见 散在 多发 单发 少许 少量 多枚 数枚 多个 一枚 一类 呈 示 点状 点片状 片状 斑片状 条索状 条状 线状 类圆形 圆形 不规则形 结节状 磨玻璃 实性 微小 小结节 低密度 高密度 等密度 混杂密度 液性 囊性 软组织密度 密度影 结节影 小结节影 钙化灶 低信号 高信号 异常信号 异常 密度 均匀 不均匀 尚均匀 未见 未见明显 未见明确 未见确切 未发现 未见明显异常 未见明确异常 未见确切异常 未见异常 有无 明显 明确 轻度 稍 稍高 稍低 增强扫描 增强后 增强扫描后 强化 不均匀强化 强化不均匀 呈不均匀强化 未见明显强化 未见明确强化 边界 边缘 轮廓 边界尚清 边界清楚 边界不清 边界欠清 边缘清晰 边缘光整 光滑 清晰 尚清 模糊 欠清 形态 大小 形态大小 形态规则 形态正常 正常 如常 尚可 尚光整 未见增大 未见增大淋巴结 未见明显肿大淋巴结 较大者 最大者 较大 较前 较前相仿 较前无明显变化 较前未见明显变化 较前增大 较前缩小 较前吸收 较前减少 较前增多 大小约 直径约 长径约 短径约 最大径约 约为 测得 考虑 考虑为 首先考虑 多考虑 倾向 倾向于 可能 可能性大 可能性较大 不除外 不能除外 不排除 建议 建议复查 建议随访 建议定期复查 建议随诊 建议结合临床 请结合临床 结合临床 进一步检查 随访复查 定期随访 必要时 术后 术后改变 退行性改变 退行性变 中线结构居中 腰椎生理曲度变直 腰椎生理曲度 腰椎退变 硬膜囊受压 脊髓信号 改变 伴 并 影 灶".split(' ')
 const vocab=vocabulary(), fixed=new Set(chunks)
 const pattern=new RegExp(chunks.sort((a,b)=>b.length-a.length).join('|'),'g')
 function tokens(t){
  const matches=vocab.scan(t).filter(x=>x.word.length>1)
  for(const m of t.matchAll(pattern))matches.push({word:m[0],index:m.index})
  let end=-1,run=[]
  const words=new Set(),style=new Set(),combos=new Set()
  for(const {index,word} of matches.sort((a,b)=>a.index-b.index||b.word.length-a.word.length)){
   if(index<end)continue
   if(index!==end)run=[]
   run.push(word);run=run.slice(-4)
   end=index+word.length
   if(word.length>=2)(fixed.has(word)?style:words).add(word)
   for(let n=2;n<=run.length;n++){
    const phrase=run.slice(-n).join('')
    if(phrase.length>=4&&phrase.length<=14)combos.add(phrase)
   }
  }
  return {words,style,combos}
 }
 // Never strip a negative or uncertain qualifier to make a completion.
 // Only complete, whitelisted negative endings may enter the suggestion list.
 const endings=['无明显骨质破坏','未见明显骨质破坏','未见骨质破坏','未见明显肿大淋巴结影','未见明显肿大淋巴结','未见明确异常信号','未见明显异常信号','未见明显异常','未见明确异常','未见确切异常','未见异常','未见明显强化','未见明确强化','未见积液','未见增大淋巴结']
 const hedge=/排除|除外|排查|排外|可疑|疑为|疑似|似有|似为|可能|考虑|考慮|待排|待查|有无|倾向|尚难|[?？]|既往|术后|術後|病史|原有|阴性|消失|消退|难以/
 function section(){return {samples:0,chars:0,words:new Map(),style:new Map(),combos:new Map(),suggest:new Map()}}
 const findings=section(),impression=section(),seen=new Set(),shapes=new Set()
 const shape=t=>t.replace(/[0-9０-９]+(?:[.．][0-9０-９]+)?/g,'#').replace(/[\s。；，、,.：:;！!]/g,'')
 function feed(s,t){
  if(!t)return
  s.samples++;s.chars+=t.replace(/\s/g,'').length
  const terms={words:new Set(),style:new Set(),combos:new Set()},suggest=new Set()
  for(const sentence of t.split(/[。；;！!\n]/)){
   if(!sentence.trim())continue
   if(hedge.test(sentence))continue
   if(/未|无|無|非|不(?!均匀|规则)|没|沒|否/.test(sentence)){
    const clean=sentence.trim()
    const ending=endings.find(w=>clean.endsWith(w))
    if(ending&&!/未|无|無|不|非|否|没/.test(clean.slice(0,-ending.length))){terms.style.add(ending);suggest.add(ending)}
    continue
   }
   const parts=tokens(sentence)
   for(const kind of Object.keys(terms))for(const w of parts[kind])terms[kind].add(w)
   for(const pool of Object.values(parts))for(const w of pool)if(w.length>=3)suggest.add(w)
  }
  for(const [kind,pool] of Object.entries({...terms,suggest}))for(const k of pool)s[kind].set(k,(s[kind].get(k)||0)+1)
 }
 function take(p){
  const text=x=>typeof x==='string'?x.trim():''
  const a=text(p?.findings),b=text(p?.impression)
  if(!a&&!b)return
  const key=JSON.stringify([a,b])
  if(seen.has(key))return
  seen.add(key)
  // Count one vote per pair template. Never merge or overwrite source records.
  const form=JSON.stringify([shape(a),shape(b)])
  if(shapes.has(form))return
  shapes.add(form)
  feed(findings,a);feed(impression,b)
 }
 function finish(){
  const rank=(m,min=1)=>[...m].filter(x=>x[1]>=min).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'zh'))
  const stats=s=>({suggest:rank(s.suggest,3).slice(0,1500).map(([word,count])=>({word,count})),samples:s.samples,avg:s.samples?Math.round(s.chars/s.samples):0,style:rank(s.style).slice(0,30),words:rank(s.words).slice(0,20),candidates:rank(s.combos,3)})
  return {schema:'RadCheck-Language-1',records:seen.size,forms:shapes.size,findings:stats(findings),impression:stats(impression)}
 }
 return {take,finish,tokens}
}
function learnLocal(data){
 const a=languageProfile()
 for(const [findings,impression] of JSON.parse(Buffer.from(data,'base64').toString('utf8')))a.take({findings,impression})
 const c=a.finish()
 console.log(JSON.stringify({findings:c.findings.suggest,impression:c.impression.suggest,records:c.records,forms:c.forms}))
}
