'use strict';
const $=s=>document.querySelector(s),app=$('#app'),storeKey='rc481.dashboard.'+(seed.web?'personal':'blank');
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const names={web:'网页留稿（原来源）',lan:'影联网内网',desk:'GCRIS 统计',archive:'历史知识包'};
let raw=null,state=structuredClone(seed),tab='prefs',slot='web',col='findings',blocked=false;
function block(){
 blocked=true;$('#warning').textContent='本页无法安全写入或另一个窗口已更新。暂时只在本页保留变更，请导出提醒包，重新打开后检查。'
}
function status(text){$('#status').textContent=text}
try{
 raw=localStorage.getItem(storeKey);
 if(raw){
  const saved=JSON.parse(raw);rc46.parse(saved.pack);
  for(const [k,g] of Object.entries(saved.practice)){
   insist(Object.hasOwn(banks,k));
   for(const [id,r] of Object.entries(g))insist(Object.hasOwn(banks[k],id)&&Array.isArray(r.observed)&&r.observed.every(t=>rc46.ids.includes(t)))
  }
  for(const k of Object.keys(names))if(saved[k])insist(Number.isSafeInteger(saved[k].forms)&&cols.every(t=>Array.isArray(saved[k][t])));
  // An updated local edition can contain a new bank. Keep browser-side choices and newer edits.
  for(const [bank,group] of Object.entries(seed.practice)){
   saved.practice[bank]={...group,...saved.practice[bank]}
  }
  // Only add previously missing sources. Never replace an existing local import.
  for(const k of Object.keys(names))if(seed[k]&&!saved[k])saved[k]=structuredClone(seed[k])
  state=saved
 }
}catch{block()}
window.addEventListener('storage',e=>{if(e.key===storeKey||!e.key)block()});
function save(){
 if(blocked)return;
 try{insist(raw===localStorage.getItem(storeKey));const next=JSON.stringify(state);localStorage.setItem(storeKey,next);raw=next}catch{block()}
}
const btn=(txt,act,cls='')=>'<button data-action="'+act+'" class="'+cls+'">'+txt+'</button>';
const rows=()=>Object.values(state.practice).flatMap(group=>Object.values(group));
const sources=()=>Object.keys(names).filter(k=>state[k]);
const textStats=()=>rows().length+' 份练习　·　'+rows().filter(r=>r.action==='edit').length+' 份改稿　·　'+state.pack.enabled.length+' 项已选提醒';
function feedback47Stats(list){
 const sum=k=>list.reduce((n,r)=>n+(Number.isSafeInteger(r[k])?r[k]:0),0)
 return '<p class="note">原稿反馈 · 有用 '+sum('useful')+' 条　误报 '+sum('falseAlarms')+' 条　不确定 '+sum('unsure')+' 条<br>另有漏报 '+list.filter(r=>r.missed===true).length+' 份。仅统计练习反馈，不修改工作区。</p>'
}
function summary(){
 return '<aside class="stack sticky"><section class="card green"><h2>我的提醒包</h2><p class="space"><span class="num">'+state.pack.enabled.length+'</span> / '+rc46.ids.length+' 项已选择</p><p class="note">勾选后可试用。导出文件只包含提醒编号，零项表示全部停用。</p>'+btn('导出提醒包','export','primary wide')+btn('用虚构稿试用','demo','wide')+'</section><section class="card"><h2>两端如何使用</h2><p class="note space">GCRIS 4.6　右击托盘图标，打开「个人记忆 4.6」导入。</p><p class="note">影联网 4.6　打开「个人记忆 · 4.6」导入。内外网分别保存。</p><p class="note">更改选择后需重新导入。不会影响原有纠错记忆或 4.2 知识包。</p></section></aside>'
}
function prefs(){
 const group=(title,desc,ids)=>'<section class="card"><h2>'+title+'</h2><p class="note">'+desc+'</p><div>'+ids.map(id=>{
  const seen=evidence(state,id),on=state.pack.enabled.includes(id);
  return '<label class="row"><input type="checkbox" data-id="'+id+'" '+(on?'checked':'')+'><div class="topic"><div><h3>'+rc46.topics[id]+'</h3><small>'+(seen.length?seen.join('、'):'暂无练习依据，可自行选择')+'</small></div><span class="pill">'+seen.length+' 份</span></div></label>'
 }).join('')+'</div></section>';
 return '<div class="grid"><div class="stack">'+group('交稿时的文字线索','按交稿文本统计，包含原稿自带的文字。仅提醒核对，不把它们当成写作习惯。',rc46.ids.slice(0,3))+
 group('改稿中观察到的格式变化','P 为自由改稿，B 为第二期，C 为固定诊断练习，D 为给定要点的双栏审核。题目可能限定修改方向，不能据此判断平时更信哪一栏。未确认改稿只供观察。',rc46.ids.slice(3))+'</div>'+summary()+'</div>'
}
function words(){
 if(!sources().includes(slot))slot=sources()[0]||'web';
 if(!state[slot])return '<div class="card">还没有用语来源。'+btn('导入匿名词频','data')+'</div>';
 return '<section class="card"><div class="bar"><h2>分栏用语</h2><div class="flex"><select id="source" aria-label="词频来源">'+sources().map(k=>'<option value="'+k+'" '+(slot===k?'selected':'')+'>'+names[k]+'</option>').join('')+'</select><select id="col" aria-label="报告栏"><option value="findings">所见</option><option value="impression" '+(col==='impression'?'selected':'')+'>诊断</option></select><input id="query" type="search" placeholder="搜索写法" aria-label="搜索写法"></div></div><p class="note">当前来源 '+state[slot].forms+' 种组合，按栏位统计覆盖数。不同来源分别展示，不相加。历史知识包可能包含分段重复。词频不用于自动建议诊断。</p><div id="freq"></div></section>'
}
function renderWords(){
 const q=$('#query').value.trim().toLowerCase();
 const items=state[slot][col].filter(([w])=>w.toLowerCase().includes(q)).sort((a,b)=>b[1]-a[1]);
 const tech=state[slot].technical?.[col];
 let header='';
 if(slot==='desk'){
  if(!tech)header='<p class="note space">旧版汇总未统计技术术语。请用 4.8.1 在原电脑重新统计，导入新快照。</p>';
  else{
   const hits=tech.filter(([w])=>w.toLowerCase().includes(q)).sort((a,b)=>b[1]-a[1]);
   header='<h3>技术术语 · '+hits.length+' 项</h3><p class="note">每栏按组合计数，至少覆盖 3 种组合。包含否定句中的用语。</p><div class="flex space">'+(hits.length?hits.map(([w,n])=>'<span class="pill">'+esc(w)+' · '+esc(n)+'</span>').join(''):tech.length?'没有匹配的术语':'本栏没有达到展示门槛的术语')+'</div>';
  }
  header+='<h3>常用表达</h3>'
 }
 $('#freq').innerHTML=header+'<p class="space"><span class="pill">'+items.length+' 项</span></p><table><thead><tr><th>用语</th><th>覆盖组合</th><th>备注</th></tr></thead><tbody>'+items.map(([w,n])=>'<tr><td>'+esc(w)+'</td><td>'+esc(n)+'</td><td>'+(/T[12]WI/.test(w)?'保留序列名':/未见|^无/.test(w)?'保留否定':'用语观察')+'</td></tr>').join('')+'</tbody></table>'
}
function summaryLine47(s){
 const items=[]
 if(Number.isSafeInteger(s.records))items.push('文本 '+s.records+' 组')
 if(Number.isSafeInteger(s.skipped))items.push('跳过 '+s.skipped+' 条')
 if(Array.isArray(s.avg)&&s.avg.length===2&&s.avg.every(Number.isSafeInteger))items.push('平均字数 · 所见 '+s.avg[0]+'　诊断 '+s.avg[1])
 return items.length?'<small style="display:block">'+items.join('　')+'</small>':''
}
function data(){
 return '<div class="grid"><div class="stack"><section class="card"><h2>更新本机记忆</h2><p class="note">选择训练室完整备份、4.6 提醒包、语言周报或 4.2 知识包。前两种自动识别。只导入匿名汇总及虚构练习，不导入患者文件。</p><div class="flex space"><select id="to" aria-label="词频或知识包的来源">'+Object.keys(names).map(k=>'<option value="'+k+'">词频来源 · '+names[k]+'</option>').join('')+'</select>'+btn('选择 JSON 文件','open','primary')+'<input type="file" hidden accept=".json" id="file"></div><p class="note space">同一期按题号替换，缺少已交稿题号时拒绝覆盖。词频同来源整批替换。内网文件请选择「影联网内网」，原网页留稿独立保留。选项不会因学习自动开启。</p></section>'+
 '<section class="card"><h2>虚构练习</h2>'+Object.keys(banks).map((key,i)=>{
 const list=Object.values(state.practice[key]||{}),n=k=>list.filter(r=>r.action===k).length;
 return '<div class="row"><div class="bar"><b>第 '+(i+1)+' 期 · '+['自由改稿',seed.web?'假定所见正确':'两栏可改','给定要点与诊断','双栏审核'][i]+'</b><span class="pill">'+list.length+' / 30</span></div><small>修改 '+n('edit')+'　保留 '+n('keep')+'　需看图 '+n('image')+'　人工确认 '+list.filter(r=>r.reviewed).length+'</small><br><small>'+['所见','诊断','两栏'].map((name,j)=>'改'+name+' '+list.filter(r=>r.action==='edit'&&!r.reopened&&r.change===['findings','impression','findings+impression'][j]).length).join('　')+'（仅首次）</small>'+(i===3?feedback47Stats(list):'')+'</div>'
 }).join('')+'</section><section class="card"><h2>用语来源</h2>'+sources().map(k=>'<div class="row"><strong>'+names[k]+'</strong>　'+state[k].forms+' 种组合'+summaryLine47(state[k])+'<small>筛选用语 · 所见 '+state[k].findings.length+' 项　诊断 '+state[k].impression.length+' 项</small></div>').join('')+'</section></div><aside class="card"><h2>本机保存范围</h2><p class="note space">保存题号、动作类别、命中项、筛选后的用语统计和提醒选择。练习答案只在导入时处理，不写入本页存储。</p><p class="note">使用同一普通浏览器和固定文件位置。清理浏览数据或更换文件可能丢失后续更新，请保留每期备份、匿名周报和导出的提醒包。</p>'+btn('恢复本页初始数据','reset','wide')+'</aside></div>'
}
function demo(){
 return '<div class="grid"><section class="card"><h2>虚构稿试用</h2><p class="note">只演示勾选的个人提醒，不运行质控或保存文字。请勿输入患者资料。</p><h3 class="space">所见</h3><textarea id="f" rows="5">右肺上叶见一结节（IM实际层数），直径约 0.7 cm。\\n腰 3/4 椎间盘信号 信号减低。</textarea><h3>诊断</h3><textarea id="d" rows="2">右肺上叶结节，较前相仿。</textarea><div id="result" class="green card space"></div></section>'+summary()+'</div>'
}
function preview(){const msgs=rc46.hints($('#f').value,$('#d').value,state.pack);$('#result').innerHTML=msgs.map(m=>'<p>'+esc(m)+'</p>').join('')||(state.pack.enabled.length?'本例未触发所选个人提醒。':'请先在「个人提醒」中勾选想试用的项目。')}
function render(){
 $('#overview').textContent=textStats();
 document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
 app.innerHTML=({prefs,words,demo,data,regionView})[tab]();
 if(tab==="regionView")compare481();
 if($('#query'))renderWords();if(tab==='demo')preview()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const act=b.dataset.action||b.dataset.tab;status('');
 if(act==='regionImport'){tab='data';render();$('#to').value='desk';return}
 if(b.dataset.region&&rcRegions481.regions.includes(b.dataset.region)){
  selected481=b.dataset.region;
  for(const chip of document.querySelectorAll('[data-region]'))chip.setAttribute('aria-pressed',String(chip===b))
  compare481();return
 }
 if(['prefs','words','demo','data','regionView'].includes(act)){tab=act;render();return}
 if(act==='open')$('#file').click();
 if(act==='reset'&&confirm('恢复本页初始状态？后续导入和选择会被移除，不影响训练室与临床两端。')){state=structuredClone(seed);save();render()}
 if(act==='export'){
  const url=URL.createObjectURL(new Blob([JSON.stringify(rc46.parse(state.pack))],{type:'application/json'})),a=document.createElement('a');
  a.download='RadCheck-Memory-4.6.json';a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);status('已请求下载提醒包。请在两端分别导入。')
 }
});
app.addEventListener('input',e=>{if(e.target.id==='query')renderWords();if(e.target.id==='filter481')compare481();if(tab==='demo')preview()});
app.addEventListener('change',async e=>{
 const t=e.target;
 if(t.dataset.id){const pick=new Set(state.pack.enabled);if(t.checked)pick.add(t.dataset.id);else pick.delete(t.dataset.id);state.pack.enabled=rc46.ids.filter(id=>pick.has(id));save();status('');render()}
 if(t.id==='source'||t.id==='col'){if(t.id==='col')col=t.value;else slot=t.value;render()}
 if(t.id==='file'&&t.files.length){
  try{
   const file=t.files[0],dest=$('#to').value;insist(file.size<=2e6);
   const p=JSON.parse((await file.text()).replace(/^\uFEFF/,''));
   if(p.schema==='RadCheck-Language-1'&&(/RadCheck-Language-lan(?:[ .(_-]|$)/i.test(file.name)&&dest!=='lan'||/RadCheck-Language-web(?:[ .(_-]|$)/i.test(file.name)&&dest!=='web'||p.scope==='cumulative'&&Object.hasOwn(p,'skipped')&&dest!=='desk')){
    status('未导入。请先选择匹配的词频来源，再选择文件。');return
   }
   if(!t.isConnected)return;
   if(dest==='desk'&&p.schema==='RadCheck-Language-1'&&state.desk?.regions&&p.regionVersion!==1){status('未导入。旧快照会丢失部位计数，请使用 4.8.1 重新统计。');return}
   const next=structuredClone(state);update(next,p,dest);
   if(dest==='desk'&&p.schema==='RadCheck-Language-1'&&state.desk){
    if(state.desk.technical&&!next.desk.technical){status('未导入。旧快照会丢失已有技术术语，请使用 4.8.1 重新统计。');return}
    if(next.desk.records<state.desk.records&&!confirm('新快照文本组数更少，仍要覆盖当前 GCRIS 统计吗？'))return
   }
   const desc=p.schema===rc46.schema?'更新提醒包，共 '+next.pack.enabled.length+' 项':p.schema==='rc-studio-1'?'更新第 '+(Object.keys(banks).indexOf(p.bank)+1)+' 期，共 '+Object.keys(next.practice[p.bank]).length+' 份':'替换'+names[dest]+'，共 '+next[dest].forms+' 种组合';
   if(!confirm(desc+'。确认应用？'))return;
   state=next;save();render();status('已更新。'+desc+'。')
  }catch{status('未导入。请核对文件格式、题库及已交稿数量，原记录保持不变。')}
  finally{t.value=''}
 }
});
render();
