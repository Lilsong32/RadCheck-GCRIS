// ==UserScript==
// @name         RadCheck 影联网 · 本地文字复核
// @version      4.8.2
// @match        https://www.imagingunion.com/*
// @exclude      https://www.imagingunion.com/iunet/login*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_listValues
// @grant        GM_deleteValue
// @run-at       document-idle
// ==/UserScript==
// Uberon contributors https://obofoundry.org/ontology/uberon CC BY 3.0 https://creativecommons.org/licenses/by/3.0/ + Mondo contributors https://obofoundry.org/ontology/mondo.html CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ | selected IDs and labels, Chinese adaptations by RadCheck
(()=>{
'use strict'
const rcLocal=false
if(location.origin!=='https://www.imagingunion.com'||location.pathname.startsWith('/iunet/login'))return
/*SHARED_CHECKS*/
const palette=['rc-critical','rc-review']
let sheet
function erase(){
 if(sheet){sheet.remove();sheet=null}
 for(const k of palette)window.CSS?.highlights?.delete(k)
}
function locate(el,start,word){
 if(el.tagName==='TEXTAREA')return {start,end:start+word.length}
 const walk=doc.createTreeWalker(el,4),nodes=[]
 let raw='',n
 while((n=walk.nextNode())){nodes.push([n,raw.length]);raw+=n.data}
 const norm=s=>s.replace(/\s/g,'')
 const rendered=el.innerText
 if(norm(raw)!==norm(rendered)||!norm(word))return null
 const before=norm(rendered.slice(0,start)).length
 const positions=Array.from(raw.matchAll(/\S/g),m=>m.index)
 const left=positions[before],right=positions[before+norm(word).length-1]
 const R=doc.createRange()
 for(const [node,i] of nodes){
  if(left>=i&&left<i+node.length)R.setStart(node,left-i)
  if(right>=i&&right<i+node.length)R.setEnd(node,right-i+1)
 }
 return norm(R.toString())===norm(word)?{range:R}:null
}
function render(hits,F,a,b){
 const session=last,groups=[[],[]]
 for(const h of hits){
  const group=h.i<4||h.i===8||h.i===12||h.i===15?0:1,color=h.i===17?'#8de4d9':group?'#ffd784':'#ffaaa8'
  let box=doc.createElement('div')
  box.style.cssText='border-top:1px solid #415464;margin-top:9px;padding-top:8px;color:'+color
  box.textContent=h.msg
  mark47(box,h.msg)
  out.append(box)
  h.refs.forEach((r,j)=>{
   const el=r.el===F?a:b
   let word=h.i===8?r.unitWord:(h.i===0||h.i===2||h.i===5||h.i===7||h.i>=9)?r.sideWord:h.i===1||h.i===4?r.measure:h.i===2?r.effWord:r.t.match(h.i===3?(j?/胆囊(大小|形态|大小形态)正常/:/胆囊(全)?切除术后/):h.i===5?/左肺中叶|右肺上叶舌段/:/(双肺|未见|明显|双侧|考虑)\1/)?.[0]
   if(!word)return
   const pos=h.i===8?r.unitPos:(h.i===0||h.i===2||h.i===5||h.i===7||h.i>=9)?r.sidePos:h.i===1||h.i===4?r.measurePos:h.i===2?r.effPos:r.t.indexOf(word)
   const mark=doc.createElement('mark'),btn=doc.createElement('button')
   btn.style.cssText='display:block;text-align:left;background:#20374b;color:white;width:100%;margin-top:5px;overflow-wrap:anywhere'
   mark.style.cssText='background:'+color+';color:#111;padding:1px 2px;border-radius:3px;font-weight:bold'
   mark.textContent=word
   btn.append(el===a?'所见　':'诊断　',pos>12?'…':'',r.t.slice(Math.max(0,pos-12),pos),mark,r.t.slice(pos+word.length,pos+word.length+12),r.t.length>pos+word.length+12?'…':'')
   box.append(btn)
   let start=r.pos+pos
   try{
    const target=locate(el,start,word)
    if(!target){btn.disabled=true;return}
    if(target.range)groups[group].push(target.range)
    btn.onmousedown=e=>e.preventDefault()
    btn.onclick=()=>{
     if(dialog()){btn.title='请先取消提交再定位';return}
     if(last!==session||!last||fields()[0]!==a||fields()[1]!==b||read(a)!==last.f||read(b)!==last.d||location.href!==last.url)return clear()
     const p=locate(el,start,word)
     if(!p)return clear()
     el.scrollIntoView({block:'center'})
     el.focus({preventScroll:true})
     if(p.range){const sel=window.getSelection();sel.removeAllRanges();sel.addRange(p.range)
      const rect=p.range.getBoundingClientRect(),frame=el.getBoundingClientRect()
      if(rect.top<frame.top||rect.bottom>frame.bottom)el.scrollTop+=rect.top-frame.top-frame.height/2
     }else el.setSelectionRange(p.start,p.end)
    }
   }catch{btn.disabled=true}
  })
 }
 if(window.CSS?.highlights&&window.Highlight){
  sheet=doc.createElement('style')
  sheet.textContent='::highlight(rc-critical){background-color:#ffb6b1;color:#291414;text-decoration:underline}::highlight(rc-review){background-color:#ffdf91;color:#312400;text-decoration:underline}'
  doc.head.append(sheet)
  groups.forEach((g,i)=>{if(g.length)CSS.highlights.set(palette[i],new Highlight(...g))})
 }
}

const doc=document, one=id=>{
 const nodes=doc.querySelectorAll('#'+id)
 if(nodes.length!==1)return null
 const e=nodes[0]
 return (e.tagName==='TEXTAREA'||e.isContentEditable)&&visible(e)?e:null
}
function visible(e){return !!e.getClientRects().length&&getComputedStyle(e).visibility==='visible'}
function fields(){return [one('examFindings'),one('examImpression')]}
const read=e=>(e.tagName==='TEXTAREA'?e.value:e.innerText)
const messages=['是否提交审核？','提交后将不能更改，确认提交吗？']
function dialog(){return [...doc.querySelectorAll('.bootstrap-dialog-message')].find(e=>visible(e)&&messages.includes(e.textContent.trim()))}
const host=doc.createElement('div'),root=host.attachShadow({mode:'closed'})
host.style.cssText='position:fixed;bottom:14px;right:14px;z-index:2147483646;max-width:94vw'
root.innerHTML='<style>section{font:14px/1.65 system-ui;color:#d9e8f4;background:#122435;border:1px solid #406172;border-radius:12px;padding:8px;box-shadow:0 5px 18px #0003}button{font:inherit;cursor:pointer;color:#082f36;background:#70e2cc;border:none;border-radius:7px;padding:6px 12px}pre{font:inherit;white-space:pre-wrap;width:min(324px,80vw);max-height:38vh;overflow:auto;margin:8px}small{padding:6px}</style><section><small>RadCheck 4.8.2</small><button>检查报告</button> <button title="清除结果">×</button><pre hidden></pre></section>'
const out=root.querySelector('pre')
let last,previous,auto=false
function clear(){erase();last=null;out.textContent='';out.hidden=true;auto=false}
function show(text,color='#ffda91'){out.hidden=false;out.style.color=color;out.textContent=text}
const phrases=['边界尚清','边界清楚','边缘清晰','边缘光整','边界不清','边界欠清','未见明显异常','未见明确异常','未见确切异常','未见明显强化','未见明确强化','增强扫描','强化不均匀','呈不均匀强化','大小约','直径约','长径约','短径约','最大径约','较前相仿','较前无明显变化','较前未见明显变化','较前增大','较前缩小','考虑为','首先考虑','可能性大','建议复查','建议随访','请结合临床','建议结合临床']
const statsRules=phrases.map(x=>[x,t=>t.includes(x)]).concat([
 ['乘号 ×',t=>/\d\s*×\s*\d/.test(t)],['乘号 x',t=>/\d\s*x\s*\d/i.test(t)],['乘号 *',t=>/\d\s*[*＊]\s*\d/.test(t)],['数字紧邻 mm',t=>/\dmm(?![a-z²³])/i.test(t)],['数字空格 mm',t=>/\d +mm(?![a-z²³])/i.test(t)],['分条编号',t=>/(?:^|\n)\s*\d+[.、．]/.test(t)]])
const pairs=[[0,1],[6,7],[9,10],[29,30],[31,32],[34,35]]
const storeKey='radcheck_04_summary'
function summary(raw={}){
 const n=Number.isSafeInteger(raw?.samples)&&raw.samples>=0?raw.samples:0
 return {schema:'RadCheck-0.4-cumulative',samples:n,counts:statsRules.map(([name],i)=>[name,...[1,2].map(j=>{
 const v=raw?.counts?.[i]?.[j];return raw?.counts?.[i]?.[0]===name&&Number.isSafeInteger(v)&&v>=0&&v<=n?v:0
 })])}
}
function addSample(raw,f,d){
 const s=summary(raw);s.samples++
 statsRules.forEach(([,test],i)=>{if(test(f))s.counts[i][1]++;if(test(d))s.counts[i][2]++})
 return s
}
function suggest(s){
 let list=[]
 for(let [i,j] of pairs)for(let col of [1,2]){
  let a=s.counts[i],b=s.counts[j];if(a[col]<b[col])[a,b]=[b,a]
  if(a[col]>=10&&a[col]>=4*b[col])list.push((col===1?'所见':'诊断')+'常用「'+a[0]+'」 '+a[col]+' 次，对照「'+b[0]+'」 '+b[col]+' 次')
 }
 return list
}
const ui=doc.createElement('div')
ui.innerHTML='<style>details{width:min(345px,82vw);max-height:52vh;overflow:auto;padding:5px}summary{color:#8de4d9;cursor:pointer}details button{font-size:13px;margin:4px 3px;padding:5px 9px}details textarea{width:96%;height:110px;color:#def;background:#102030}details p{margin:6px;font-size:13px;white-space:pre-line}</style><details><summary>语言统计 · 展开</summary><p></p><button>记录词频</button><button>开启自动词频</button><button>预览导出</button><button>清空</button><p></p><p></p><div hidden><textarea readonly></textarea><button>下载 JSON</button><button>复制统计</button><p role="status"></p></div></details>'
root.querySelector('section').append(ui)
const [manual,toggle,preview,wipe,save,copyStats]=ui.querySelectorAll('button'),[head,note,choices]=ui.querySelectorAll('p'),box=ui.querySelector('div'),pane=ui.querySelector('details'),area=ui.querySelector('textarea')
let seen=null
function loadStats(){return summary(GM_getValue(storeKey,{}))}
function active(){return GM_getValue('rc_auto04',false)===true}
function refresh(){
 const s=loadStats()
 head.textContent='累计 '+s.samples+' 次 · 自动统计'+(active()?'已开':'已关')+'\n仅存预设写法计数。自动按提交询问计，取消也计入。'
 toggle.textContent=active()?'暂停自动词频':'开启自动词频'
 choices.textContent=suggest(s).join('\n')||'常用写法达到 10 次且至少为对照的 4 倍后展示偏好，不自动改规则。'
 box.hidden=true;area.value=''
}
function guard(fn){try{fn()}catch{note.textContent='统计不可用，请检查油猴存储权限。';box.hidden=true}}
function fingerprint(t){
 let h=2166136261
 for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619)
 return h>>>0
}
function record(f,d){
 if(!f.trim()||!d.trim()){note.textContent='两栏需完整';return}
 const sig=fingerprint(f)+"-"+fingerprint(d);if(seen===sig){note.textContent='与上次相同，已跳过';return}
 const next=addSample(loadStats(),f,d)
 GM_setValue(storeKey,next)
 seen=sig;refresh();note.textContent='已计入一次'
}
pane.ontoggle=()=>{if(pane.open)guard(refresh)}
manual.onclick=()=>guard(()=>{const [a,b]=fields();if(a&&b)record(read(a),read(b));else note.textContent='未识别两栏'})
toggle.onclick=()=>guard(()=>{GM_setValue('rc_auto04',!active());note.textContent='';refresh()})
preview.onclick=()=>guard(()=>{refresh();area.value=JSON.stringify(loadStats(),null,1);box.hidden=false;note.textContent='每项依次为写法、所见次数、诊断次数。仅导出预览内容。'})
const feedback=box.querySelector('p')
preview.addEventListener('click',()=>feedback.textContent='')
copyStats.onclick=async()=>{
 area.focus();area.select()
 try{await navigator.clipboard.writeText(area.value);feedback.textContent='统计已复制，可粘贴到记事本。'}
 catch{area.focus();area.select();feedback.textContent='已全选，请按 Ctrl+C 或长按复制。'}
}
save.onclick=()=>{
 feedback.textContent='下载未启动，请点击复制统计。'
 try{
 const url=URL.createObjectURL(new Blob([area.value],{type:'application/json'}))
 const link=doc.createElement('a');link.href=url;link.download='RadCheck-Stats-'+loadStats().samples+'.json';box.append(link);link.click();link.remove();feedback.textContent="已请求下载，请查看浏览器下载列表。没有文件请点复制统计。";setTimeout(()=>URL.revokeObjectURL(url),30000)
 }catch{}
}
wipe.onclick=()=>guard(()=>{if(window.confirm('清空全部累计计数并暂停自动统计？')){GM_setValue('rc_auto04',false);GM_setValue(storeKey,summary());seen=null;refresh();note.textContent='已清空'}})
window.addEventListener('pagehide',()=>{seen=null})

function run(trigger){
 clear()
 try{
 const [a,b]=fields()
 if(!a||!b||a===b)return show('未完成 · 未识别两个独立可编辑框')
 const f=read(a),d=read(b)
 const partial=!f.trim()||!d.trim()
 last={a,b,f,d,url:location.href,time:Date.now()};auto=trigger
 if(partial||f.length>12000||d.length>12000)return show('未检查 · 未完成，报告栏为空或过长')
 const F={value:f}, {hits,skip}=combined(F,{value:d})
 const remembered=rc41.recalls(f,d)
 if(partial)skip.unshift('一栏为空，未完成跨栏核对')
 const suggestions=hits.filter(h=>h.i===17).length
 hits.sort((a,b)=>Number(a.i===17)-Number(b.i===17))
 const title=suggestions?[(hits.length>suggestions?'请核对 '+(hits.length-suggestions)+' 项':''),'相关措辞 '+suggestions+' 项'].filter(Boolean).join(' · '):partial?'未完成 · 报告栏为空':hits.length?'请核对 '+hits.length+' 项':skip.length?'部分内容未匹配':'未命中已覆盖规则 · 仍需核对侧别和遗漏'
 show([...(remembered.length?remembered:[title]),...(remembered.length&&hits.length?[title]:[]),...skip.map(t=>'△ '+t),...rc46.hints(f,d,rc46active()),'人工复核'+(hits.length?(trigger?'，取消提交后再检查定位':'，点击下方原文定位'):'')+''].join('\n'),remembered.length||hits.length>suggestions?'#ffaca6':suggestions?'#8de4d9':skip.length?'#ffda91':'#c3e6f4')
 render(hits,F,a,b)
 paint47()
 if(trigger&&!partial){
  guard(()=>{if(active())record(f,d)})
  if(read(a)===f&&read(b)===d&&last?.url===location.href)recordDraft(f,d)
 }
 }catch{clear();show('读取或检测失败，请人工核对')}
}
root.querySelector('button').onmousedown=e=>e.preventDefault()
root.querySelector('button').onclick=()=>run(false)
root.querySelectorAll('button')[1].onclick=clear
// Paired reports. Only the two filtered text fields enter the script store.
const archivePrefix='rcPair1_'+(rcLocal?'lan_':'web_')
const archiveSwitch='rcPairCapture1_'+(rcLocal?'lan':'web')
function pairedKeys(){return GM_listValues().filter(k=>k.startsWith(archivePrefix)).sort()}
function captureOn(){return GM_getValue(archiveSwitch,true)===true}
function cleanReportText(raw,known){
 let text=raw.replace(/\r\n?/g,'\n').trim()
 for(const value of known){
  if(!value||value.length<2||/^(?:null|undefined|未知|无名氏)$/i.test(value))continue
  const pattern=[...value.replace(/\s/g,'')].map(c=>c.replace(/[.*+?^$()|[\]\\]/g,'\\$&')).join('[ \\t]*')
  if(pattern)text=text.replace(new RegExp(pattern,'gi'),'〔已隐去〕')
 }
 return text
 .replace(/(?:患者姓名|病人姓名|姓名|患者编号|患者ID|病人编号|病人ID|身份证号?|住院号|门诊号|登记号|影像号|病理号|检查编号|检查号|申请单号|就诊号|社保号|联系电话|联系方式|电话|手机号码?|家庭住址|住址|地址|病区|床号|出生日期|患者年龄|报告医[师生]|审核医[师生]|申请医[师生])\s*[:：]?\s*[^，,；;。\n]{1,90}/gi,'〔已隐去〕')
 .replace(/https?:\/\/\S+|[\w.+-]+@[\w.-]+\.[a-z]+/gi,'〔已隐去〕')
 .replace(/(?:19|20)\d{2}\s*[-./年]\s*\d{1,2}\s*[-./月]\s*\d{1,2}日?(?:[ T]+\d{1,2}:\d{2}(?::\d{2})?)?/g,'〔日期〕')
 .replace(/(?:\+?86[- ]?)?1[3-9]\d[- ]?\d{4}[- ]?\d{4}|[0-9０-９]{6,}[Xx]?|[A-Za-z0-9_-]{16,}/g,'〔已隐去〕')
 .replace(/(?:\d+\.){4,}\d+/g,'〔已隐去〕')
 .trim()
}
function pairText(f,d,known=[]){
 if(!f.trim()||!d.trim()||f.length>12000||d.length>12000)return null
 const parts=[f,d].map(x=>cleanReportText(x,known))
 if(parts.some(x=>!x.replace(/〔(?:已隐去|日期)〕/g,'').match(/[\u3400-\u9fffA-Za-z]/)))return null
 return {findings:parts[0],impression:parts[1]}
}
function putPair(pair,reviewed){
 const {findings,impression}=pair
 const text=JSON.stringify([findings,impression])
 const base=archivePrefix+fingerprint(text).toString(36)+'_'+text.length
 for(let i=0;i<100;i++){
  const k=base+(i?'_'+i:'')
  const old=GM_getValue(k,null)
  if(old&&(old.findings!==findings||old.impression!==impression))continue
  if(old&&(old.reviewed||!reviewed))return {key:k,duplicate:true}
  GM_setValue(k,{findings,impression,reviewed:!!reviewed})
  const saved=GM_getValue(k,null)
  if(saved?.findings!==findings||saved?.impression!==impression||saved.reviewed!==!!reviewed)throw Error()
  return {key:k,duplicate:false}
 }
 throw Error()
}
function knownValues(){
 const out=[]
 for(const id of ['patientName','patientId','patientID','accessNumber','clinicalDataUID','studyUID','examUID','patientDob','hospitalizedNo','outpatientNo','idCardNo','mobilePhone']){
  const value=doc.getElementById(id)?.value?.trim()
  if(value&&(id==='patientName'||value.length>=5))out.push(value)
 }
 return out
}
function reportPair(f,d){
 const names=doc.querySelectorAll('#patientName')
 const name=names.length===1?(names[0].value||names[0].textContent||'').trim():''
 if(!name||name.length<2||/[*＊]|^(?:null|undefined|未知|患者姓名)$/i.test(name))return null
 return pairText(f,d,[name,...knownValues()])
}
function uncertainPrivacy(pair){
 return /(?:先生|女士|患者[\u3400-\u9fff]{2,4}[，, ]|[某×]{2}|(?:市|县|区).{0,10}(?:医院|卫生院)|[０-９]{4,}|(?:\d[ -]*){7,}|(?:病历|证件|卡号|联系|姓名|身份证|签名|住址|门诊号|住院号))/.test(pair.findings+'\n'+pair.impression)
}
const library=doc.createElement('details')
library.innerHTML='<summary>本地报告库</summary><small>只存所见与诊断，独立于词频。草稿直接参与语言统计。油猴存储未另加密，过滤可能遗漏身份信息，仅限获准个人浏览器。</small><div><button>预览本稿</button> <button>开启自动记录</button> <button>浏览记录</button></div><p role="status"></p><div hidden><label>所见<textarea spellcheck="false" maxlength="12000"></textarea></label><label>诊断<textarea spellcheck="false" maxlength="12000"></textarea></label><div><button>复核并保存</button> <button>删除本条</button></div><div><button>上一条</button> <button>下一条</button></div></div><div><button>导出已复核 JSON</button> <button>清空本库</button></div>'
root.querySelector('section').append(library)
const libTitle=library.querySelector('summary'),libMsg=library.querySelector('p'),libEdit=library.querySelector('div[hidden]')
const [previewPair,togglePair,browsePair,approvePair,deletePair,prevPair,nextPair,exportPair,clearPairs]=library.querySelectorAll('button')
const [libF,libD]=library.querySelectorAll('textarea')
let libIndex=0,libKeys=[],libKey='',libContext='',libSource=null
function hidePair(){
 libF.value=libD.value='';libEdit.hidden=true;libKey='';libSource=null;libContext=''
}
function archiveStatus(msg=''){
 const enabled=captureOn()
 libTitle.textContent='本地报告库 · '+(enabled?'停笔自动存':'手动')+(msg?' · '+msg:'')
 togglePair.textContent=enabled?'暂停自动记录':'开启自动记录'
}
function libGuard(fn){
 try{fn()}catch{libMsg.textContent='本地存储操作未完成，请检查油猴权限、空间或写入结果。';libTitle.textContent='本地报告库 · 请检查存储'}
}
function archiveRefresh(){
 libKeys=pairedKeys()
 archiveStatus(libKeys.length+' 条')
}
function showPair(pair,k=''){
 hidePair();libKey=k;libContext=reportKey();libSource=pair
 libF.value=pair.findings;libD.value=pair.impression;libEdit.hidden=false
 prevPair.disabled=!k||libIndex===0;nextPair.disabled=!k||libIndex===libKeys.length-1
 deletePair.hidden=!k
 libMsg.textContent=k?('第 '+(libIndex+1)+' / '+libKeys.length+' 条 · '+(pair.reviewed?'已复核':'待复核，可能是取消提交的稿件')):'人工检查两栏，删除残留身份信息后再保存。编辑只影响本地副本。'
}
function browseAt(i){
 if(!libKeys.length){hidePair();libMsg.textContent='本库暂无记录。';return}
 libIndex=Math.min(Math.max(0,i),libKeys.length-1)
 const k=libKeys[libIndex],pair=GM_getValue(k,null)
 if(!pair){hidePair();archiveRefresh();libMsg.textContent='记录已变化，请重新浏览。';return}
 showPair(pair,k)
}
 // Keep only the current edit in memory. Never trigger from opening an old report.
let idleEdit=null, composing=false
function cancelIdle(){idleEdit=null}
function idleIdentity(){
 return JSON.stringify([reportKey(),...['patientName','patientId','patientID','studyUid','examUid','clinicalDataUid'].map(id=>{
  const e=doc.getElementById(id)
  return e?.value||e?.textContent||''
 })])
}
function markEdited(e){
 if(!e.isTrusted||doc.hidden)return
 const [a,b]=fields()
 if(!a||!b||![a,b].some(el=>el===e.target||el.contains(e.target)))return
 cancelIdle()
 libGuard(()=>{
  if(!captureOn())return
  idleEdit={a,b,key:idleIdentity(),f:read(a),d:read(b),since:performance.now()}
  archiveStatus('编辑中')
 })
}
function saveIdle(a,b){
 const p=idleEdit
 if(!p)return
 if(doc.hidden||a!==p.a||b!==p.b||p.key!==idleIdentity()||!captureOn()){
  cancelIdle();archiveStatus();return
 }
 if(composing)return
 const f=read(a),d=read(b),now=performance.now()
 if(p.f!==f||p.d!==d){
  // Unattributed changes can be caused by a patient switch. Require a fresh edit.
  cancelIdle();archiveStatus('内容已变化，等待编辑');return
 }
 if(now-p.since<2000)return
 cancelIdle()
 if(!f.trim()||!d.trim()){archiveStatus('等待两栏填写');return}
 if(f!==read(a)||d!==read(b)||p.key!==idleIdentity())return
 recordDraft(f,d)
}
doc.addEventListener('input',markEdited,true)
doc.addEventListener('compositionstart',()=>{composing=true;cancelIdle()},true)
doc.addEventListener('compositionend',e=>{composing=false;markEdited(e)},true)
doc.addEventListener('visibilitychange',()=>{if(doc.hidden){composing=false;cancelIdle()}})
window.addEventListener('pagehide',cancelIdle)

// RadCheck 4.1. The only persisted values are fixed pattern IDs.
function rc41Patterns(f,d){
 const tags=new Set(),lines=s=>s.replace(/[ \t　]/g,'').split(/[。；;\n\r！？]+/).filter(Boolean)
 const rx={"Lumbar": "腰\\s*([一二三四五1-5])\\s*(?:[-–—－/／⁄]\\s*)?(腰|骶)?\\s*([一二三四五1-5])(?![一二三四五六七八九十\\d])", "Renal": "([左右])侧?肾(?:脏)?(?!上腺|周|门|盂|盏|动脉|静脉)", "Thyroid": "甲状腺([左右])侧?叶|([左右])(?:侧|叶)?甲状腺", "Phase": "动脉期|静脉期|门脉期|延迟期|皮质期|实质期|髓质期|平扫", "Position": "上极|中部|下极|峡部", "Risk": "未见|未及|未发现|未示|未显示|未明确|未检出|无明显|无强化|否认|排除|不除外|术后|切除|既往|上次|前次|可能|考虑|疑似|待定|待排|双|两侧|多发|分别|甲状旁腺|后方|肾上腺|肾周|输尿管|淋巴结|[?？]", "Uncertain": "未见|不见|否认|排除|无明显|未发现|术后|既往|疑似|可能|未提示|不除外|双侧|双肺|双肾|[无否]"}
 const skip=s=>new RegExp(rx.Uncertain).test(s)
 const F=lines(f),D=lines(d)
 function lumbar(s){
  const num=c=>'零一二三四五'.indexOf(c)>0?'零一二三四五'.indexOf(c):Number(c)
  return s.replace(new RegExp(rx.Lumbar,'g'),(raw,left,region,right)=>{
   if(!/[一二三四五骶\-–—－/／⁄]/.test(raw))return raw
   const a=num(left),b=num(right)
   if(region==='骶')return a===5&&b===1?'L5/S1':raw
   return b===a+1?'L'+a+'/'+b:raw
  })
 }
 function focusSide(sentences,thyroid){
  const candidates=sentences.filter(s=>thyroid?s.includes('甲状腺')&&s.includes('结节'):s.includes('肾')&&/强化(?:结节|灶)/.test(s))
  if(candidates.length!==1)return null
  const s=candidates[0],m=s.match(new RegExp(thyroid?rx.Thyroid:rx.Renal))
  const phases=s.match(new RegExp(rx.Phase,'g'))||[],positions=s.match(new RegExp(rx.Position,'g'))||[]
  if(!m||new RegExp(rx.Risk).test(s)||s.match(/[左右]/g)?.length!==1||
     (thyroid?/肺|乳腺|腮腺|无结节|可疑/:/肝|胰|脾|肺|胆囊|可疑/).test(s)||
     m.index>s.indexOf(thyroid?'结节':'强化')||phases.length>1||positions.length>1||/[，,、]/.test(s))return null
  return {side:m[0].includes('左')?'左':'右',key:[positions[0],phases[0],s.includes('结节')?'结节':'灶'].join('|')}
 }
 for(const thyroid of [true,false]){
  const a=focusSide(F,thyroid),b=focusSide(D,thyroid)
  if(a&&b&&a.side!==b.side&&a.key===b.key)tags.add('侧别 · '+(thyroid?'甲状腺结节':'肾强化灶'))
 }
 const levelF=lines(lumbar(f)),levelD=lines(lumbar(d))
 for(const noun of ['突出','膨出','脱出']){
  const levels=sentences=>{
   const result=new Set()
   for(const s of sentences){
    if(skip(s)||!s.includes('椎间盘')||!s.includes(noun)||['突出','膨出','脱出'].filter(x=>s.includes(x)).length!==1)continue
    for(const [,a,i,b,j] of s.toUpperCase().matchAll(/(?<![A-Z0-9])([CTL])(\d{1,2})[／/\-–]([CTLS]?)(\d{1,2})(?!\d)/g))result.add(a+i+'/'+(a===b?'':b)+j)
   }
   return [...result]
  }
  const before=levels(levelF)
  for(const level of levels(levelD)){
   const region={C:'颈椎',L:'腰椎',T:'胸椎'}[level[0]]
   if(!before.includes(level)&&(f.includes(region)||before.some(x=>x[0]===level[0])))tags.add('节段 · '+region+'间盘'+noun)
  }
 }
 function size(s){
  const m=s.match(/(\d{1,3}(?:\.\d{1,3})?)(mm|cm|毫米|厘米)/i)
  if(!m||s.match(/\d+(?:\.\d+)?/g)?.length!==1||/[×~～<>]|多发|较前|前次|短径|距离|层厚|直径范围|其余|数枚|分别|散在/.test(s))return null
  return Math.round(Number(m[1])*(/cm|厘米/i.test(m[2])?10000:1000))
 }
 for(const organ of ['肺','肾','肾上腺','乳腺','甲状腺','卵巢','肩关节','膝关节','髋关节','胸腔','输尿管']){
  for(const what of ['结节','结石','囊肿','积液','骨折','肿块','积气']){
   const matches=s=>s.includes(organ)&&s.includes(what)
   const x=F.filter(matches),y=D.filter(matches)
   if(x.length!==1||y.length!==1)continue
   const a=x[0],b=y[0],key=organ+what
   if(key==='肾结节'&&[a,b].some(t=>t.includes('强化结节')))continue
   if(key==='甲状腺结节'&&[a,b].some(t=>t.includes('甲状旁腺')))continue
   if(new RegExp('(?:未见|无)(?:明显)?'+what).test(a)&&!skip(b)&&!/[，,、]|其余/.test(a))tags.add('否定 · '+key)
   const side=s=>skip(s)||/双|两|分别/.test(s)||s.match(/[左右]/g)?.length!==1?null:s.match(new RegExp('([左右])侧?'+organ+(organ==='肾'?'(?!上腺)':'')))?.[1]
   const u=side(a),v=side(b)
   if(!u||!v)continue
   if(u!==v){if(key!=='甲状腺结节')tags.add('侧别 · '+key)}
   else if(size(a)&&size(b)&&size(a)!==size(b))tags.add('尺寸 · '+key)
  }
 }
 return [...tags]
}
function rcSameSentences(x,y){
 const parts=s=>s.split(/(?<=[。！？；;])|[\r\n]+/).map(t=>t.replace(/\s/g,'')).filter(Boolean).sort()
 return JSON.stringify(parts(x))===JSON.stringify(parts(y))
}
function rc41Change(x,y){
 if(x.replace(/\s/g,'')===y.replace(/\s/g,''))return '未修改'
 if(rcSameSentences(x,y))return '仅调整句序'
 let i=0,j=0,n=Math.min(x.length,y.length)
 while(i<n&&x[i]===y[i])i++
 while(i+j<n&&x[x.length-j-1]===y[y.length-j-1])j++
 while(i&&i+j===n&&/[a-z0-9]/i.test(x[i-1])&&x[x.length-j-1]===y[y.length-j-1]){i--;j++}
 const mark=s=>s.slice(Math.max(0,i-16),i)+'【'+s.slice(i,s.length-j)+'】'+s.slice(s.length-j,s.length-j+16)
 return '\n原　'+mark(x)+'\n现　'+mark(y)
}
function rc41Trail(){
 let drafts=[],key='',seq=0
 const reset=()=>{drafts=[];seq=0;key=''}
 function bind(id){
  if(!id||id!==key){reset();key=id||'';return false}
  return true
 }
 function push(id,p){
  bind(id)
  if(!key||!p?.findings||!p.impression){reset();return}
  const {findings:f,impression:d}=p,old=drafts.at(-1)
  if(old&&old.f.replace(/\s/g,'')===f.replace(/\s/g,'')&&old.d.replace(/\s/g,'')===d.replace(/\s/g,''))return
  drafts.push({f,d,i:++seq,at:new Date().toLocaleTimeString('zh-CN',{hour12:false})})
  if(drafts.length>40)drafts.splice(1,1)
 }
 function delta(i,first){
  const now=drafts[i],prev=drafts[first?0:i-1]
  if(!prev||prev===now||!now)return null
  const blocked=new Set(rc41Patterns(now.f,now.d))
  const reordered=rcSameSentences(prev.f,now.f)&&rcSameSentences(prev.d,now.d)
  return {text:'所见　'+rc41Change(prev.f,now.f)+'\n\n诊断　'+rc41Change(prev.d,now.d),choices:reordered?[]:rc41Patterns(prev.f,prev.d).filter(k=>!blocked.has(k))}
 }
 return {reset,bind,push,delta,get rows(){return drafts}}
}
function rc41Panel(){
 const trail=rc41Trail(),panel=doc.createElement('details')
 const prefix='rc41Confirmed_'+(rcLocal?'lan_':'web_')
 panel.innerHTML='<summary>修改轨迹与记忆</summary><small>原文只在当前检查页保留，最多 40 稿。确认后只保存差异类别，不自动改报告。</small><div><button type="button">记录当前稿</button> <button type="button">清空轨迹</button></div><select style="max-width:100%"></select><label><input type="checkbox">对比首稿</label><div style="white-space:pre-wrap;max-height:24vh;overflow:auto;overflow-wrap:anywhere"></div><div></div><p role="status"></p><b>已确认的提醒</b><div></div>'
 root.querySelector('section').append(panel)
 const [take,clear]=panel.querySelectorAll('button'),title=panel.querySelector('summary'),sel=panel.querySelector('select'),first=panel.querySelector('input'),note=panel.querySelector('p')
 const [,display,actions,book]=panel.querySelectorAll('div')
 function id(){
  const ids=['studyUID','studyUid','examUID','examUid','clinicalDataUid','clinicalDataUID','accessNumber']
  const stable=ids.some(k=>{
   const group=doc.querySelectorAll('#'+k)
   const v=group.length===1?String(group[0].value||group[0].textContent||'').trim():''
   return v.length>=5&&!/^(null|undefined|0+|\*+)$/i.test(v)
  })
  return stable?idleIdentity()+JSON.stringify(ids.map(k=>{const e=doc.getElementById(k);return e?.value||e?.textContent||''})):''
 }
 function action(parent,label,fn){
  const b=doc.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>libGuard(fn);parent.append(b)
 }
 function list(){
  book.replaceChildren()
  const ks=GM_listValues().filter(k=>k.startsWith(prefix)&&GM_getValue(k,false)===true)
  if(!ks.length)book.textContent='暂无'
  for(const key of ks)action(book,'忘记 · '+key.slice(prefix.length),()=>{
   if(confirm('撤销这项提醒？')){GM_deleteValue(key);list();note.textContent='已撤销，下次核对生效。'}
  })
 }
 function render(){
  actions.replaceChildren();display.textContent='';note.textContent=''
  const i=Number(sel.value),item=trail.rows[i]
  if(!item){note.textContent=id()?'先记录一稿，再修改并停笔约 2 秒。':'未取得稳定的检查标识，暂停跟踪。';return}
  const change=trail.delta(i,first.checked)
  if(!change){display.textContent='首稿\n'+item.f+'\n\n'+item.d;return}
  display.textContent=change.text
  note.textContent=change.choices.length?'只确认实际纠错，正常续写无需操作。':'未识别到已消失的四类差异，仅显示轨迹。'
  for(const pattern of change.choices)action(actions,'确认记忆 · '+pattern,()=>{
   if(!trail.bind(id())||trail.rows[i]!==item){reset();return}
   if(!confirm('请确认是同一份报告的实际纠错。以后同类差异会再次提醒。\n'+pattern))return
   if(!trail.bind(id())||trail.rows[i]!==item){reset();return}
   GM_setValue(prefix+pattern,true);note.textContent='已确认，下次核对生效。';list()
  })
 }
 function refresh(){
  title.textContent='修改轨迹与记忆 · '+trail.rows.length+' 稿'
  sel.replaceChildren()
  for(let i=trail.rows.length-1;i>=0;i--){const r=trail.rows[i];sel.add(new Option('第 '+r.i+' 稿  '+r.at,String(i)))}
  display.textContent='';actions.replaceChildren();note.textContent=''
  if(panel.open)render()
 }
 function reset(){trail.reset();refresh()}
 function capture(pair){
  const k=id()
  if(!k||!pair||uncertainPrivacy(pair)){reset();return}
  trail.push(k,pair);refresh()
 }
 function manual(){
  const [a,b]=fields()
  if(!a||!b||!id()){reset();return}
  capture(reportPair(read(a),read(b)))
  if(!trail.rows.length)note.textContent='未能安全记录，请核对完整性和身份信息。'
 }
 function poll(a,b){
  if(!trail.rows.length)return
  if(!a||!b||!trail.bind(id()))reset()
 }
 function recalls(f,d){
  try{return rc41Patterns(f,d).filter(p=>GM_getValue(prefix+p,false)===true).map(p=>'纠错记忆 · '+p+'，请核对原文')}
  catch{return ['纠错记忆暂不可用']}
 }
 take.onclick=()=>libGuard(manual);clear.onclick=reset
 panel.ontoggle=()=>libGuard(()=>{if(panel.open){poll(...fields());refresh();list()}else{display.textContent='';actions.replaceChildren()}})
 sel.onchange=first.onchange=()=>libGuard(()=>{poll(...fields());render()})
 doc.addEventListener('beforeinput',e=>{
  if(!e.isTrusted||doc.hidden||e.isComposing)return
  try{
   const [a,b]=fields()
   if(!a||!b||![a,b].some(t=>t===e.target||t.contains(e.target))||!captureOn())return
   poll(a,b)
   if(!trail.rows.length&&read(a).trim()&&read(b).trim())manual()
  }catch{reset()}
 },true)
 window.addEventListener('pagehide',reset)
 return {capture,poll,recalls,reset}
}
const rc41=rc41Panel()

function recordDraft(f,d){
 cancelIdle()
 libGuard(()=>{
  if(!captureOn())return
  const pair=reportPair(f,d)
  if(!pair||uncertainPrivacy(pair)){archiveStatus('跳过，请手动预览');return}
  try{rc41.capture(pair)}catch{rc41.reset()}
  const stored=putPair(pair,false)
  archiveStatus(stored.duplicate?'重复已跳过':'两栏文本已保存')
 })
}
library.ontoggle=()=>{
 if(!library.open){hidePair();libMsg.textContent='';return}
 pane.open=false;hx.open=false
 libGuard(()=>{archiveRefresh();libMsg.textContent='编辑后停笔约 2 秒保存两栏文本，提交询问时也会保存。不同版本可能分别计入语言周报。'})
}
previewPair.onclick=()=>libGuard(()=>{
 const [a,b]=fields()
 if(!a||!b){libMsg.textContent='未识别两栏。';return}
 const f=read(a),d=read(b)
 const pair=reportPair(f,d)||pairText(f,d,knownValues())
 if(!pair){hidePair();libMsg.textContent='两栏须有有效文本，每栏不超过 12000 字。';return}
 showPair(pair)
})
togglePair.onclick=()=>libGuard(()=>{
 const next=!captureOn()
 if(next&&!confirm('仅在单位允许且个人专用的浏览器启用。编辑停笔或出现提交询问时保存两栏文本，取消提交也保留。过滤可能漏掉个人信息。油猴存储未另加密，后续报告页也会生效。确认开启？'))return
 if(!next)rc41.reset();cancelIdle();GM_setValue(archiveSwitch,next);archiveRefresh()
 libMsg.textContent=next?'已开启。编辑两栏后停笔约 2 秒即可保存。':'已暂停，已有记录保留。'
})
browsePair.onclick=()=>libGuard(()=>{archiveRefresh();const i=libKeys.findIndex(k=>!GM_getValue(k,null)?.reviewed);browseAt(Math.max(i,0))})
prevPair.onclick=()=>libGuard(()=>browseAt(libIndex-1))
nextPair.onclick=()=>libGuard(()=>browseAt(libIndex+1))
approvePair.onclick=()=>libGuard(()=>{
 if(libEdit.hidden||!libSource||libContext!==reportKey()){hidePair();libMsg.textContent='当前报告已切换，请重新预览。';return}
 const pair=pairText(libF.value,libD.value)
 if(!pair){libMsg.textContent='请核对两栏内容。';return}
 if(pair.findings!==libF.value||pair.impression!==libD.value){libF.value=pair.findings;libD.value=pair.impression;libMsg.textContent='已再次过滤，请核对后保存。';return}
 if(!confirm('已确认两栏配对正确、没有身份信息、允许保存在此设备？复核仅用于整理词库。'))return
 const before=libKey
 if(before&&!GM_getValue(before,null)){hidePair();libMsg.textContent='本条已被删除。';return}
 const saved=putPair(pair,true)
 if(before&&before!==saved.key)GM_deleteValue(before)
 hidePair();archiveRefresh();libMsg.textContent=saved.duplicate?'相同内容已复核，未重复保存。':'已保存复核稿。'
})
deletePair.onclick=()=>libGuard(()=>{
 if(!libKey||!confirm('删除当前这条本地配对文本？'))return
 GM_deleteValue(libKey);hidePair();archiveRefresh();libMsg.textContent='已删除本条。'
})
clearPairs.onclick=()=>libGuard(()=>{
 if(!confirm('永久清空当前站点的本地报告库并关闭自动记录？不影响词频或影联网报告。'))return
 rc41.reset();cancelIdle();GM_setValue(archiveSwitch,false);hidePair()
 for(const k of pairedKeys())GM_deleteValue(k)
 GM_deleteValue(choiceKey);memorySnapshot=null;memoryClear();GM_deleteValue(weeklyKey);weeklyText.textContent='';weeklyTitle.textContent='语言周报';archiveRefresh();libMsg.textContent='已清空并暂停自动记录。'
})
exportPair.onclick=()=>libGuard(()=>{
 const rows=[]
 for(const k of pairedKeys()){
  const p=GM_getValue(k,null)
  if(p?.reviewed===true)rows.push({findings:p.findings,impression:p.impression})
 }
 if(!rows.length){libMsg.textContent='暂无已复核记录。';return}
 if(!confirm('将下载 '+rows.length+' 条已复核的配对文本，文件未加密。请仅存入获准的本地目录，勿外传。'))return
 const url=URL.createObjectURL(new Blob([JSON.stringify({schema:'RadCheck-Pairs-1',rows},null,2)],{type:'application/json'}))
 const a=doc.createElement('a');a.href=url;a.download='RadCheck-Pairs-'+rows.length+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)
})
libGuard(()=>archiveStatus(captureOn()?'本地未加密':''))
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
const weekly=doc.createElement('details')
weekly.innerHTML='<summary>语言周报</summary><small>全库含草稿 · 数字和标点变化合并计频 · 推荐至少出现于 3 种文本组合</small><div style="white-space:pre-wrap;max-height:35vh;overflow:auto"></div><button type="button">立即统计</button><button type="button">导出词频</button>'
root.querySelector('section').append(weekly)
const weeklyKey='rcLanguage330_'+(rcLocal?'lan':'web')
const weeklyText=weekly.querySelector('div'),weeklyTitle=weekly.querySelector('summary'),weeklyBtn=weekly.querySelector('button')
let weeklyBusy=false,weeklyNext=0
function monday(now){
 const t=new Date(now);t.setHours(9,0,0,0);t.setDate(t.getDate()-(t.getDay()+6)%7)
 if(t.getTime()>now)t.setDate(t.getDate()-7)
 return t.getTime()
}
const choiceKey='rcPhrase320_'+(rcLocal?'lan':'web')
const memoryBar=doc.createElement('div')
memoryBar.innerHTML='<small>用语记忆 · 点击候选仅复制</small><div></div>'
root.querySelector('section').insertBefore(memoryBar,weekly)
const memoryList=memoryBar.querySelector('div')
let memorySnapshot=null
const dict42=new Set(["脑实质","大脑半球","额叶","顶叶","颞叶","枕叶","岛叶","基底节区","丘脑","视丘","内囊","外囊","放射冠","半卵圆中心","小脑半球","小脑蚓部","脑干","中脑","脑桥","桥脑","延髓","侧脑室","第三脑室","第四脑室","蛛网膜下腔","硬膜下","硬膜外","脑白质","海马","胼胝体","垂体","视神经","听神经","三叉神经","面神经","上颌窦","筛窦","额窦","蝶窦","鼻腔","鼻咽","口咽","声带","腮腺","颌下腺","舌下腺","甲状腺","甲状腺峡部","颈部淋巴结","颌下淋巴结","颈动脉","颈内动脉","颈外动脉","椎动脉","颈静脉","眼眶","眼球","颞下颌关节","气管","主支气管","叶支气管","段支气管","肺上叶","肺中叶","肺下叶","肺段","肺门","纵隔","纵隔淋巴结","心包","心脏","冠状动脉","主动脉","肺动脉","上腔静脉","胸膜","胸腔","肋骨","胸骨","胸椎","乳腺","腋窝淋巴结","食管","肝左叶","肝右叶","尾状叶","肝门","胆囊","胆总管","肝内胆管","门静脉","肝静脉","胰腺","十二指肠","空肠","回肠","结肠","乙状结肠","直肠","阑尾","肠系膜","腹膜后","下腔静脉","肾上腺","肾盂","肾盏","肾窦","肾周","输尿管","膀胱","前列腺","精囊腺","睾丸","子宫","宫颈","宫腔","内膜","肌层","卵巢","输卵管","附件区","阴道","盆壁","腹股沟","疝囊","颅骨","颈椎","腰椎","骶骨","尾骨","椎体","椎弓","椎管","椎间盘","棘突","骨盆","髂骨","骶髂关节","髋关节","股骨头","股骨颈","股骨干","膝关节","髌骨","半月板","交叉韧带","侧副韧带","胫腓骨","踝关节","距骨","跟骨","足舟骨","肩关节","肩锁关节","肱骨","肘关节","桡骨","尺骨","腕关节","掌骨","指骨","锁骨","肩胛骨","肌腱","韧带","关节腔","软组织","肌肉","脂肪间隙","脑室系统","脑膜","神经","脊髓","鼻窦","鼻部","咽部","唾液腺","颈部","淋巴结","血管","大血管","肝血管","眼部","关节","骨骼","脊柱","骨关节","股骨","手部","足部","骨髓","气道","胸部","腹部","腹腔","腹壁","盆腔","消化","肠管","胆道","胆囊周围","呼吸系统","泌尿","循环","女性生殖","内分泌","耳鼻喉","皮肤","多部位","结节","肺结节","磨玻璃结节","实性结节","肿块","团块","占位","囊肿","息肉","结石","钙化灶","积液","胸腔积液","胸水","胸膜腔积液","心包积液","腹腔积液","盆腔积液","假性囊肿","气胸","胸膜腔积气","皮下气肿","气腹","气液平","胸膜增厚","支气管扩张","肺不张","实变","磨玻璃影","斑片影","条索影","网状影","蜂窝影","空洞","空腔","结节样强化","环形强化","不均匀强化","渐进性强化","低密度灶","高密度影","等密度","混杂密度","低回声","高回声","无回声","混合回声","弥散受限","水肿","出血","血肿","软化灶","缺血灶","梗死灶","脱髓鞘","脑萎缩","脑积水","中线移位","脑疝","椎间盘膨出","椎间盘突出","椎间盘脱出","椎管狭窄","骨质增生","骨质破坏","骨折","骨不连","骨膜反应","骨髓水肿","关节积液","关节腔积液","关节内积液","滑膜增厚","关节间隙狭窄","半月板撕裂","韧带损伤","肌腱损伤","淋巴结增大","淋巴结钙化","胆管扩张","肾盂扩张","输尿管扩张","膀胱壁增厚","前列腺增大","子宫增大","内膜增厚","卵巢囊肿","附件区包块","肠壁增厚","肠梗阻","憩室","龛影","肺气肿","肺大疱","支气管充气征","树芽征","晕征","反晕征","分叶","毛刺","胸膜凹陷","血管集束","空泡征","支气管截断","条状强化","动脉期强化","廓清","斑点状钙化","蛋壳样钙化","液液平","假包膜","角化灶","肺炎","病毒性肺炎","肺结核","肺真菌病","肺脓肿","肺腺癌","肺鳞癌","小细胞肺癌","肺转移瘤","肺结节病","尘肺","间质性肺病","肺栓塞","肺水肿","慢性阻塞性肺疾病","肺大疱破裂","胸膜炎","纵隔肿瘤","胸腺瘤","淋巴瘤","淋巴结转移","冠状动脉粥样硬化","心肌梗死","主动脉瘤","主动脉夹层","脑梗死","脑梗塞","脑出血","蛛网膜下腔出血","脑动脉瘤","脑血管狭窄","脑白质病变","颅内占位","脑膜瘤","胶质瘤","脑转移瘤","垂体瘤","听神经瘤","鼻窦炎","鼻息肉","乳突炎","腺样体肥大","甲状腺结节","甲状腺癌","桥本甲状腺炎","腮腺肿瘤","颌下腺炎","颈部淋巴结炎","骨关节炎","类风湿关节炎","强直性脊柱炎","骶髂关节炎","腰椎间盘突出症","腰椎管狭窄症","脊柱退行性变","脊柱侧弯","骨质疏松","骨肿瘤","骨转移瘤","骨髓炎","股骨头坏死","半月板损伤","交叉韧带损伤","肩袖损伤","腱鞘炎","脂肪肝","肝硬化","肝囊肿","肝血管瘤","肝癌","肝转移瘤","胆囊结石","胆囊炎","胆囊息肉","胆管结石","胆道梗阻","胰腺炎","胰腺癌","胰腺囊肿","脾大","脾梗死","食管癌","胃癌","结直肠癌","阑尾炎","憩室炎","腹股沟疝","腹膜转移","肾结石","肾盂结石","肾盏结石","肾内结石","肾囊肿","肾积水","肾盂积水","肾癌","肾盂癌","肾错构瘤","肾萎缩","输尿管结石","膀胱结石","膀胱炎","膀胱癌","前列腺增生","前列腺癌","子宫肌瘤","子宫腺肌病","子宫内膜癌","宫颈癌","卵巢肿瘤","异位妊娠","盆腔炎","乳腺增生","乳腺纤维腺瘤","乳腺癌","乳腺炎","鞘膜积液","附睾炎","肿瘤","炎症","脓肿","感染","职业性","外科","血管瘤","肺癌","纤维化","增生","腺瘤","转移瘤","扩张","狭窄","闭塞","积水","膨出","突出","脱出","不张","退行性变","骨转移","冠脉钙化","内膜片","瘤样扩张","快进快出","胆囊壁增厚","强回声伴声影","肌层回声不均","肌层低回声团","附件区囊实性包块","半月板信号增高","股骨头塌陷","骶髂关节面侵蚀","脑沟增宽","厚壁空洞","肺纤维灶","肺上叶尖后段","肺上叶前段","肺下叶背段","肺下叶基底段","右肺中叶内侧段","右肺中叶外侧段","肾上极","肾下极","肾实质","输尿管上段","输尿管中段","输尿管下段","膀胱三角区","膀胱颈","前列腺移行带","前列腺外周带","精囊","子宫体","子宫颈","子宫内膜","子宫肌壁","乳腺外上象限","乳腺内上象限","乳腺外下象限","乳腺内下象限","乳腺乳晕区","鼻中隔","鼻甲","会厌","梨状窝","声门上区","声门区","甲状腺左叶","甲状腺右叶","甲状腺锥状叶","腮腺浅叶","腮腺深叶","下颌骨","颧骨","中耳","乳突","鞍区","松果体","脉络丛","大脑脚","小脑扁桃体","脊髓圆锥","马尾","硬脊膜囊","腰大肌","竖脊肌","髋臼","半月板前角","半月板后角","前交叉韧带","后交叉韧带","跟腱","腕骨","胸锁关节","膈肌","心脏瓣膜","支气管壁增厚","肺纹理紊乱","肺门增大","小叶间隔增厚","牵拉性支气管扩张","支气管血管束增粗","瘢痕","门静脉增宽","食管胃底静脉曲张","脾静脉增宽","肝表面不光整","肝内胆管扩张","胆囊壁毛糙","胆囊增大","胆总管增宽","胰管扩张","胰腺钙化","胰腺萎缩","双轨征","肠壁积气","腹膜后淋巴结增大","肠系膜淋巴结增大","肾周渗出","肾皮质变薄","膀胱小梁化","前列腺钙化","宫腔积液","宫颈增大","宫颈纳囊","卵巢增大","乳腺肿块","乳腺钙化","腋窝淋巴结增大","甲状腺弥漫性肿大","甲状腺钙化","上颌窦黏膜增厚","鼻甲肥大","腺样体增大","乳突气房积液","中耳积液","扁桃体增大","硬膜下高密度影","硬膜外高密度影","蛛网膜下腔高密度影","脑室扩大","脑沟变浅","颅内钙化灶","脊髓受压","椎体变扁","椎体楔形变","椎体滑脱","黄韧带肥厚","关节面硬化","关节间隙增宽","骨赘形成","骨皮质中断","骨皮质皱褶","金属伪影","浸润","胸膜增厚粘连","支气管炎","慢性胰腺炎","肝内胆管结石","胆囊腺肌症","胆囊癌","胆管癌","脾囊肿","脾破裂","肾盂肾炎","肾结核","肾挫伤","输尿管狭窄","膀胱憩室","肾上腺腺瘤","肾上腺增生","精索静脉曲张","子宫内膜息肉","子宫内膜增生","卵巢畸胎瘤","宫颈囊肿","亚急性甲状腺炎","鼻咽癌","腮腺炎","扁桃体炎","中耳炎","食管裂孔疝","胃溃疡","结肠炎","肠套叠","肠穿孔","腹膜炎","腹腔脓肿","硬膜下血肿","硬膜外血肿","脑挫裂伤","脑水肿","骨髓瘤","淋巴结结核","胸腺增生","纵隔气肿","心包炎","心包囊肿","支气管囊肿","肺错构瘤","肺炎性假瘤","结核性胸膜炎","胫骨平台骨折","颈椎病","腰椎滑脱","膝关节退行性变","骨软骨瘤","硬膜下积液","脑膜炎","边界清晰","边界不清","边界模糊","边界光整","边缘光滑","边缘毛糙","界限清楚","界限不清","类圆形","椭圆形","圆形","分叶状","不规则形","形态饱满","形态变扁","磨玻璃密度","实性密度","混杂密度影","水样密度","脂肪密度","钙化密度","低密度","高密度","均匀强化","边缘强化","分隔强化","渐进性延迟强化","强化程度减低","强回声","等回声","点状强回声","等信号","信号均匀","信号不均匀","信号混杂","散在","弥漫","弥漫性","局限性","单发结节","多发结节","多发斑片影","大小约","直径约","长径约","范围约","大小不等","体积增大","内见分隔","可见分隔","内见液化坏死","中心坏死","内见气体","包膜完整","包膜不完整","点状钙化","粗大钙化","弧形钙化","斑片状钙化","稳定","表浅","深部","沿支气管分布","胸膜下分布","阴性","阳性","未见异常","未见明显异常","未见明确异常","未见异常密度影","未见明显异常密度影","未见明显病变","影像表现未见明显异常","大致正常","基本正常","未见明显异常改变","余无特殊","余未见明显异常","余无异常","其余未见异常","余无著变","形态正常","大小正常","位置正常","显示清晰","走行自然","未见明显扩大","形态显示可","第一","第二","第三","第四","第五","其一","其二","前者","后者","较大者","较小者","最大者","最小者","探及","显示","所示","表现为","支持","考虑","随诊","对比","正常","肠管扩张","胃壁增厚","肠系膜脂肪密度增高","肾周筋膜增厚","肾实质变薄","精囊腺增大","主动脉钙化","下腔静脉增宽","肝静脉增宽","肝大","门静脉积气","腹主动脉瘤样扩张","肝内胆管积气","肺内结节","双肺多发结节","粟粒样结节","纵隔淋巴结增大","肺门淋巴结增大","上颌窦积液","鼻中隔偏曲","颌下淋巴结增大","腮腺肿大","乳头内陷","皮肤增厚","脑软化","骶髂关节面硬化","关节面下囊变","椎体终板炎","椎间隙变窄","椎体血管瘤","肋骨骨皮质中断","锁骨骨皮质中断","腕骨骨质不连续","距骨骨髓水肿","跟腱增粗","肩袖肌腱信号增高","关节囊积液","消化道穿孔","肠缺血","心力衰竭","动脉粥样硬化","淋巴结炎","脑脓肿","精囊炎","脂膜炎","间皮瘤","慢性前列腺炎","慢性宫颈炎","慢性肾盂肾炎","椎间盘退变","肩周炎","跟腱炎","肋骨骨折","锁骨骨折","腕骨骨折","距骨骨软骨损伤","膀胱出口梗阻","胆肠吻合术后","左侧","右侧","双侧","双肺","两肺","左肺","右肺","双肾","左肾","右肾","上叶","中叶","下叶","上段","中段","下段","肺内","肝内","肝实质","肾内","可见","见","散见","多发","单发","少许","少量","多枚","数枚","多个","一枚","一类","呈","示","点状","点片状","片状","斑片状","条索状","条状","线状","结节状","磨玻璃","实性","微小","小结节","液性","囊性","软组织密度","密度影","结节影","小结节影","低信号","高信号","异常信号","异常","密度","均匀","不均匀","尚均匀","未见","未见明显","未见明确","未见确切","未发现","未见确切异常","有无","明显","明确","轻度","稍","稍高","稍低","增强扫描","增强后","增强扫描后","强化","强化不均匀","呈不均匀强化","未见明显强化","未见明确强化","边界","边缘","轮廓","边界尚清","边界清楚","边界欠清","边缘清晰","边缘光整","光滑","清晰","尚清","模糊","欠清","形态","大小","形态大小","形态规则","如常","尚可","尚光整","未见增大","未见增大淋巴结","未见明显肿大淋巴结","较大","较前","较前相仿","较前无明显变化","较前未见明显变化","较前增大","较前缩小","较前吸收","较前减少","较前增多","短径约","最大径约","约为","测得","考虑为","首先考虑","多考虑","倾向","倾向于","可能","可能性大","可能性较大","不除外","不能除外","不排除","建议","建议复查","建议随访","建议定期复查","建议随诊","建议结合临床","请结合临床","结合临床","进一步检查","随访复查","定期随访","必要时","术后","术后改变","退行性改变","中线结构居中","腰椎生理曲度变直","腰椎生理曲度","腰椎退变","硬膜囊受压","脊髓信号","改变","伴","并","影","灶","无明显骨质破坏","未见明显骨质破坏","未见骨质破坏","未见明显肿大淋巴结影","未见明确异常信号","未见明显异常信号","未见积液"])
function token42(t){
 if(typeof t!=='string'||!/^[\u3400-\u9fff]{2,14}$/.test(t))return false
 if(dict42.has(t))return true
 let at=new Set([0])
 for(let i=0;i<4;i++){
  let next=new Set()
  for(const j of at)for(let k=j+1;k<=t.length;k++)if(dict42.has(t.slice(j,k)))next.add(k)
  if(next.has(t.length))return true
  at=next
 }
 return false
}
function check42(p){
 const ok=b=>{if(!b)throw Error('包格式或词表不兼容')}
 const int=(n,lo,hi)=>ok(Number.isSafeInteger(n)&&n>=lo&&n<=hi)
 ok(p&&p.schema==='RadCheck-Knowledge-4.2'&&Object.keys(p).sort().join()==='findings,forms,impression,links,schema')
 int(p.forms,5,2000000)
 for(const items of [p.findings,p.impression]){
  ok(Array.isArray(items)&&items.length<=1200)
  const seen=new Set()
  for(const pair of items){
   ok(Array.isArray(pair)&&pair.length===2&&token42(pair[0])&&!seen.has(pair[0]));seen.add(pair[0])
   int(pair[1],5,p.forms)
  }
 }
 ok(p.findings.length+p.impression.length>0&&Array.isArray(p.links)&&p.links.length<=300)
 const used=new Set()
 for(const a of p.links){
  ok(Array.isArray(a)&&a.length===3)
  const [i,j,n]=a
  int(i,0,p.findings.length-1);int(j,0,p.impression.length-1);int(n,5,Math.min(p.findings[i][1],p.impression[j][1]))
  ok(!used.has(i+','+j));used.add(i+','+j)
 }
 return p
}

const rc46key='rcPreferences46_'+(rcLocal?'lan':'web')
const rc46box=doc.createElement('details')
rc46box.innerHTML='<summary>个人记忆 · 4.6</summary><small>只读提示 · 不计入质控项。导入个人记忆中心导出的提醒包。</small><p role="status"></p><input type="file" hidden accept=".json"><button type="button">导入提醒包</button><button type="button">停用并移除</button>'
root.querySelector('section').insertBefore(rc46box,weekly)
const rc46file=rc46box.querySelector('input'),[rc46add,rc46remove]=rc46box.querySelectorAll('button'),rc46msg=rc46box.querySelector('p')
function rc46active(){
 try{return rc46.parse(GM_getValue(rc46key,null))}catch{return {schema:rc46.schema,enabled:[]}}
}
function rc46paint(){
 const on=rc46active().enabled
 rc46msg.textContent=on.length?'已启用 '+on.length+' 项 · '+on.map(k=>rc46.topics[k]).join('、'):'未启用'
}
rc46box.ontoggle=rc46paint
rc46paint()
rc46add.onclick=()=>{rc46file.value='';rc46file.click()}
rc46file.onchange=async()=>{
 const file=rc46file.files[0];if(!file)return
 try{
  if(file.size>4096)throw Error()
  const pack=rc46.parse(JSON.parse((await file.text()).replace(/^\uFEFF/,'')))
  if(!confirm('替换本站的 4.6 提醒设置？\n'+(pack.enabled.map(k=>rc46.topics[k]).join('\n')||'全部停用')))return
  GM_setValue(rc46key,pack);clear();rc46paint()
 }catch{rc46msg.textContent='未导入，请检查 4.6 提醒包与本机存储。'}
 finally{rc46file.value=''}
}
rc46remove.onclick=()=>{GM_deleteValue(rc46key);clear();rc46paint()}

// A flag describes the category only. No report text or occurrence history is stored.
const feedbackKey47='rcFeedback47_'+(rcLocal?'lan':'web')
const feedbackBox47=doc.createElement('details')
feedbackBox47.innerHTML='<summary>误报反馈 · 4.7</summary><small>勾选曾有误报的类别，取消勾选即可撤销。只保存在本机。提醒继续显示，不改变核对结果。</small><div></div><small role="status"></small>'
root.querySelector('section').insertBefore(feedbackBox47,weekly)
function read47(){
 const x=GM_getValue(feedbackKey47,[])
 if(!Array.isArray(x)||!x.every(k=>topics47.includes(k)))throw Error('Invalid feedback')
 return new Set(x)
}
function paint47(){
 const note=feedbackBox47.lastElementChild
 let flags
 try{flags=read47();note.textContent='已标记 '+flags.size+' 类'}catch{note.textContent='反馈读取失败，原提示仍保留。';return}
 for(const e of feedbackBox47.querySelectorAll('input'))e.checked=flags.has(e.value)
 for(const button of out.querySelectorAll('[data-feedback47]')){
  const on=flags.has(button.dataset.feedback47)
  button.textContent=on?'此类曾报误报 · 撤销':'标记此类误报'
  button.setAttribute('aria-pressed',String(on))
 }
}
function change47(topic,on){
 if(!topics47.includes(topic))return
 try{
  const flags=read47()
  if(on??!flags.has(topic))flags.add(topic);else flags.delete(topic)
  GM_setValue(feedbackKey47,topics47.filter(k=>flags.has(k)))
  paint47()
 }catch{
  paint47();feedbackBox47.open=true
  feedbackBox47.lastElementChild.textContent='反馈未能保存，原提示仍保留。'
 }
}
for(const key of topics47){
 const label=doc.createElement('label'),input=doc.createElement('input')
 label.style.cssText='display:inline-block;min-width:48%;font-size:13px'
 input.type='checkbox';input.value=key;input.onchange=()=>change47(key,input.checked)
 label.append(input,key);feedbackBox47.querySelector('div').append(label)
}
feedbackBox47.ontoggle=paint47
function mark47(box,msg){
 const topic=category47(msg)
 if(!topic)return
 const button=doc.createElement('button')
 button.type='button';button.dataset.feedback47=topic
 button.title=topic+' · 此操作只记录该类曾有误报，提醒照常显示'
 button.style.cssText='font-size:12px;padding:3px 7px;margin-left:6px;color:#d9f8f4;background:#25465a'
 button.textContent='标记此类误报'
 button.onclick=()=>change47(topic)
 box.append(button)
}
paint47()

const rc42key='rcPersonal42_'+(rcLocal?'lan':'web')
let rc42pack=null
const rc42box=doc.createElement('details')
rc42box.innerHTML='<summary>个人知识库 · 4.2</summary><small>仅导入学习中心生成的知识包，不选原始报告。仅作语言参考，点击用语候选只复制，不改报告。</small><p role="status"></p><button type="button">导入知识包</button><button type="button">移除</button><input hidden type="file" accept=".json"><div><select><option value="findings">所见用语</option><option value="impression">诊断用语</option><option value="links">同份共现</option></select> <input type="search" maxlength="30" style="width:110px" placeholder="筛选用语"></div><div style="white-space:pre-wrap;overflow:auto;max-height:23vh"></div><small>共现不代表同一病灶或诊断依据，筛选后最多列 40 项。</small>'
root.querySelector('section').insertBefore(rc42box,weekly)
const [rc42add,rc42remove]=rc42box.querySelectorAll('button')
const [rc42file,rc42filter]=rc42box.querySelectorAll('input')
const rc42msg=rc42box.querySelector('p'),rc42items=rc42box.querySelectorAll('div')[1],rc42which=rc42box.querySelector('select')
function rc42pool(field,local){
 if(!rc42pack)return local
 const map=new Map(local.map(p=>[p.word,p.count]))
 for(const [word,count] of rc42pack[field]){
  if(word.length<3||/未|无|不|否|疑|考虑|可能|除外|病史|既往|术后/.test(word))continue
  map.set(word,Math.max(count,map.get(word)||0))
 }
 return [...map].map(([word,count])=>({word,count}))
}
function rc42paint(){
 const p=rc42pack
 rc42msg.textContent=p?p.forms+' 组 · 所见 '+p.findings.length+' 项 · 诊断 '+p.impression.length+' 项 · 共现 '+p.links.length+' 项':'尚未导入。原有用语记忆仍可用。'
 rc42items.textContent=''
 if(!p)return
 const query=rc42filter.value.trim(),key=rc42which.value
 const arr=key==='links'?p.links.map(([i,j,n])=>[p.findings[i][0]+' · '+p.impression[j][0],n]):p[key]
 rc42items.textContent=arr.filter(([w])=>w.includes(query)).slice(0,40).map(([w,n])=>w+'　'+n+' 组').join('\n')||'暂无匹配用语'
}
try{const p=GM_getValue(rc42key,null);if(p)rc42pack=check42(p);rc42paint()}catch{rc42msg.textContent='知识包无法读取，请重新导入。'}
rc42which.onchange=rc42filter.oninput=rc42paint
rc42add.onclick=()=>{rc42file.value='';rc42file.click()}
rc42file.onchange=async()=>{
 const file=rc42file.files[0];if(!file)return
 rc42add.disabled=rc42remove.disabled=true
 try{
  if(file.size>1000000)throw Error()
  const p=check42(JSON.parse((await file.text()).replace(/^\uFEFF/,'')))
  if(!confirm('用 '+p.forms+' 组文本的知识包替换当前站点的旧包？原有报告库及纠错记忆保持不变。'))return
  GM_setValue(rc42key,p);rc42pack=p;rc42filter.value='';memoryClear();rc42paint()
 }catch{rc42msg.textContent='导入失败。请选择 4.2 知识包，原有用语仍保留。'}
 finally{rc42add.disabled=rc42remove.disabled=false;rc42file.value=''}
}
rc42remove.onclick=()=>libGuard(()=>{
 if(!confirm('移除当前站点导入的个人知识包？本地报告和纠错记忆保持不变。'))return
 GM_deleteValue(rc42key);rc42pack=null;rc42filter.value='';memoryClear();rc42paint()
})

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
 if(!e.isTrusted||e.isComposing||doc.hidden||(!memorySnapshot&&!rc42pack))return
 const [a,b]=fields()
 const el=[a,b].find(x=>x&&(x===e.target||x.contains(e.target)))
 if(!el)return
 const field=el===a?'findings':'impression'
 const pool=rc42pool(field,memorySnapshot?.[field]?.suggest||[])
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

function drawWeekly(snapshot){
 memorySnapshot=snapshot.c
 const c=snapshot.c
 weeklyTitle.textContent='语言周报 · '+c.records+' 份 · '+c.forms+' 种组合 · '+(c.findings.candidates.length+c.impression.candidates.length)+' 项搭配'
 const fmt=list=>list.slice(0,10).map(([word,n])=>word+' ×'+n).join('、')||'暂无'
 const group=(name,s)=>[name+' · '+s.samples+' 种组合 · 平均 '+s.avg+' 字','表达  '+fmt(s.style),'术语  '+fmt(s.words),'候选  '+fmt(s.candidates)].join('\n')
 weeklyText.textContent=[new Date(snapshot.time).toLocaleString()+' '+(rcLocal?'内网':'公网'),group('影像所见',c.findings),group('诊断意见',c.impression),'只统计已保存文本。每类显示前 10 项，候选库仅供写作参考。'].join('\n\n')
}
async function refreshWeekly(manual){
 if(weeklyBusy)return
 weeklyBusy=true;weeklyBtn.disabled=true
 try{
  const now=Date.now(),last=GM_getValue(weeklyKey,null)
  if(!manual&&last?.time>=monday(now)&&last.time<=now){drawWeekly(last);return}
  const keys=pairedKeys(),a=languageProfile()
  for(let i=0;i<keys.length;i++){
   if(i%4===0){
    weeklyTitle.textContent='语言周报 · '+i+' / '+keys.length
    await new Promise(resolve=>setTimeout(resolve,35))
   }
   a.take(GM_getValue(keys[i],null))
  }
  if(JSON.stringify(keys)!==JSON.stringify(pairedKeys()))throw Error()
  const snapshot={time:Date.now(),c:a.finish()}
  GM_setValue(weeklyKey,snapshot);drawWeekly(snapshot)
 }catch{
  weeklyTitle.textContent='语言周报 · 未完成'
  weeklyText.textContent='记录可能变化或存储不可用，请稍后重试。'
  weeklyNext=Date.now()+300000
 }finally{weeklyBusy=false;weeklyBtn.disabled=false}
}
weekly.querySelectorAll('button')[1].onclick=()=>{
 const value=GM_getValue(weeklyKey,null)
 if(!value?.c||weeklyBusy){weeklyText.textContent='请先完成统计';return}
 const a=doc.createElement('a')
 a.download='RadCheck-Language-'+(rcLocal?'lan':'web')+'.json'
 a.href=URL.createObjectURL(new Blob([JSON.stringify(value.c)],{type:'application/json'}))
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
weeklyBtn.onclick=()=>refreshWeekly(true)
weekly.ontoggle=()=>{if(weekly.open){library.open=false;pane.open=false;hx.open=false;refreshWeekly(true)}}
function weeklyTick(){
 if(doc.hidden||Date.now()<weeklyNext||!host.isConnected)return
 weeklyNext=Date.now()+60000
 refreshWeekly(false)
}



doc.addEventListener('input',e=>{if(e.target!==host)clear()},true)
window.addEventListener('pagehide',clear)
doc.addEventListener('keydown',e=>{
 if(!e.altKey||e.repeat||e.ctrlKey||e.shiftKey||e.key.toLowerCase()!=='a'||dialog())return
 const el=doc.activeElement
 if(!el||!fields().includes(el))return
 run(false)
 const buttons=out.querySelectorAll('button')
 for(const button of buttons){
 if(!button.disabled&&button.textContent.startsWith(el===last?.a?'所见':'诊断')){button.click();break}
 }
},true)
// Use only visible controls on the signed-in page. Never persist identities.
root.querySelector('small').textContent='影联网 4.8.2'+(rcLocal?' · 内网':'')
const hx=doc.createElement('details')
hx.innerHTML='<summary>历史检查 · 影联网</summary><div>影像会诊业务 → 已经审核<br>按审核时间查询近三年。请核对编号或出生日期。</div><input placeholder="完整姓名" style="width:110px"> <button>筛选本页</button> <button>查询近三年</button><div role="status"></div><div></div>'
hx.style.cssText='width:min(390px,82vw);max-height:55vh;overflow:auto'
root.querySelector('section').append(hx)
const nameBox=hx.querySelector('input'),[filterBtn,fillBtn]=hx.querySelectorAll('button'),statusBox=hx.children[5],cards=hx.lastElementChild
const cleanName=s=>s.replace(/\s/g,'')
function nameInputs(){
 return [...doc.querySelectorAll('input:not([disabled]):not([readonly])')].filter(e=>
  ['search','text'].includes(e.type)&&visible(e)&&
  [e.placeholder,e.getAttribute('aria-label'),...[...e.labels||[]].map(l=>l.innerText)].some(s=>/^(请输入)?(患者|病人)?姓名[：:]?$/.test(cleanName(s||''))))
}

function dayKey(d){
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
function range(today=new Date()){
 const start=new Date(today.getFullYear()-3,today.getMonth(),1)
 start.setDate(Math.min(today.getDate(),new Date(start.getFullYear(),start.getMonth()+1,0).getDate()))
 return [dayKey(start),dayKey(today)]
}
function examDay(text){
 const m=text.trim().match(/^(\d{4})[-/.年](\d{1,2})[-/.月](\d{1,2})日?(?=$|\s|T)/)
 if(!m)return ''
 const d=new Date(+m[1],+m[2]-1,+m[3])
 return d.getMonth()===+m[2]-1&&d.getDate()===+m[3]?dayKey(d):''
}

function auditRange(e){
 return /^\d{4}-\d{1,2}-\d{1,2}\s*至\s*\d{4}-\d{1,2}-\d{1,2}$/.test(e.value.trim())
}

function activeBusiness(){
 const tabs=[...doc.querySelectorAll('.active,.is-active,[aria-selected=true]')].filter(visible).map(el=>cleanName(el.innerText||''))
 return tabs.find(t=>/^(尚未报告|尚未审核|已经审核)$/.test(t))||''
}
function auditContext(e){
 const active=activeBusiness()
 if(active&&active!=='已经审核')return false
 for(let p=e?.parentElement;p;p=p.parentElement){
  const text=cleanName(p.innerText||'')
  if(text.includes('审核时间')&&!text.includes('报告时间')&&!text.includes('申请时间'))return true
  if(p===doc.body)break
 }
 return active==='已经审核'&&auditRange(e)
}
function examine(){
 const inputs=[...doc.querySelectorAll('input')].filter(e=>visible(e)&&!e.disabled&&['text','search'].includes(e.type))
 const names=inputs.filter(e=>/^(请输入)?(患者|病人)姓名$/.test(cleanName(e.placeholder||''))&&!e.readOnly)
 const dates=inputs.filter(e=>auditRange(e))
 const result={names:names.length,dates:dates.length,buttons:0}
 if(names.length!==1||dates.length!==1)return result
 const n=names[0],d=dates[0]
 for(let p=n.parentElement;p;p=p.parentElement){
  if(!p.contains(d))continue
  const buttons=[...p.querySelectorAll('a,button,input[type=button],input[type=submit],[role=button],.btn')].filter(b=>visible(b)&&!b.disabled&&cleanName(b.innerText||b.value||'')==='查询')
  result.buttons=buttons.length
  if(buttons.length){
   const text=cleanName(doc.body.innerText)
   if(buttons.length===1&&auditContext(d)&&text.includes('已经审核')&&(text.includes('患者编号')||text.includes('上传单位')))result.c=[n,d,buttons[0]]
   break
  }
 }
 return result
}
function detect(){return examine().c}
function businessTab(){
 const text=cleanName(doc.body.innerText||'')
 if(!['尚未报告','尚未审核','已经审核'].every(k=>text.includes(k)))return
 const tabs=[...doc.querySelectorAll('a,button,li,[role=tab]')].filter(e=>visible(e)&&cleanName(e.innerText||'')==='已经审核'&&!e.disabled)
 const targets=tabs.filter(e=>!tabs.some(t=>t!==e&&e.contains(t)))
 if(targets.length===1)return targets[0]
}
function missingInfo(){
 const {names,dates,buttons}=examine()
 return '未能确认已审核查询栏。识别到姓名框 '+names+' 个、时间范围框 '+dates+' 个、查询按钮 '+buttons+' 个。可在列表页按 Alt+Shift+H 指定。'
}
function approved(){return !!controls()}
function candidate(display,q){
 const v=cleanName(display)
 if(!v||!q||/[*＊]/.test(q))return false
 if(!/[*＊]/.test(v))return v===q
 const parts=v.split(/[*＊]+/)
 return !!parts[0]&&q.startsWith(parts[0])&&q.endsWith(parts.at(-1))&&q.length>parts.join('').length
}
function tableInfo(t){
 const row=t.tHead?.rows[t.tHead.rows.length-1]||t.rows[0]
 if(!row||!visible(t))return
 const h=[...row.cells].map(c=>cleanName(c.innerText))
 const name=h.findIndex(s=>/^(患者|病人)?姓名$/.test(s))
 const cols=h.map((s,i)=>/^(检查日期|检查时间|上传时间|检查项目|检查部位|检查模式|模式|上传单位|检查类型|模态|医院|医院名称|送检医院|性别|年龄|出生日期|患者编号|病人编号|患者ID|检查号)$/i.test(s)?i:-1).filter(i=>i>=0)
 if(name>=0&&cols.some(i=>/检查|上传|模态/.test(h[i])))return {row,h,name,cols}
}
function scan(){
 const result=[],q=cleanName(nameBox.value)
 if(!q||!approved()||cleanName(controls()[0].value)!==q)return result
 const [from,to]=range()
 const tables=[...doc.querySelectorAll('table')].filter(tableInfo)
 if(tables.length!==1)return result
 for(const t of tables){
  const info=tableInfo(t)
  if(!info)continue
  const {row,h,name,cols}=info
  const date=h.findIndex(v=>/^(检查日期|检查时间)$/.test(v))
  if(date<0)continue
  for(const r of t.rows){
   if(r===row||r.cells.length!==h.length||!visible(r)||!candidate(r.cells[name].innerText,q))continue
   const day=examDay(r.cells[date].innerText)
   if(!day||day<from||day>to)continue
   const masked=/[*＊]/.test(r.cells[name].innerText)
   const caption=[masked?'打码候选（待核对） '+r.cells[name].innerText:q,...cols.map(i=>h[i]+' '+r.cells[i].innerText.trim())].join(' · ')
   const actions=[...r.querySelectorAll('button,a,[role=button]')].filter(b=>visible(b)&&!b.matches(':disabled,.disabled,[aria-disabled=true]')&&
    /^(阅片|查看影像|调阅影像|影像调阅|查看图像|影像浏览|看图|查看图像序列)$/.test((b.innerText||b.title||b.getAttribute('aria-label')||'').trim()))
   result.push({r,caption,action:!masked&&actions.length===1?actions[0]:null})
  }
 }
 return result
}
let contextURL='',contextEditor=null,contextName='',shown=[]
function pageName(){
 if(contextEditor){
  const names=new Set([...doc.querySelectorAll('#patientName')].map(e=>(e.value||e.textContent||'').trim()).filter(Boolean))
  if(names.size)return names.size===1?[...names][0]:''
 }
 const values=new Set()
 for(const e of doc.querySelectorAll('label,dt,th,span,.patient-name,#patientName')){
  if(!visible(e)||e.closest('tr,form[role=search]')||e.children.length)continue
  const text=e.innerText.trim()
  const m=text.match(/^(?:患者|病人)姓名\s*[：:]\s*(.*)$/)
  let s=m?.[1]||''
  if(!s&&/^(患者|病人)姓名[：:]?$/.test(text))s=e.nextElementSibling?.innerText?.trim()
  if(s&&/^[\u3400-\u9fff·]{2,18}$/.test(s))values.add(s)
 }
 if(values.size===1)return [...values][0]
 if(!contextEditor&&controls())return controls()[0].value.trim()
 const inputs=nameInputs()
 return !contextEditor&&inputs.length===1?inputs[0].value.trim():''
}
function resetHx(){closeReport();cancelAudit();displayedKey='';stopPick();request=null;shown=[];contextName="";cards.replaceChildren();statusBox.textContent='';nameBox.value='';hx.open=false}
function renderHx(){
 cards.replaceChildren()
 const rows=shown=scan()
 statusBox.textContent=contextEditor?(location.origin===directOrigin?"自动查询当前团队近三年已审核记录。可手动重新查询。":"请保持同站已审核列表打开。"):!approved()?"请先指定已审核查询控件。":!nameBox.value.trim()?'请填写完整姓名':rows.length?'近三年 · 本页候选 '+rows.length+' 条，打码姓名不能确认身份。核对编号后选中原行并点「浏览图像」。':'本页未识别到符合条件的检查。请核对检查日期列、查询范围和分页。'
 for(const {r,caption,action} of rows){
  const card=doc.createElement('div'),btn=doc.createElement('button')
  card.style.cssText='padding:8px 0;border-top:1px solid #406172;overflow-wrap:anywhere'
  card.textContent=caption+' '
  btn.textContent=action?'原站阅片':'定位原行'
  btn.onclick=()=>{
   const current=()=>contextURL===location.href&&contextName===pageName()&&scan().some(v=>v.r===r&&v.caption===caption&&v.action===action)
   if(!current())return renderHx()
   if(!action){
    r.scrollIntoView({block:'center'})
    r.animate?.([{outline:'3px solid #ff9900'},{outline:'3px solid transparent'}],{duration:2400})
    statusBox.textContent='已定位，未选中。请核对编号、性别、年龄及检查时间，再选中原行，点击右上角「浏览图像」。';return
   }
   if(confirm(caption+'\n已核对患者身份及检查日期，打开原站影像？')&&current())action.click()
  }
  card.append(btn);cards.append(card)
 }
}
filterBtn.onclick=renderHx
nameBox.oninput=()=>{cancelAudit();request=null;displayedKey='';shown=[];cards.replaceChildren();statusBox.textContent=''}
nameBox.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();renderHx()}}
let forcePanel=false
doc.addEventListener('keydown',e=>{
 if(e.altKey&&e.shiftKey&&e.code==='KeyH'&&!fields().some(Boolean)){
  e.preventDefault();forcePanel=true;tick();hx.open=true
 }
})
let binding=null,picking=null,request=null
const bindBtn=doc.createElement('button')
bindBtn.textContent='指定已审核查询控件'
hx.append(bindBtn)
function bound(){
 return binding&&binding.url===location.href&&auditContext(binding.c[1])&&binding.c.every(e=>e.isConnected&&visible(e)&&!e.disabled)
}
function controls(){return bound()?binding.c:detect()}
function listState(){
 if(controls())return 'ready'
 const text=cleanName(doc.body.innerText||'')
 if(activeBusiness()==='已经审核'||(!activeBusiness()&&text.includes('审核时间')))return 'missing'
 if(businessTab())return 'tab'
 return 'other'
}
const steps=['患者姓名输入框','审核时间范围框（起止日期在同一框）','查询按钮']
function stopPick(){
 picking=null;doc.removeEventListener('click',pick,true);bindBtn.textContent='指定已审核查询控件'
}
function pick(e){
 if(e.target===host||!picking)return
 e.preventDefault();e.stopImmediatePropagation()
 const node=e.target.closest(picking.length===2?'button,a,input[type=submit],input[type=button],[role=button]':'input')
 if(!node||picking.includes(node)||node.disabled||!visible(node))return
 if(picking.length===2){
  if(!/^(查询|搜索)$/.test(cleanName(node.innerText||node.value||node.title||node.getAttribute('aria-label')||''))&&!node.querySelector('.glyphicon-search,.fa-search,.el-icon-search')){
   statusBox.textContent='没有识别到查询按钮，请点带查询文字或放大镜的按钮。';return
  }
  binding={url:location.href,c:[...picking,node]}
  stopPick();statusBox.textContent='已连接。保持此页打开，到报告页点击「查询近三年」。';return
 }
 if(!['text','date','search'].includes(node.type))return
 if(picking.length===1&&(!auditRange(node)||!auditContext(node))){statusBox.textContent='请选择审核时间栏中包含「至」的日期框。';return}
 picking.push(node);statusBox.textContent='请点击原网页的'+steps[picking.length]
}
bindBtn.onclick=()=>{
 if(picking){stopPick();statusBox.textContent='已取消';return}
 if(contextEditor||!confirm('请确认此页是影像会诊业务的「已经审核」列表，日期条件为审核时间。'))return
 binding=null;picking=[];bindBtn.textContent='取消指定';statusBox.textContent='请点击原网页的'+steps[0]
 doc.addEventListener('click',pick,true)
}
function reportKey(){
 return [location.href,pageName(),currentGroup(),...['studyUID','examUID','accessNumber','clinicalDataUID','groupId'].map(id=>doc.getElementById(id)?.value||'')].join('|')
}
let displayedKey='',activeSearch=0
function historyGrid(){
 const grids=[]
 for(const t of doc.querySelectorAll('table')){
  if(!visible(t)||!t.tBodies?.length)continue
  const wrapper=t.closest('.bootstrap-table,.el-table,.datagrid-view,.dataTables_wrapper')
  const info=tableInfo(t)||wrapper&&[...wrapper.querySelectorAll('table')].map(tableInfo).find(Boolean)
  if(!info||!info.h.includes('检查时间')||!info.h.includes('患者编号'))continue
  const rows=[...t.tBodies].flatMap(b=>[...b.rows]).filter(r=>r!==info.row&&visible(r))
  if(rows.length)grids.push({rows,h:info.h})
 }
 return grids.length===1?grids[0]:null
}
function rowText(r){return [...r.cells].map(c=>c.innerText.trim()).join('|')}
function collect(grid,q,old){
 if(!grid)return
 const {rows,h}=grid
 if(rows.some(r=>old.get(r)===rowText(r)))return
 if(rows.length===1&&rows[0].cells.length===1&&/暂无数据|没有找到|无匹配|没有数据|无记录/.test(rowText(rows[0])))return []
 const [from,to]=range(),data=[]
 for(const r of rows){
  if(r.cells.length!==h.length)return
  const get=k=>r.cells[h.indexOf(k)]?.innerText.trim().slice(0,120)||''
  const name=get('患者姓名'),time=get('检查时间'),day=examDay(time)
  if(!candidate(name,cleanName(q))||!day)return
  if(day<from||day>to)continue
  data.push({time,mode:get('模式'),part:get('检查部位'),unit:get('上传单位'),number:get('患者编号'),sex:get('性别'),age:get('年龄'),masked:/[*＊]/.test(name)})
 }
 return data.sort((a,b)=>b.time.localeCompare(a.time))
}
function watchList(c,q,valid,reply){
 const token=++activeSearch
 const old=new Map([...doc.querySelectorAll('tbody tr')].map(r=>[r,rowText(r)]))
 let timer,finished=false
 const finish=(msg,rows)=>{
  if(finished)return
  finished=true;observer.disconnect();clearTimeout(timer);clearTimeout(limit)
  reply(msg,rows)
 }
 const read=()=>{
  if(token!==activeSearch||!valid()||c[0].value.trim()!==q||examDay(c[1].value.split('至')[0])!==range()[0]||c[1].value.split('至')[1]?.trim()!==range()[1])return finish('查询条件已变化，结果已丢弃。')
  const grid=historyGrid()
  const rows=collect(grid,q,old)
  if(rows)finish(rows.length?'本页 '+rows.length+' 条候选 · 按检查时间倒序':'本页无符合近三年条件的记录。',rows)
 }
 const observer=new MutationObserver(changes=>{
  if(!changes.some(m=>m.target.parentElement?.closest('table')||m.target.closest?.('table')||[...m.addedNodes].some(n=>n.matches?.('table,tbody,tr')||n.querySelector?.('table'))))return
  clearTimeout(timer);timer=setTimeout(read,650)
 })
 const limit=setTimeout(()=>finish('已点击查询，但未确认列表刷新或表格格式不匹配。未显示旧记录。'),15000)
 observer.observe(doc.body,{childList:true,subtree:true,characterData:true})
 try{c[2].click()}catch{finish('原站查询按钮未能触发。')}
}

function showHistory(rows,local=false){
 cards.replaceChildren()
 if(!rows.length)return
 const line=(parent,text,color)=>{
  const el=doc.createElement('div')
  el.textContent=text;el.style.color=color;parent.append(el)
 }
 line(cards,'可能含本次检查及同名患者。请核对患者编号、性别和年龄。','#ffda91')
 for(const r of rows){
  const card=doc.createElement('div')
  card.style.cssText='padding:8px 10px;background:#1c364b;border-radius:8px;margin:7px 0;overflow-wrap:anywhere'
  line(card,[r.time,r.mode,r.part].filter(Boolean).join('  ·  '),'#8de4d9')
  line(card,[r.sex,r.age,r.number?'编号 '+r.number:'',r.masked?'姓名打码':'同名待核对'].filter(Boolean).join(' · '),'#fff')
  if(r.applicant)line(card,'申请医院 · '+r.applicant,'#c3d2df')
  if(r.unit&&r.unit!==r.applicant)line(card,'上传单位 · '+r.unit,'#c3d2df')
  if(Number(r.instances)>0)line(card,'影像实例数 · '+r.instances,'#c3d2df')
  if(local&&r.viewer&&location.origin===directOrigin&&contextEditor)addViewer(card,r)
  else if('viewer' in r)line(card,'缺少完整的阅片标识，请在原站核对。','#ffda91')
  if(local&&contextEditor&&location.origin===directOrigin)addReport(card,r)
  cards.append(card)
 }
}

function execute(c,q,reply){
 const [from,to]=range(),button=c[2],url=location.href
 const values=[[c[0],q],[c[1],from+' 至 '+to]]
 const valid=()=>url===location.href&&c.every((v,i)=>v===controls()?.[i]&&visible(v)&&!v.disabled)
 if(!valid())return reply('列表已变化，请重新指定控件。')
 for(const [input,value] of values){
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,value)
  for(const type of ['input','change'])input.dispatchEvent(new Event(type,{bubbles:true}))
 }
 setTimeout(()=>{
  if(!valid()||values.some(([e,v])=>e.value!==v))return reply('原站没有保留姓名或日期，未点击查询，请到列表核对。')
  watchList(c,q,valid,reply)
 },300)
}
const channel=typeof BroadcastChannel==='function'?new BroadcastChannel('RadCheck-IU-111-list'):null
const randomID=()=>Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-')
const receiver=randomID()
function openers(){
 const result=new Set()
 function visit(w,level){
  try{
   if(!w||w===window||w.closed||level>3||result.has(w)||w.location.origin!==location.origin||!w.location.pathname.startsWith('/iunet/'))return
   result.add(w)
   for(let i=0;i<w.frames.length;i++)visit(w.frames[i],level+1)
  }catch{}
 }
 visit(window.opener,0);visit(window.parent,0)
 return result
}
function sendProbe(id){
 for(const w of openers())w.postMessage({rcIU111:true,type:'find',id},location.origin)
 channel?.postMessage({type:'find',id})
}
function reason(r){
 if(r.peers.size>1)return '多个已审核列表响应，请只保留一个。'
 if(r.states.has('missing'))return r.info||'未识别查询控件。'
 if(r.states.has('tab'))return '发现多个业务页，无法唯一确定目标。请只保留一个会诊列表。'
 if(r.states.has('other'))return '其他页面有响应，未识别已审核列表。请在已审核页按 Alt+Shift+H 指定控件。'
 return '没有其他页面响应。请确认列表页也已更新至 4.8.2 并刷新，且与报告页协议、域名和端口一致。'
}

let offer=null
function receive(m,source){
 if(!m||typeof m.id!=='string')return
 const reply=data=>source?source.postMessage({...data,rcIU111:true},location.origin):channel?.postMessage(data)
 if(m.type==='find'&&!fields().some(Boolean)){
  const state=listState()
  if(state==='ready')offer={id:m.id,time:Date.now(),c:controls()}
  if(state==='tab')offer={id:m.id,time:Date.now(),tab:businessTab()}
  reply({type:'state',id:m.id,receiver,state,info:state==='missing'?missingInfo():''});return
 }
 if(m.type==='state'&&request?.id===m.id){
  request.states.add(m.state)
  if(m.state==='missing')request.info=m.info
  if(m.state==='tab'&&(source||!request.tabs.has(m.receiver)))request.tabs.set(m.receiver,source)
  if(m.state==='ready'&&(source||!request.peers.has(m.receiver)))request.peers.set(m.receiver,source)
  return
 }
 if(m.type==='select'&&m.receiver===receiver&&offer?.id===m.id&&offer.tab&&Date.now()-offer.time<15000&&!fields().some(Boolean)){
  const tab=offer.tab;offer=null
  const fail=()=>reply({type:'done',id:m.id,receiver,message:missingInfo()})
  if(tab!==businessTab())return fail()
  if(!controls()&&activeBusiness()!=='已经审核')tab.click()
  const deadline=Date.now()+8500
  function check(){
   const c=controls()
   if(c&&!fields().some(Boolean)){
    offer={id:m.id,time:Date.now(),c}
    reply({type:'selected',id:m.id,receiver});return
   }
   if(Date.now()>deadline)return fail()
   setTimeout(check,450)
  }
  setTimeout(check,850);return
 }
 if(m.type==='selected'&&request?.id===m.id&&request.target===m.receiver&&request.selecting){
  request.selecting=false
  if(!hx.open||doc.hidden||request.key!==reportKey()||request.q!==nameBox.value.trim()){request=null;return}
  statusBox.textContent='已切换到已经审核，正在查询…'
  reply({type:'run',id:m.id,receiver:m.receiver,q:request.q});return
 }
 if(m.type==='run'&&offer?.c&&m.receiver===receiver&&offer?.id===m.id&&Date.now()-offer.time<15000&&!fields().some(Boolean)){
  const c=offer.c;offer=null
  if(typeof m.q!=='string'||!m.q.trim()||m.q.length>80)return
  execute(c,m.q,(message,rows)=>reply({type:'done',id:m.id,receiver,message,rows}));return
 }
 if(m.type==='done'&&request?.id===m.id&&request.target===m.receiver){
  const prev=request;request=null
  if(!hx.open||doc.hidden)return
  if(prev.key!==reportKey()||prev.editor!==fields()[0]||prev.q!==nameBox.value.trim()){
   cards.replaceChildren();statusBox.textContent='报告或姓名已变化，未显示上次结果。';return
  }
  statusBox.textContent=m.message
  if(Array.isArray(m.rows)){displayedKey=prev.key;showHistory(m.rows)}
 }
}
if(channel)channel.onmessage=({data})=>receive(data,null)
window.addEventListener('message',e=>{
 if(e.origin!==location.origin||!e.source||e.data?.rcIU111!==true)return
 try{if(!e.source.location.pathname.startsWith('/iunet/'))return}catch{return}
 receive(e.data,e.source)
})

const directOrigin='https://www.imagingunion.com'
function currentGroup(){
 const controls=doc.querySelectorAll('[id="groupId"]')
 if(controls.length!==1)return ''
 const id=String(controls[0].value??'').trim()
 return /^[1-9][0-9]{0,17}$/.test(id)?id:''
}
function matchingTeam(row){
 const id=currentGroup()
 return Boolean(id&&String(row?.consulGroupId)===id)
}
let pendingAudit
function cancelAudit(){
 if(pendingAudit&&autoSlot?.started&&!autoSlot.ctrl&&!autoSlot.data&&!autoSlot.failed)autoSlot.started=false
 pendingAudit?.abort();pendingAudit=null
}
function auditParams(q,page,dates){
 const group=currentGroup()
 if(!group)throw Error('missing team')
 return new URLSearchParams({pageSize:10,pageNum:page,sortOrder:'DESC',consulGroupId:group,modality:'',scenceId:'',patientId:'',patientType:'',patientName:q,beginTime:dates[0],endTime:dates[1],flag:2})
}
function sameStudy(row){
 return [['studyUID','studyUid'],['examUID','examUID'],['clinicalDataUID','clinicalDataUid']].some(([id,k])=>{
  const v=doc.getElementById(id)?.value?.trim()
  return v&&v.length>=8&&!/^0+$/.test(v)&&typeof row[k]==='string'&&v===row[k].trim()
 })
}

function viewerFields(row){
 const data={}
 for(const k of ['applyHospitalId','accessNumber','studyUid','hospitalId','clinicalDataUid']){
  const value=row[k]
  if(typeof value!=='string'&&!Number.isSafeInteger(value))return null
  data[k]=String(value).trim()
  if(!data[k]||/^(null|undefined)$/i.test(data[k]))return null
 }
 if(!/^\d+(?:\.\d+)+$/.test(data.studyUid)||!matchingTeam(row))return null
 return data
}
function viewerAddress(response,study,mode){
 if(response?.result!==true||typeof response.resultdesc!=='string'||!['0','1'].includes(mode))return
 if(typeof response.resultdesc!=='string'||!response.resultdesc)return
 const url=new URL(response.resultdesc,directOrigin)
 const parts=url.pathname.split('/')
 if(url.origin!==directOrigin||url.username||url.password||url.search||url.hash||parts.length!==5||
    parts[1]!=='IUVIEWER'||parts[2]!=='viewer'||parts[3]!==study||!/^[a-zA-Z0-9_-]+$/.test(parts[4]))return
 if(mode==='1')url.pathname='/dicom-viewer/'+study+'/'+parts[4]
 return new URL(url.pathname,directOrigin).href
}
function addViewer(card,r){
 const button=doc.createElement('button'),note=doc.createElement('div')
 button.textContent='浏览图像';card.append(button,note)
 const key=reportKey(),q=nameBox.value.trim(),editor=fields()[0],data=r.viewer
 const valid=()=>card.isConnected&&hx.open&&!doc.hidden&&key===reportKey()&&displayedKey===key&&fields()[0]===editor&&nameBox.value.trim()===q&&!sameStudy(data)
 button.onclick=async()=>{
  if(!valid())return
  button.disabled=true;note.textContent='正在向影联网申请本次阅片链接…'
  const ctrl=new AbortController(),limit=setTimeout(()=>ctrl.abort(),15000)
  const call=async(path,init={})=>{
   const res=await fetch(directOrigin+'/iunet/diagnosis/'+path,{...init,credentials:'same-origin',cache:'no-store',redirect:'error',signal:ctrl.signal})
   if(!res.ok)throw Error()
   return res.json()
  }
  try{
   const group=currentGroup()
   if(!group)throw Error('missing team')
   const sw=await call('queryViewerSwitch?groupId='+group,{headers:{'X-Requested-With':'XMLHttpRequest'}})
   if(!valid())return
   if(sw.result!==true||!['0','1'].includes(String(sw.resultdesc)))throw Error()
   const response=await call('queryIuViewerUrl',{method:'POST',headers:{'Content-Type':'application/json','X-Requested-With':'XMLHttpRequest'},body:JSON.stringify(data)})
   if(!valid())return
   let link=viewerAddress(response,data.studyUid,String(sw.resultdesc))
   if(!link)throw Error()
   const open=doc.createElement('button')
   open.textContent='已核对患者和检查，打开影像'
   note.textContent=[r.time,r.part,r.number,r.applicant].filter(Boolean).join(' · ')
   note.append(open)
   const expires=Date.now()+30000
   function reset(){link=null;note.replaceChildren();button.disabled=false}
   const timer=setTimeout(reset,30000)
   open.onclick=()=>{
    if(valid()&&link&&Date.now()<expires)window.open(link,'_blank','noopener,noreferrer')
    clearTimeout(timer);reset()
   }
  }catch{
   note.textContent='未取得可核对的阅片链接，请从原站列表打开。';button.disabled=false
  }finally{clearTimeout(limit)}
 }
}
function reportFields(row){
 const {clinicalDataUid,studyUid,reportPdfPath}=row
 if(!matchingTeam(row)||typeof clinicalDataUid!=='string'||!/^[\w-]{8,80}$/.test(clinicalDataUid))return null
 return {clinicalDataUid,studyUid,reportPdfPath}
}
async function readReport(ref,signal){
 const {clinicalDataUid:clinicalDataUID,studyUid,reportPdfPath}=ref
 const config={signal,credentials:'same-origin',redirect:'error',cache:'no-store',referrerPolicy:'no-referrer'}
 const result=await fetch(directOrigin+'/iunet/diagnosis/getReportDicUID',{...config,method:'POST',headers:{'X-Requested-With':'XMLHttpRequest','Content-Type':'application/x-www-form-urlencoded; charset=UTF-8'},body:new URLSearchParams({clinicalDataUID})})
 if(!result.ok)throw Error('session')
 const data=await result.json()
 if(data.result!==true)throw Error('pending')
 const reportDicUID=data.resultdesc
 if(typeof reportDicUID!=='string'||!/^\d+(\.\d+)+$/.test(reportDicUID))throw Error('uid')
 if(reportPdfPath==null)throw Error('pending')
 if(typeof reportPdfPath!=='string')throw Error('path')
 let url
 if(reportPdfPath.startsWith('group')){
  if(!/^group[\w.-]+\/[\w./-]+$/.test(reportPdfPath)||reportPdfPath.includes('..'))throw Error('path')
  url='/iunet/common/getStreamFromFdsf?'+new URLSearchParams({reportPdfPath})
 }else{
  if(typeof studyUid!=='string'||!/^\d+(\.\d+)+$/.test(studyUid))throw Error('uid')
  url='/iunet/diagnosis/getPrintReport?'+new URLSearchParams({studyUid,reportDicUID,clinicalDataUID})
 }
 const pdf=await fetch(directOrigin+url,config)
 if(!pdf.ok)throw Error('session')
 const bytes=await pdf.blob()
 if(await bytes.slice(0,5).text()!=='%PDF-')throw Error('pdf')
 return bytes.slice(0,bytes.size,'application/pdf')
}
let reportPreview=null
function closeReport(){
 const job=reportPreview
 if(!job)return
 reportPreview=null;job.controller.abort();clearTimeout(job.timer);clearInterval(job.monitor)
 job.dialog.remove()
 if(job.url)URL.revokeObjectURL(job.url)
}
function addReport(card,r){
 const button=doc.createElement('button'),key=reportKey(),q=nameBox.value.trim(),editor=fields()[0]
 button.textContent='查看报告';button.style.marginLeft='6px'
 const valid=()=>card.isConnected&&hx.open&&!doc.hidden&&key===reportKey()&&displayedKey===key&&q===nameBox.value.trim()&&editor===fields()[0]
 button.onclick=async()=>{
  if(!valid())return
  if(!r.report||sameStudy(r.report)){statusBox.textContent='缺少可核对的历史检查标识，请从原站确认。';return}
  const title=[r.time,r.mode,r.part,r.number,r.sex,r.age,r.applicant||r.unit].filter(Boolean).join(' · ')
  if(!confirm(title+'\n请确认患者身份和检查日期后查看历史报告。')||!valid())return
  closeReport()
  const dialog=doc.createElement('dialog'),bar=doc.createElement('div'),exit=doc.createElement('button'),note=doc.createElement('div')
  const job=reportPreview={dialog,controller:new AbortController()}
  dialog.style.cssText='width:min(960px,92vw);height:88vh;border:1px solid #527584;border-radius:12px;padding:14px;background:#122435;color:white;font:15px/1.5 system-ui'
  bar.style.cssText='display:flex;align-items:center;gap:12px;justify-content:space-between;margin-bottom:12px'
  bar.textContent='历史报告 · '+title
  exit.textContent='关闭';exit.style.cssText='flex:none;background:#8de4d9;border:none;border-radius:6px;padding:8px 14px;cursor:pointer'
  exit.onclick=closeReport;dialog.oncancel=e=>{e.preventDefault();closeReport()}
  note.textContent='正在获取原厂 PDF…';bar.append(exit);dialog.append(bar,note);root.append(dialog)
  dialog.showModal()
  job.monitor=setInterval(()=>{if(reportPreview===job&&!valid())closeReport()},300)
  job.timer=setTimeout(()=>job.controller.abort(),25000)
  try{
   const pdf=await readReport(r.report,job.controller.signal)
   if(reportPreview!==job)return
   if(!valid()){closeReport();return}
   job.url=URL.createObjectURL(pdf)
   const frame=doc.createElement('iframe')
   frame.title='历史报告 PDF';frame.style.cssText='width:100%;flex:1;border:0;background:white'
   dialog.style.display='flex';dialog.style.flexDirection='column'
   frame.src=job.url;note.replaceWith(frame)
  }catch(err){
   if(reportPreview!==job)return
   const messages={pending:'原站提示报告正在生成，或未提供 PDF 路径。请稍后重试。',session:'原站未允许读取，请核对登录状态和访问权限。',uid:'报告或检查标识格式无法确认。',path:'无法确认原站返回的报告路径。',pdf:'原站返回的内容不是有效 PDF。'}
   note.textContent=messages[err.message]||'报告读取失败或超时，首页未改动。'
  }finally{clearTimeout(job.timer)}
 }
 card.append(button)
}
function mapAudit(row,q){
 const get=(...names)=>{
  for(const k of names){
   const v=row[k]
   if((typeof v==='string'||typeof v==='number')&&String(v).trim())return String(v).trim().slice(0,120)
  }
  return ''
 }
 const name=get('patientName','patName')
 if(!candidate(name,cleanName(q)))return null
 const raw=get('patientCheckDate','studyDateTime','examTime','examDate','studyTime','studyDate','examineTime','checkTime','examDateTime')
 const time=/^\d{13}$/.test(raw)?dayKey(new Date(Number(raw))):raw||'检查时间未识别'
 return {report:reportFields(row),viewer:viewerFields(row),time,mode:get('modality','modalityName','examModality'),part:get('examBodyPart','examItemName','examinationBodyPart','studyDesc','examPart','examPartName','studyDescription','bodyPart','examItem'),instances:get('numInstances'),applicant:get('applyHospitalName'),unit:get('uploadUnit','uploadUnitName','uploadHospitalName','hospitalName','orgName','institutionName','uploadOrgName'),number:get('patientId','patientID','patientNo'),sex:get('patientSex','sex'),age:get('patientAge','age'),masked:/[*＊]/.test(name)}
}
let autoSlot=null
function autoProfile(){
 if(!contextEditor||location.origin!==directOrigin)return null
 const q=pageName(),group=currentGroup()
 if(!group)return {error:'需确认团队'}
 if(!q||q.length<2||q.length>80||/[*＊]|^(null|undefined|患者姓名|未知)$/i.test(q))return {error:'需核对姓名'}
 const names=[...doc.querySelectorAll('#patientName')].map(e=>(e.value||e.textContent||'').trim()).filter(Boolean)
 if(!names.length||names.some(n=>n!==q))return {error:'需核对姓名'}
 return {q,key:reportKey()}
}
function badge(text='',warn=false){
 const title=hx.querySelector('summary')
 title.textContent='历史检查 · 影联网'+(text?'　'+text:'')
 title.style.color=warn?'#ffd390':'#8de4d9'
 title.style.fontWeight=text?'700':'400'
}
function dropAuto(){
 autoSlot?.ctrl?.abort();autoSlot=null;badge()
}
function restoreAuto(){
 const slot=autoSlot
 if(!slot||!hx.open||!slot.key||slot.key!==reportKey()||slot.q!==nameBox.value.trim()||request||pendingAudit)return
 if(slot.data){displayedKey=slot.key;paintAudit(slot.data)}
 else if(slot.ctrl)statusBox.textContent='正在自动查询近三年已审核检查…'
 else if(slot.failed)statusBox.textContent='自动查询未成功，可点「查询近三年」重试。'
}
function rememberFirst(model){
 const slot=autoSlot
 if(!slot||model.key!==slot.key||model.q!==slot.q||model.page!==1)return
 slot.data=model;slot.failed=false;slot.started=true
 const n=model.rows.length,more=model.total>model.count
 if(n)badge('● 候选 '+n+(more?' · 还有分页':''))
 else if(more)badge('有更多页待核对',true)
 else if(model.unmatched)badge('姓名待核对',true)
 else badge()
}
function autoTick(){
 if(!contextEditor||location.origin!==directOrigin){
  if(autoSlot)dropAuto()
  return
 }
 const profile=autoProfile()
 if(!profile)return
 const {q,key,error}=profile
 if(!autoSlot||autoSlot.key!==key||autoSlot.error!==error||autoSlot.editor!==contextEditor){
  dropAuto()
  autoSlot={key,q,error,editor:contextEditor,after:Date.now()+900}
  if(error)badge(error,true)
  return
 }
 const slot=autoSlot
 if(error||slot.started||Date.now()<slot.after||request||pendingAudit||doc.hidden||dialog())return
 slot.started=true
 const ctrl=slot.ctrl=new AbortController()
 const timer=setTimeout(()=>ctrl.abort(),20000)
 badge('查询中…')
 const valid=()=>slot===autoSlot&&slot.ctrl===ctrl&&autoProfile()?.key===key
 loadAudit(q,1,range(),key,ctrl.signal).then(model=>{
  if(valid())rememberFirst(model)
 }).catch(()=>{
  if(valid()){slot.failed=true;badge('查询失败',true)}
 }).finally(()=>{
  clearTimeout(timer)
  if(slot.ctrl===ctrl){slot.ctrl=null;if(slot===autoSlot&&!doc.hidden)restoreAuto()}
 })
}

async function loadAudit(q,page,dates,key,signal){
  const res=await fetch(directOrigin+'/iunet/diagnosis/queryReportAudit',{method:'POST',credentials:'same-origin',redirect:'error',cache:'no-store',signal,headers:{'X-Requested-With':'XMLHttpRequest','Accept':'application/json','Content-Type':'application/x-www-form-urlencoded'},body:auditParams(q,page,dates)})
  if(!res.ok)throw Error()
  const data=await res.json()

  const total=Number(data.total)
  if(!Array.isArray(data.rows)||data.total==null||!Number.isSafeInteger(total)||total<data.rows.length)throw Error()
  if(key!==reportKey()||!currentGroup()||!data.rows.every(matchingTeam))throw Error('team changed')
  const past=data.rows.filter(r=>!sameStudy(r))
  const rows=past.map(r=>mapAudit(r,q)).filter(Boolean)
  rows.sort((a,b)=>(examDay(b.time)||'').localeCompare(examDay(a.time)||'')||b.time.localeCompare(a.time))

 return {q,page,dates,key,total,rows,count:data.rows.length,excluded:past.length<data.rows.length,unmatched:rows.length<past.length,keys:data.rows.length?Object.keys(data.rows[0]):[]}
}
function paintAudit({q,page,dates,key,total,rows,excluded,unmatched,keys}){
  statusBox.textContent=total?'原站共 '+total+' 条 · 第 '+page+' 页 · 本页候选 '+rows.length+' 条，本页按检查时间倒序。':'当前团队在此审核时间范围内没有返回记录。'
  if(excluded)statusBox.textContent+=' 已排除本次检查。'
  if(unmatched)statusBox.textContent+=' 部分姓名不符或无法核对，已隐藏。'
  showHistory(rows,true)
  for(const [title,num] of [['上一页',page-1],['下一页',page+1]]){
   if(num<1||(num-1)*10>=total)continue
   const b=doc.createElement('button');b.textContent=title;b.onclick=()=>directAudit(q,num,dates,key);cards.append(b)
  }
  if(keys.length){
   const details=doc.createElement('details'),label=doc.createElement('summary'),text=doc.createElement('div')
   label.textContent='查看字段名（不含记录值）'
   text.style.overflowWrap='anywhere'
   text.textContent=keys.filter(k=>/^[a-zA-Z_][a-zA-Z0-9_]{0,60}$/.test(k)).join(' · ')
   details.append(label,text);cards.append(details)
  }

}
async function directAudit(q,page=1,dates=range(),key=reportKey()){
 if(location.origin!==directOrigin||!hx.open||!contextEditor||reportKey()!==key||nameBox.value.trim()!==q||!q||/[*＊]/.test(q))return
 if(autoSlot?.key===key&&autoSlot.q===q&&page===1){
  autoSlot.ctrl?.abort();autoSlot.ctrl=null;autoSlot.started=true;autoSlot.data=null;badge('查询中…')
 }
 cancelAudit();request=null;cards.replaceChildren();displayedKey=key
 const ctrl=pendingAudit=new AbortController(),timer=setTimeout(()=>ctrl.abort(),20000)
 const current=()=>pendingAudit===ctrl&&hx.open&&!doc.hidden&&key===reportKey()&&q===nameBox.value.trim()
 statusBox.textContent='正在查询已审核检查 · 第 '+page+' 页'
 try{

  const model=await loadAudit(q,page,dates,key,ctrl.signal)
  if(!current())return
  rememberFirst(model)
  paintAudit(model)
 }catch{
  if(current()&&autoSlot?.key===key&&autoSlot.q===q&&page===1){autoSlot.failed=true;badge('查询失败',true)}
  if(current())statusBox.textContent='未取得有效查询结果。请核对登录状态和团队权限，可改用列表联动。'
 }finally{clearTimeout(timer);if(pendingAudit===ctrl)pendingAudit=null}
}
const fallback=doc.createElement('button')
fallback.textContent='改用列表联动';hx.append(fallback)
fallback.onclick=()=>startAudit(false)
fillBtn.onclick=()=>startAudit(true)
function startAudit(direct){

 const q=nameBox.value.trim()
 if(!q||/[*＊]/.test(q)){statusBox.textContent='需填写完整患者姓名，不能使用打码姓名。';return}
 if(contextEditor&&pageName()&&q!==pageName()){statusBox.textContent='姓名与当前报告不一致，请核对。';return}
 if(direct&&contextEditor&&location.origin===directOrigin){
  const group=currentGroup()
  if(!group){statusBox.textContent='未识别唯一团队，未发起直接查询。';return}
  if(confirm('使用当前账号查询当前团队已审核记录？患者 '+q+'，审核时间 '+range().join(' 至 ')+'。请确认团队和患者。'))directAudit(q)
  return
 }
 if(!confirm('查询 '+q+' 的已审核检查？审核时间 '+range().join(' 至 ')+'。将切换至已经审核并替换原站姓名和日期，保留其余条件。'))return
 if(!contextEditor){
  const c=controls()
  if(!c){statusBox.textContent='请先指定已审核查询控件。';return}
  execute(c,q,msg=>{renderHx();statusBox.textContent=msg});return
 }
 if(!channel&&!openers().size){statusBox.textContent='当前浏览器不支持标签页联动。';return}
 const id=randomID(),source=pageName()
 cancelAudit();cards.replaceChildren();displayedKey=''
 request={id,key:reportKey(),editor:fields()[0],q,tabs:new Map(),peers:new Map(),states:new Set()};statusBox.textContent='正在查找同站点已审核列表…'
 sendProbe(id)
 setTimeout(()=>{
  if(request?.id!==id||!hx.open||doc.hidden||pageName()!==source||nameBox.value.trim()!==q)return
  if(request.key!==reportKey()){request=null;statusBox.textContent='报告已变化，请重新查询。';return}
  const select=!request.peers.size&&request.tabs.size===1&&!request.states.has('missing')
  if(!select&&request.peers.size!==1){statusBox.textContent=reason(request);request=null;return}
  const [target,w]=(select?request.tabs:request.peers).entries().next().value
  request.target=target
  request.selecting=select
  const msg=select?{type:'select',id,receiver:target}:{type:'run',id,receiver:target,q}
  if(w)w.postMessage({...msg,rcIU111:true},location.origin)
  else channel.postMessage(msg)
  statusBox.textContent=select?'正在后台切换到已经审核…':'正在查询已审核列表，等待检查记录…'
  setTimeout(()=>{if(request?.id===id){request=null;statusBox.textContent='未收到列表确认，请检查列表页。'}},34000)
 },2300)
}
hx.ontoggle=()=>{
 if(!hx.open){forcePanel=false;shown=[];resetHx();return}
 library.open=false;pane.open=false;contextName=pageName();nameBox.value=contextName;renderHx();restoreAuto()
}
let nextScan=0
function syncHistory(){
 if(picking)return
 if(contextEditor&&hx.open&&(displayedKey||request?.key)&&(displayedKey||request?.key)!==reportKey()){
  request=null;displayedKey='';cards.replaceChildren();contextName=pageName();nameBox.value=contextName;statusBox.textContent='当前报告已切换，请重新查询。'
 }
 if(!hx.open||Date.now()<nextScan)return
 nextScan=Date.now()+1200
 const now=pageName()
 if(now!==contextName){contextName=now;nameBox.value=now;renderHx();return}
 if(contextEditor||!nameBox.value.trim())return
 const rows=scan()
 if(rows.length!==shown.length||rows.some((v,i)=>v.r!==shown[i].r||v.caption!==shown[i].caption||v.action!==shown[i].action))renderHx()
}
doc.addEventListener('visibilitychange',()=>{if(doc.hidden){hidePair();library.open=false;resetHx()}})
window.addEventListener('pagehide',()=>{dropAuto();resetHx()})
function tick(){
 try{
 if(doc.hidden){clear();previous=null;return}
 const [a,b]=fields()
 try{rc41.poll(a,b)}catch{rc41.reset()}
 const editing=!!(a||b)
 fallback.hidden=!editing||location.origin!==directOrigin;bindBtn.hidden=editing;filterBtn.hidden=editing
 if(binding&&!bound())binding=null
 if(!libEdit.hidden&&libContext!==reportKey()){hidePair();libMsg.textContent='当前报告已切换，已关闭预览。'}
 if(contextURL!==location.href||contextEditor!==(a||b)){hidePair();library.open=false;resetHx();memoryClear();contextURL=location.href;contextEditor=a||b}
 autoTick()
 syncHistory()
 for(const child of root.querySelector('section').children)if(child!==weekly&&child!==hx&&child!==out&&child.hidden===editing)child.hidden=!editing
 if(!editing){
  cancelIdle();clear();previous=null
  if(!binding&&!forcePanel&&!picking&&!nameInputs().length&&!approved()&&![...doc.querySelectorAll('table')].some(tableInfo)&&![...doc.querySelectorAll('button,a')].some(e=>visible(e)&&/^(查询|搜索)$/.test(cleanName(e.innerText||'')))){resetHx();host.remove();return}
  if(!host.isConnected)doc.body.append(host)
  return
 }
 if(!host.isConnected)doc.body.append(host)
 const modal=dialog()
 if(last&&(last.a!==a||last.b!==b||last.url!==location.href||Date.now()-last.time>30000||read(a)!==last.f||read(b)!==last.d))clear()
 if(auto&&!modal)clear()
 if(!modal&&idleEdit)libGuard(()=>saveIdle(a,b))
 if(modal&&modal!==previous){hidePair();library.open=false;resetHx();pane.open=false;run(true)}
 previous=modal
 }catch{clear();host.remove()}
}
tick();setInterval(tick,400);weeklyTick();setInterval(weeklyTick,30000)
})()
