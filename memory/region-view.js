let selected481=''
function regionView(){
 const source=state.desk,groups=source?.regions
 if(!groups)return '<section class="card"><h2>按部位对照所见和诊断</h2><p>'+(source?'已有 GCRIS 汇总共 '+source.forms+' 种组合，旧快照没有分部位计数。':'尚未导入 GCRIS 部位统计。')+'</p><p class="note">请在原工作站运行 RadCheck-Stats-4.8.1.exe。导入时选择「GCRIS 统计」，只需新生成的 JSON。</p>'+btn('导入 GCRIS 统计','regionImport','primary')+'</section>'
 const options=rcRegions481.regions.filter(region=>cols.some(col=>groups[col].some(g=>g.name===region)))
 if(!options.length)return '<section class="card"><h2>部位对照</h2><p>当前 '+source.forms+' 种组合中，没有部位在同一栏覆盖至少 3 种组合。也可能是文本没有明确写出部位。</p></section>'
 if(!options.includes(selected481))selected481=options[0]
 return '<section class="card"><div class="bar"><h2>部位对照</h2><span class="note">GCRIS　·　'+source.forms+' 种文本组合</span></div>'+
 '<div id="regions481" class="flex space">'+options.map(k=>'<button class="pick481" data-region="'+esc(k)+'" aria-pressed="'+(k===selected481)+'">'+esc(k)+'</button>').join('')+'</div>'+
 '<div class="bar"><p class="note">两栏独立计数。一份组合可涉及多个部位，不能跨部位相加。</p><input type="search" id="filter481" placeholder="搜索术语或写法" aria-label="搜索部位用语"></div>'+
 '<div id="paired481"></div><p class="note">每项至少覆盖 3 种组合才展示。横线表示未达门槛或未识别。仅按同句中的明确部位归类，含否定句。频次不表示检查量、病变概率或写法正确性。</p></section>'
}
function compare481(){
 const target=$('#paired481')
 if(!target)return
 const filter=$('#filter481').value.trim().toLowerCase()
 const groups=cols.map(k=>state.desk.regions[k].find(g=>g.name===selected481))
 const head=['所见','诊断'].map((label,i)=>'<th scope="col">'+label+' · '+(groups[i]?groups[i].forms+' 种组合':'未达门槛')+'</th>').join('')
 function cell(n,i){
  if(!n)return '<td class="note">—</td>'
  const pct=(n*100/groups[i].forms).toFixed(1).replace(/\.0$/,'')
  return '<td><div class="meter481"><span>'+n+' 组</span><small>'+pct+'%</small></div><div class="track481"><i style="width:'+pct+'%"></i></div></td>'
 }
 function table(kind,label){
  const sets=groups.map(g=>new Map(g?.[kind]||[]))
  const terms=[...new Set(sets.flatMap(s=>[...s.keys()]))].filter(w=>w.toLowerCase().includes(filter))
  const max=t=>Math.max(...sets.map(s=>s.get(t)||0))
  terms.sort((a,b)=>max(b)-max(a)||a.localeCompare(b,'zh'))
  if(!terms.length)return ''
  return '<table class="paired481"><thead><tr><th scope="col">'+label+' · '+terms.length+' 项</th>'+head+'</tr></thead><tbody>'+
   terms.map(w=>'<tr><th scope="row">'+esc(w)+'</th>'+sets.map((s,i)=>cell(s.get(w),i)).join('')+'</tr>').join('')+'</tbody></table>'
 }
 target.innerHTML=(table('technical','技术术语')+table('phrases','常用表达'))||'<p class="space">'+(filter?'没有匹配的用语。':'本部位暂无达到门槛的用语。')+'</p>'
}
