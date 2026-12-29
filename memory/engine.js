// RadCheck 4.6. Only fixed IDs cross the clinical boundary.
const rc46 = (()=>{
 const schema='RadCheck-Memory-4.6';
 const topics={
  slots:'检查层号、HU、日期和模板待填项',
  repeat:'检查相邻重复词',
  bone:'检查可能残缺的骨名',
  mm:'尺寸写成 cm 时提醒核对单位偏好',
  level:'中文脊柱节段的书写格式',
  sequence:'长 T1、长 T2 的序列写法',
  layout:'多部位描述分段',
  comparison:'复查对照日期'
 };
 const ids=Object.keys(topics);
 function parse(p){
  if(!p||Object.keys(p).sort().join()!=='enabled,schema'||p.schema!==schema||
   !Array.isArray(p.enabled)||p.enabled.length>ids.length||new Set(p.enabled).size!==p.enabled.length||
   !p.enabled.every(x=>typeof x==='string'&&ids.includes(x)))throw Error('请选择 4.6 提醒包');
  return {schema,enabled:ids.filter(x=>p.enabled.includes(x))}
 }
 function matches(text){
  const found={};
  if(typeof text!=='string'||text.length>40000)return found;
  const slot=/(?:实际层数|前次?检查日期[）)]|前片日期[）)]|[男女]性改为|待填|_{3,}|[?？]{2,}|(?:IM|CT\s*值)[ ：:约]*[×Xx？?]{1,4}(?![a-z]))/i;
  if(slot.test(text))found.slots='有待填文字或模板说明，请核实后处理';
  if(/(信号|密度|积液|明显|少量|少许|未见|骨折|增生|结节|强化|异常)\s*\1/.test(text))found.repeat='相邻文字重复，请检查编辑处';
  if(/[左右]侧骨(?:远端|近端|中段)/.test(text))found.bone='“侧骨”后接位置，可能缺少骨名';
  if(/\d\s*(?:cm\b|厘米)/i.test(text))found.mm='含厘米尺寸，如需统一为 mm 请核对换算';
  if(/(?:颈|胸|腰)\s*(?:椎\s*)?[0-9一二三四五六七八九十]{1,2}\s*(?:[\/／、至-]|椎体|椎间)/.test(text))found.level='含中文节段，按需核对字母和编号格式';
  if(/长\s*T[12](?![0-9A-Z])/i.test(text))found.sequence='含长 T1 或长 T2，按需核对序列名称和信号写法';
  return found
 }
 function recall(f,d,p){
  let active;
  try{active=parse(p).enabled}catch{return []}
  if(!active.length||typeof f!=='string'||typeof d!=='string'||!f.trim()||!d.trim()||f.length+d.length>40000)return [];
  const a=matches(f),b=matches(d);
  if(!/[\r\n]/.test(f.trim())&&f.length>=75&&/肺|胸腔/.test(f)&&/肝|胆囊|胰腺|腹膜后/.test(f))a.layout='胸腹描述在同一段，按需分段';
  const all=f+'\n'+d;
  if(/较前|同前|与前(?:片|次)/.test(all)&&!/(?:\d{4}[-./年]\d{1,2}|[0-9]{1,2}月\d{1,2}日|\b(?:19|20)\d{6}\b)/.test(all)&&!a.slots&&!b.slots)
   (/(?:较前|同前|与前(?:片|次))/.test(d)?b:a).comparison='含前后比较，如有前片日期请核对';
  return active.filter(id=>a[id]||b[id]).map(id=>({id,field:a[id]&&b[id]?'两栏':a[id]?'所见':'诊断',message:a[id]||b[id]}))
 }
 function hints(f,d,p){return recall(f,d,p).map(x=>'个人记忆 · '+x.field+' · '+x.message)}
 return {schema,topics,ids,parse,matches,recall,hints}
})();
