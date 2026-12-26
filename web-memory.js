const choiceKey='rcPhrase320_'+(rcLocal?'lan':'web')
const memoryBar=doc.createElement('div')
memoryBar.innerHTML='<small>用语记忆 · 点击候选仅复制</small><div></div>'
root.querySelector('section').insertBefore(memoryBar,weekly)
const memoryList=memoryBar.querySelector('div')
let memorySnapshot=null
function rankTerms(pool,prefix,votes,field){
 const score=p=>p.count+Math.min(20,(votes[field+p.word]||0)*2)
 return pool.filter(p=>p.word.startsWith(prefix)&&p.word!==prefix).sort((a,b)=>score(b)-score(a)||b.word.length-a.word.length).slice(0,4)
}
function memoryClear(){memoryList.replaceChildren();memoryBar.querySelector('small').textContent='用语记忆 · 点击候选仅复制'}
function allowMemoryPrefix(text,prefix){
 const tail=text.split(/[。；;！!\n]/).pop()
 const lead=tail.slice(0,-prefix.length)
 if(/未|无|無|没|沒|否|不|非|可能|考虑|考慮|排除|除外|待排|可疑|疑似|既往|术后|術後|有无/.test(lead))return false
 return !/排除|除外|可能|考虑|疑似|否认/.test(tail)
}
function memoryOffer(e){
 memoryClear()
 if(!e.isTrusted||e.isComposing||doc.hidden||!memorySnapshot)return
 const [a,b]=fields()
 const el=[a,b].find(x=>x&&(x===e.target||x.contains(e.target)))
 if(!el)return
 const field=el===a?'findings':'impression'
 const pool=memorySnapshot[field]?.suggest||[]
 let text=''
 if(el.tagName==='TEXTAREA')text=el.value.slice(0,el.selectionStart)
 else{
  const sel=doc.getSelection()
  if(!sel?.isCollapsed||sel.anchorNode?.nodeType!==3||!el.contains(sel.anchorNode))return
  const before=doc.createRange()
  before.selectNodeContents(el);before.setEnd(sel.anchorNode,sel.anchorOffset)
  text=before.toString()
 }
 const votes=GM_getValue(choiceKey,{})
 let ranked=[]
 for(let n=Math.min(12,text.length);n>=2&&!ranked.length;n--){
  const prefix=text.slice(-n)
  if(allowMemoryPrefix(text,prefix))ranked=rankTerms(pool,prefix,votes,field)
 }
 if(!ranked.length)return
 const identity=idleIdentity()
 for(const p of ranked){
  const btn=doc.createElement('button')
  btn.type='button';btn.textContent=p.word+' · '+p.count
  btn.onmousedown=e=>e.preventDefault()
  btn.onclick=async()=>{
   if(identity!==idleIdentity()){memoryClear();return}
   try{await navigator.clipboard.writeText(p.word)}
   catch{
    const tmp=doc.createElement('textarea'),before=doc.activeElement
    tmp.value=p.word;tmp.style.cssText='position:fixed;left:-9999px;top:0'
    root.append(tmp)
    let ok=false
    try{tmp.select();ok=doc.execCommand('copy')}catch{}
    finally{tmp.remove();if(before?.isConnected)before.focus({preventScroll:true})}
    if(!ok){memoryBar.querySelector('small').textContent='复制未获允许，请手动复制 '+p.word;return}
   }
   memoryClear()
   memoryBar.querySelector('small').textContent='已复制完整短语，请核对后使用'
   const latest=GM_getValue(choiceKey,{})
   const key=field+p.word
   latest[key]=Math.min(10,(latest[key]||0)+1)
   GM_setValue(choiceKey,latest)
  }
  memoryList.append(btn)
 }
}
doc.addEventListener('input',memoryOffer,true)
doc.addEventListener('compositionend',memoryOffer,true)
doc.addEventListener('visibilitychange',memoryClear)
doc.addEventListener('focusin',e=>{if(!host.contains(e.target))memoryClear()},true)
