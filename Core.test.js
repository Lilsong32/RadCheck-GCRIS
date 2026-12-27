const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const core=fs.readFileSync('Core.js','utf8')
const check=vm.runInNewContext(core+';combined')
const cases=[
['左肺上叶结节10mm。右肺下叶结节12mm','右肺下叶结节12mm；左肺上叶结节10mm',null],
['左肺上叶结节10mm。右肺下叶结节12mm','右肺下叶结节10mm；左肺上叶结节12mm',/尺寸/],
['左肺上叶结节10mm。右肺下叶结节12mm','右肺下叶结节1.2cm；左肺上叶结节1cm',null],
['双肺见磨玻离影','双肺改变',/错字/],
['未见明显异常','胫骨平台骨折',/未见异常|描述是否完整/],
['未见胸腔积液及气胸','左侧气胸',/气胸.*否定/],
['两肺纹理清晰，未见明显异常','左肺上叶腺癌',/描述是否完整/],
['未见明显异常','脑膜瘤',/脑膜瘤/],
['未见明显异常','未见脑膜瘤',null],
['未见胸腔积液','未见胸腔积液',null],
['左肺上叶磨玻璃结节','右肺腺癌',/侧别/],
['左肾窦内见强回声，后伴声影','左肾结石',/人工确认/],
['左肾内强回声伴声影','胆囊结石',/未匹配/],
['左侧气胸','右侧气胸',/侧别/],
['心影曾大','心影增大',/心影增大/],
['右侧胸水','左侧胸腔积液',/侧别/],
['右肾盂扩张','右肾积水',/人工确认/],
['左侧内囊出血','右侧内囊出血',/侧别/],
['未见明显异常','考虑脑膜瘤可能',null],
['左肺上叶磨玻璃结节','左肺上叶腺癌',/诊断依据/],
['右侧胸膜腔积气','左侧气胸',/侧别/],
['左丘脑梗塞','左丘脑梗死',null],
['左丘脑梗塞','右丘脑梗死',/侧别/],
['左上颌窦粘膜增厚','左上颌窦黏膜增厚',null],
['L2/3、L3/4椎间盘膨出','L2/3椎间盘膨出',/L3\/4/],
['L3/4、L4/5椎间盘突出','L2/3、L3/4、L4/5椎间盘突出',/L2\/3/],
['腰2-3椎间盘突出','L2/3椎间盘突出',null],
['L5/S1椎间盘膨出','L5-S1椎间盘突出',/同节段/],
['L2/3椎间盘未见突出','L2/3椎间盘突出',/否定/],
['C4/5、C5/6椎间盘突出','C4-5、C5-6椎间盘突出',null],
['腰椎形态正常','L2/3椎间盘突出',/L2\/3/],
['腰椎椎体边缘骨质增生','L2/3椎间盘突出',/L2\/3.*未匹配到该节段/],
['腰椎椎体边缘骨质增生。L2/3椎间盘突出','L2/3椎间盘突出',null],
['L2/3椎间盘突出','腰椎退变',/L2\/3/],
['左肾结石','右肾结石',/侧别/],
['左肺上叶结节','左肺下叶结节',/部位/],
['右肺结节12mm','右肺结节21mm',/尺寸/],
['右肺结节1.2cm','右肺结节12mm',null],
['左肾囊肿5mm','左肾囊肿5cm',/尺寸/],
['未见胸腔积液','胸腔积液',/否定|有无/],
['左肾结石','肝囊肿',/诊断未匹配/],
['性别：男。子宫形态正常','未见异常',/性别字段/],
['胆囊切除术后','胆囊形态正常',/切除史/],
['椎间盘突岀','腰椎退变',/错字/],
['双肺未见结节。右肺小结节','右肺小结节',/有无|同栏/],
['左侧膝关节积液','右膝关节积液',/侧别/],
['乙状结肠憩室','乙状结肠憩室',null],
['未见明显异常','未见明显异常',null],
['双肾结石','双肾结石',null],
['未见左侧胸腔积液','未见胸腔积液',null]]
for(const [a,b,expected] of cases){
 const messages=check({value:a},{value:b}).hits.map(h=>h.msg).join('|')
 if(expected?!expected.test(messages):messages!==''){console.error(a,b,messages);process.exitCode=1}
}
if(!process.exitCode)console.log('Core cases passed:',cases.length)
const stats=vm.runInNewContext(core.replace('const terms=','return [Object.keys(lex).length,Object.values(lex).flat().length,Object.keys(mistakes).length];const terms=')+';inspect({value:""},{value:""})')
console.log('sites, site-feature mappings, typo rules',stats)

for(const [a,b] of [['左肺上叶结节','右肺上叶结节'],['左肾盂扩张','左肾积水'],['右肾强回声伴声影','左肾结石']]){
 const issues=check({value:a},{value:b}).hits
 assert.equal(issues.length,1,a+JSON.stringify(issues.map(x=>x.msg)))
}
