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
// lexicon-v4:start
// Shared browser / desktop lexical layer. Compile literal terms, never source regexes.
function vocabulary(){
 if(vocabulary.cached)return vocabulary.cached
 const [terms,typos,edges]=[[["脑实质","ANAT","脑实质"],["大脑半球","ANAT","大脑半球"],["额叶","ANAT","额叶"],["顶叶","ANAT","顶叶"],["颞叶","ANAT","颞叶"],["枕叶","ANAT","枕叶"],["岛叶","ANAT","岛叶"],["基底节区","ANAT","基底节区"],["丘脑","ANAT","丘脑"],["视丘","ANAT","丘脑"],["内囊","ANAT","内囊"],["外囊","ANAT","外囊"],["放射冠","ANAT","放射冠"],["半卵圆中心","ANAT","半卵圆中心"],["小脑半球","ANAT","小脑半球"],["小脑蚓部","ANAT","小脑蚓部"],["脑干","ANAT","脑干"],["中脑","ANAT","中脑"],["脑桥","ANAT","脑桥"],["桥脑","ANAT","脑桥"],["延髓","ANAT","延髓"],["侧脑室","ANAT","侧脑室"],["第三脑室","ANAT","第三脑室"],["第四脑室","ANAT","第四脑室"],["蛛网膜下腔","ANAT","蛛网膜下腔"],["硬膜下","ANAT","硬膜下"],["硬膜外","ANAT","硬膜外"],["脑白质","ANAT","脑白质"],["海马","ANAT","海马"],["胼胝体","ANAT","胼胝体"],["垂体","ANAT","垂体"],["视神经","ANAT","视神经"],["听神经","ANAT","听神经"],["三叉神经","ANAT","三叉神经"],["面神经","ANAT","面神经"],["上颌窦","ANAT","上颌窦"],["筛窦","ANAT","筛窦"],["额窦","ANAT","额窦"],["蝶窦","ANAT","蝶窦"],["鼻腔","ANAT","鼻腔"],["鼻咽","ANAT","鼻咽"],["口咽","ANAT","口咽"],["喉","ANAT","喉"],["声带","ANAT","声带"],["腮腺","ANAT","腮腺"],["颌下腺","ANAT","颌下腺"],["舌下腺","ANAT","舌下腺"],["甲状腺","ANAT","甲状腺"],["甲状腺峡部","ANAT","甲状腺峡部"],["颈部淋巴结","ANAT","颈部淋巴结"],["颌下淋巴结","ANAT","颌下淋巴结"],["颈动脉","ANAT","颈动脉"],["颈内动脉","ANAT","颈内动脉"],["颈外动脉","ANAT","颈外动脉"],["椎动脉","ANAT","椎动脉"],["颈静脉","ANAT","颈静脉"],["眼眶","ANAT","眼眶"],["眼球","ANAT","眼球"],["颞下颌关节","ANAT","颞下颌关节"],["气管","ANAT","气管"],["主支气管","ANAT","主支气管"],["叶支气管","ANAT","叶支气管"],["段支气管","ANAT","段支气管"],["肺","ANAT","肺"],["肺上叶","ANAT","肺上叶"],["肺中叶","ANAT","肺中叶"],["肺下叶","ANAT","肺下叶"],["肺段","ANAT","肺段"],["肺门","ANAT","肺门"],["纵隔","ANAT","纵隔"],["纵隔淋巴结","ANAT","纵隔淋巴结"],["心包","ANAT","心包"],["心脏","ANAT","心脏"],["冠状动脉","ANAT","冠状动脉"],["主动脉","ANAT","主动脉"],["肺动脉","ANAT","肺动脉"],["上腔静脉","ANAT","上腔静脉"],["胸膜","ANAT","胸膜"],["胸腔","ANAT","胸腔"],["肋骨","ANAT","肋骨"],["胸骨","ANAT","胸骨"],["胸椎","ANAT","胸椎"],["乳腺","ANAT","乳腺"],["腋窝淋巴结","ANAT","腋窝淋巴结"],["食管","ANAT","食管"],["肝","ANAT","肝"],["肝左叶","ANAT","肝左叶"],["肝右叶","ANAT","肝右叶"],["尾状叶","ANAT","尾状叶"],["肝门","ANAT","肝门"],["胆囊","ANAT","胆囊"],["胆总管","ANAT","胆总管"],["肝内胆管","ANAT","肝内胆管"],["门静脉","ANAT","门静脉"],["肝静脉","ANAT","肝静脉"],["胰腺","ANAT","胰腺"],["脾","ANAT","脾"],["胃","ANAT","胃"],["十二指肠","ANAT","十二指肠"],["空肠","ANAT","空肠"],["回肠","ANAT","回肠"],["结肠","ANAT","结肠"],["乙状结肠","ANAT","乙状结肠"],["直肠","ANAT","直肠"],["阑尾","ANAT","阑尾"],["肠系膜","ANAT","肠系膜"],["腹膜后","ANAT","腹膜后"],["下腔静脉","ANAT","下腔静脉"],["肾上腺","ANAT","肾上腺"],["肾","ANAT","肾"],["肾盂","ANAT","肾盂"],["肾盏","ANAT","肾盏"],["肾窦","ANAT","肾窦"],["肾周","ANAT","肾周"],["输尿管","ANAT","输尿管"],["膀胱","ANAT","膀胱"],["前列腺","ANAT","前列腺"],["精囊腺","ANAT","精囊腺"],["睾丸","ANAT","睾丸"],["子宫","ANAT","子宫"],["宫颈","ANAT","宫颈"],["宫腔","ANAT","宫腔"],["内膜","ANAT","内膜"],["肌层","ANAT","肌层"],["卵巢","ANAT","卵巢"],["输卵管","ANAT","输卵管"],["附件区","ANAT","附件区"],["阴道","ANAT","阴道"],["盆壁","ANAT","盆壁"],["腹股沟","ANAT","腹股沟"],["疝囊","ANAT","疝囊"],["颅骨","ANAT","颅骨"],["颈椎","ANAT","颈椎"],["腰椎","ANAT","腰椎"],["骶骨","ANAT","骶骨"],["尾骨","ANAT","尾骨"],["椎体","ANAT","椎体"],["椎弓","ANAT","椎弓"],["椎管","ANAT","椎管"],["椎间盘","ANAT","椎间盘"],["棘突","ANAT","棘突"],["骨盆","ANAT","骨盆"],["髂骨","ANAT","髂骨"],["骶髂关节","ANAT","骶髂关节"],["髋关节","ANAT","髋关节"],["股骨头","ANAT","股骨头"],["股骨颈","ANAT","股骨颈"],["股骨干","ANAT","股骨干"],["膝关节","ANAT","膝关节"],["髌骨","ANAT","髌骨"],["半月板","ANAT","半月板"],["交叉韧带","ANAT","交叉韧带"],["侧副韧带","ANAT","侧副韧带"],["胫腓骨","ANAT","胫腓骨"],["踝关节","ANAT","踝关节"],["距骨","ANAT","距骨"],["跟骨","ANAT","跟骨"],["足舟骨","ANAT","足舟骨"],["肩关节","ANAT","肩关节"],["肩锁关节","ANAT","肩锁关节"],["肱骨","ANAT","肱骨"],["肘关节","ANAT","肘关节"],["桡骨","ANAT","桡骨"],["尺骨","ANAT","尺骨"],["腕关节","ANAT","腕关节"],["掌骨","ANAT","掌骨"],["指骨","ANAT","指骨"],["锁骨","ANAT","锁骨"],["肩胛骨","ANAT","肩胛骨"],["肌腱","ANAT","肌腱"],["韧带","ANAT","韧带"],["关节腔","ANAT","关节腔"],["软组织","ANAT","软组织"],["肌肉","ANAT","肌肉"],["脂肪间隙","ANAT","脂肪间隙"],["脑","ANAT","脑"],["脑室系统","ANAT","脑室系统"],["脑膜","ANAT","脑膜"],["神经","ANAT","神经"],["脊髓","ANAT","脊髓"],["鼻窦","ANAT","鼻窦"],["鼻部","ANAT","鼻部"],["咽部","ANAT","咽部"],["唾液腺","ANAT","唾液腺"],["颈部","ANAT","颈部"],["淋巴结","ANAT","淋巴结"],["血管","ANAT","血管"],["大血管","ANAT","大血管"],["肝血管","ANAT","肝血管"],["眼部","ANAT","眼部"],["关节","ANAT","关节"],["骨骼","ANAT","骨骼"],["脊柱","ANAT","脊柱"],["骨关节","ANAT","骨关节"],["股骨","ANAT","股骨"],["手部","ANAT","手部"],["足部","ANAT","足部"],["骨髓","ANAT","骨髓"],["气道","ANAT","气道"],["胸部","ANAT","胸部"],["腹部","ANAT","腹部"],["腹腔","ANAT","腹腔"],["腹壁","ANAT","腹壁"],["盆腔","ANAT","盆腔"],["消化","ANAT","消化"],["肠管","ANAT","肠管"],["胆道","ANAT","胆道"],["胆囊周围","ANAT","胆囊周围"],["胰","ANAT","胰"],["呼吸系统","ANAT","呼吸系统"],["泌尿","ANAT","泌尿"],["循环","ANAT","循环"],["女性生殖","ANAT","女性生殖"],["内分泌","ANAT","内分泌"],["耳鼻喉","ANAT","耳鼻喉"],["皮肤","ANAT","皮肤"],["多部位","ANAT","多部位"],["结节","SIGN","结节"],["肺结节","SIGN","肺结节"],["磨玻璃结节","SIGN","磨玻璃结节"],["实性结节","SIGN","实性结节"],["肿块","SIGN","肿块"],["团块","SIGN","团块"],["占位","SIGN","占位"],["囊肿","SIGN","囊肿"],["息肉","SIGN","息肉"],["结石","SIGN","结石"],["钙化灶","SIGN","钙化灶"],["积液","SIGN","积液"],["胸腔积液","SIGN","胸腔积液"],["胸水","SIGN","胸腔积液"],["胸膜腔积液","SIGN","胸腔积液"],["心包积液","SIGN","心包积液"],["腹腔积液","SIGN","腹腔积液"],["盆腔积液","SIGN","盆腔积液"],["假性囊肿","SIGN","假性囊肿"],["气胸","SIGN","气胸"],["胸膜腔积气","SIGN","气胸"],["皮下气肿","SIGN","皮下气肿"],["气腹","SIGN","气腹"],["气液平","SIGN","气液平"],["胸膜增厚","SIGN","胸膜增厚"],["支气管扩张","SIGN","支气管扩张"],["肺不张","SIGN","肺不张"],["实变","SIGN","实变"],["磨玻璃影","SIGN","磨玻璃影"],["斑片影","SIGN","斑片影"],["条索影","SIGN","条索影"],["网状影","SIGN","网状影"],["蜂窝影","SIGN","蜂窝影"],["空洞","SIGN","空洞"],["空腔","SIGN","空腔"],["结节样强化","SIGN","结节样强化"],["环形强化","SIGN","环形强化"],["不均匀强化","SIGN","不均匀强化"],["渐进性强化","SIGN","渐进性强化"],["低密度灶","SIGN","低密度灶"],["高密度影","SIGN","高密度影"],["等密度","SIGN","等密度"],["混杂密度","SIGN","混杂密度"],["低回声","SIGN","低回声"],["高回声","SIGN","高回声"],["无回声","SIGN","无回声"],["混合回声","SIGN","混合回声"],["T1WI高信号","SIGN","T1WI高信号"],["T2WI高信号","SIGN","T2WI高信号"],["弥散受限","SIGN","弥散受限"],["水肿","SIGN","水肿"],["出血","SIGN","出血"],["血肿","SIGN","血肿"],["软化灶","SIGN","软化灶"],["缺血灶","SIGN","缺血灶"],["梗死灶","SIGN","梗死灶"],["脱髓鞘","SIGN","脱髓鞘"],["脑萎缩","SIGN","脑萎缩"],["脑积水","SIGN","脑积水"],["中线移位","SIGN","中线移位"],["脑疝","SIGN","脑疝"],["椎间盘膨出","SIGN","椎间盘膨出"],["椎间盘突出","SIGN","椎间盘突出"],["椎间盘脱出","SIGN","椎间盘脱出"],["椎管狭窄","SIGN","椎管狭窄"],["骨质增生","SIGN","骨质增生"],["骨质破坏","SIGN","骨质破坏"],["骨折","SIGN","骨折"],["骨不连","SIGN","骨不连"],["骨膜反应","SIGN","骨膜反应"],["骨髓水肿","SIGN","骨髓水肿"],["关节积液","SIGN","关节积液"],["关节腔积液","SIGN","关节积液"],["关节内积液","SIGN","关节积液"],["滑膜增厚","SIGN","滑膜增厚"],["关节间隙狭窄","SIGN","关节间隙狭窄"],["半月板撕裂","SIGN","半月板撕裂"],["韧带损伤","SIGN","韧带损伤"],["肌腱损伤","SIGN","肌腱损伤"],["淋巴结增大","SIGN","淋巴结增大"],["淋巴结钙化","SIGN","淋巴结钙化"],["胆管扩张","SIGN","胆管扩张"],["肾盂扩张","SIGN","肾盂扩张"],["输尿管扩张","SIGN","输尿管扩张"],["膀胱壁增厚","SIGN","膀胱壁增厚"],["前列腺增大","SIGN","前列腺增大"],["子宫增大","SIGN","子宫增大"],["内膜增厚","SIGN","内膜增厚"],["卵巢囊肿","SIGN","卵巢囊肿"],["附件区包块","SIGN","附件区包块"],["肠壁增厚","SIGN","肠壁增厚"],["肠梗阻","SIGN","肠梗阻"],["憩室","SIGN","憩室"],["龛影","SIGN","龛影"],["肺气肿","SIGN","肺气肿"],["肺大疱","SIGN","肺大疱"],["支气管充气征","SIGN","支气管充气征"],["树芽征","SIGN","树芽征"],["晕征","SIGN","晕征"],["反晕征","SIGN","反晕征"],["分叶","SIGN","分叶"],["毛刺","SIGN","毛刺"],["胸膜凹陷","SIGN","胸膜凹陷"],["血管集束","SIGN","血管集束"],["空泡征","SIGN","空泡征"],["支气管截断","SIGN","支气管截断"],["条状强化","SIGN","条状强化"],["动脉期强化","SIGN","动脉期强化"],["廓清","SIGN","廓清"],["斑点状钙化","SIGN","斑点状钙化"],["蛋壳样钙化","SIGN","蛋壳样钙化"],["液液平","SIGN","液液平"],["假包膜","SIGN","假包膜"],["角化灶","SIGN","角化灶"],["肺炎","DISEASE","肺炎"],["病毒性肺炎","DISEASE","病毒性肺炎"],["肺结核","DISEASE","肺结核"],["肺真菌病","DISEASE","肺真菌病"],["肺脓肿","DISEASE","肺脓肿"],["肺腺癌","DISEASE","肺腺癌"],["肺鳞癌","DISEASE","肺鳞癌"],["小细胞肺癌","DISEASE","小细胞肺癌"],["肺转移瘤","DISEASE","肺转移瘤"],["肺结节病","DISEASE","肺结节病"],["尘肺","DISEASE","尘肺"],["间质性肺病","DISEASE","间质性肺病"],["肺栓塞","DISEASE","肺栓塞"],["肺水肿","DISEASE","肺水肿"],["慢性阻塞性肺疾病","DISEASE","慢性阻塞性肺疾病"],["肺大疱破裂","DISEASE","肺大疱破裂"],["胸膜炎","DISEASE","胸膜炎"],["纵隔肿瘤","DISEASE","纵隔肿瘤"],["胸腺瘤","DISEASE","胸腺瘤"],["淋巴瘤","DISEASE","淋巴瘤"],["淋巴结转移","DISEASE","淋巴结转移"],["冠状动脉粥样硬化","DISEASE","冠状动脉粥样硬化"],["心肌梗死","DISEASE","心肌梗死"],["心包积液","DISEASE","心包积液"],["主动脉瘤","DISEASE","主动脉瘤"],["主动脉夹层","DISEASE","主动脉夹层"],["脑梗死","DISEASE","脑梗死"],["脑梗塞","DISEASE","脑梗死"],["脑出血","DISEASE","脑出血"],["蛛网膜下腔出血","DISEASE","蛛网膜下腔出血"],["脑动脉瘤","DISEASE","脑动脉瘤"],["脑血管狭窄","DISEASE","脑血管狭窄"],["脑白质病变","DISEASE","脑白质病变"],["脑萎缩","DISEASE","脑萎缩"],["脑积水","DISEASE","脑积水"],["颅内占位","DISEASE","颅内占位"],["脑膜瘤","DISEASE","脑膜瘤"],["胶质瘤","DISEASE","胶质瘤"],["脑转移瘤","DISEASE","脑转移瘤"],["垂体瘤","DISEASE","垂体瘤"],["听神经瘤","DISEASE","听神经瘤"],["鼻窦炎","DISEASE","鼻窦炎"],["鼻息肉","DISEASE","鼻息肉"],["乳突炎","DISEASE","乳突炎"],["腺样体肥大","DISEASE","腺样体肥大"],["甲状腺结节","DISEASE","甲状腺结节"],["甲状腺癌","DISEASE","甲状腺癌"],["桥本甲状腺炎","DISEASE","桥本甲状腺炎"],["腮腺肿瘤","DISEASE","腮腺肿瘤"],["颌下腺炎","DISEASE","颌下腺炎"],["颈部淋巴结炎","DISEASE","颈部淋巴结炎"],["骨关节炎","DISEASE","骨关节炎"],["类风湿关节炎","DISEASE","类风湿关节炎"],["强直性脊柱炎","DISEASE","强直性脊柱炎"],["骶髂关节炎","DISEASE","骶髂关节炎"],["腰椎间盘突出症","DISEASE","腰椎间盘突出症"],["腰椎管狭窄症","DISEASE","腰椎管狭窄症"],["脊柱退行性变","DISEASE","脊柱退行性变"],["脊柱侧弯","DISEASE","脊柱侧弯"],["骨质疏松","DISEASE","骨质疏松"],["骨肿瘤","DISEASE","骨肿瘤"],["骨转移瘤","DISEASE","骨转移瘤"],["骨髓炎","DISEASE","骨髓炎"],["股骨头坏死","DISEASE","股骨头坏死"],["半月板损伤","DISEASE","半月板损伤"],["交叉韧带损伤","DISEASE","交叉韧带损伤"],["肩袖损伤","DISEASE","肩袖损伤"],["腱鞘炎","DISEASE","腱鞘炎"],["脂肪肝","DISEASE","脂肪肝"],["肝硬化","DISEASE","肝硬化"],["肝囊肿","DISEASE","肝囊肿"],["肝血管瘤","DISEASE","肝血管瘤"],["肝癌","DISEASE","肝癌"],["肝转移瘤","DISEASE","肝转移瘤"],["胆囊结石","DISEASE","胆囊结石"],["胆囊炎","DISEASE","胆囊炎"],["胆囊息肉","DISEASE","胆囊息肉"],["胆管结石","DISEASE","胆管结石"],["胆道梗阻","DISEASE","胆道梗阻"],["胰腺炎","DISEASE","胰腺炎"],["胰腺癌","DISEASE","胰腺癌"],["胰腺囊肿","DISEASE","胰腺囊肿"],["脾大","DISEASE","脾大"],["脾梗死","DISEASE","脾梗死"],["食管癌","DISEASE","食管癌"],["胃癌","DISEASE","胃癌"],["结直肠癌","DISEASE","结直肠癌"],["肠梗阻","DISEASE","肠梗阻"],["阑尾炎","DISEASE","阑尾炎"],["憩室炎","DISEASE","憩室炎"],["腹股沟疝","DISEASE","腹股沟疝"],["腹膜转移","DISEASE","腹膜转移"],["肾结石","DISEASE","肾结石"],["肾盂结石","DISEASE","肾结石"],["肾盏结石","DISEASE","肾结石"],["肾内结石","DISEASE","肾结石"],["肾囊肿","DISEASE","肾囊肿"],["肾积水","DISEASE","肾积水"],["肾盂积水","DISEASE","肾积水"],["肾癌","DISEASE","肾癌"],["肾盂癌","DISEASE","肾盂癌"],["肾错构瘤","DISEASE","肾错构瘤"],["肾萎缩","DISEASE","肾萎缩"],["输尿管结石","DISEASE","输尿管结石"],["膀胱结石","DISEASE","膀胱结石"],["膀胱炎","DISEASE","膀胱炎"],["膀胱癌","DISEASE","膀胱癌"],["前列腺增生","DISEASE","前列腺增生"],["前列腺癌","DISEASE","前列腺癌"],["子宫肌瘤","DISEASE","子宫肌瘤"],["子宫腺肌病","DISEASE","子宫腺肌病"],["子宫内膜癌","DISEASE","子宫内膜癌"],["宫颈癌","DISEASE","宫颈癌"],["卵巢囊肿","DISEASE","卵巢囊肿"],["卵巢肿瘤","DISEASE","卵巢肿瘤"],["异位妊娠","DISEASE","异位妊娠"],["盆腔炎","DISEASE","盆腔炎"],["乳腺增生","DISEASE","乳腺增生"],["乳腺纤维腺瘤","DISEASE","乳腺纤维腺瘤"],["乳腺癌","DISEASE","乳腺癌"],["乳腺炎","DISEASE","乳腺炎"],["鞘膜积液","DISEASE","鞘膜积液"],["附睾炎","DISEASE","附睾炎"],["肿瘤","TERM","肿瘤"],["炎症","TERM","炎症"],["脓肿","TERM","脓肿"],["感染","TERM","感染"],["职业性","TERM","职业性"],["外科","TERM","外科"],["血管瘤","TERM","血管瘤"],["肺癌","TERM","肺癌"],["纤维化","TERM","纤维化"],["增生","TERM","增生"],["腺瘤","TERM","腺瘤"],["转移瘤","TERM","转移瘤"],["扩张","TERM","扩张"],["狭窄","TERM","狭窄"],["闭塞","TERM","闭塞"],["积水","TERM","积水"],["膨出","TERM","膨出"],["突出","TERM","突出"],["脱出","TERM","脱出"],["不张","TERM","不张"],["退行性变","TERM","退行性变"],["骨转移","TERM","骨转移"],["冠脉钙化","TERM","冠脉钙化"],["内膜片","TERM","内膜片"],["瘤样扩张","TERM","瘤样扩张"],["快进快出","TERM","快进快出"],["胆囊壁增厚","TERM","胆囊壁增厚"],["强回声伴声影","TERM","强回声伴声影"],["膀胱壁增厚","TERM","膀胱壁增厚"],["肌层回声不均","TERM","肌层回声不均"],["肌层低回声团","TERM","肌层低回声团"],["附件区囊实性包块","TERM","附件区囊实性包块"],["半月板信号增高","TERM","半月板信号增高"],["股骨头塌陷","TERM","股骨头塌陷"],["骶髂关节面侵蚀","TERM","骶髂关节面侵蚀"],["脑沟增宽","TERM","脑沟增宽"],["厚壁空洞","TERM","厚壁空洞"],["肺纤维灶","TERM","肺纤维灶"],["肺上叶尖后段","ANAT","肺上叶尖后段"],["肺上叶前段","ANAT","肺上叶前段"],["肺下叶背段","ANAT","肺下叶背段"],["肺下叶基底段","ANAT","肺下叶基底段"],["右肺中叶内侧段","ANAT","右肺中叶内侧段"],["右肺中叶外侧段","ANAT","右肺中叶外侧段"],["肝S2段","ANAT","肝S2段"],["肝S3段","ANAT","肝S3段"],["肝S4段","ANAT","肝S4段"],["肝S5段","ANAT","肝S5段"],["肝S6段","ANAT","肝S6段"],["肝S7段","ANAT","肝S7段"],["肝S8段","ANAT","肝S8段"],["肾上极","ANAT","肾上极"],["肾下极","ANAT","肾下极"],["肾实质","ANAT","肾实质"],["输尿管上段","ANAT","输尿管上段"],["输尿管中段","ANAT","输尿管中段"],["输尿管下段","ANAT","输尿管下段"],["膀胱三角区","ANAT","膀胱三角区"],["膀胱颈","ANAT","膀胱颈"],["前列腺移行带","ANAT","前列腺移行带"],["前列腺外周带","ANAT","前列腺外周带"],["精囊","ANAT","精囊"],["子宫体","ANAT","子宫体"],["子宫颈","ANAT","子宫颈"],["子宫内膜","ANAT","子宫内膜"],["子宫肌壁","ANAT","子宫肌壁"],["乳腺外上象限","ANAT","乳腺外上象限"],["乳腺内上象限","ANAT","乳腺内上象限"],["乳腺外下象限","ANAT","乳腺外下象限"],["乳腺内下象限","ANAT","乳腺内下象限"],["乳腺乳晕区","ANAT","乳腺乳晕区"],["鼻中隔","ANAT","鼻中隔"],["鼻甲","ANAT","鼻甲"],["会厌","ANAT","会厌"],["梨状窝","ANAT","梨状窝"],["声门上区","ANAT","声门上区"],["声门区","ANAT","声门区"],["甲状腺左叶","ANAT","甲状腺左叶"],["甲状腺右叶","ANAT","甲状腺右叶"],["甲状腺锥状叶","ANAT","甲状腺锥状叶"],["腮腺浅叶","ANAT","腮腺浅叶"],["腮腺深叶","ANAT","腮腺深叶"],["下颌骨","ANAT","下颌骨"],["颧骨","ANAT","颧骨"],["中耳","ANAT","中耳"],["乳突","ANAT","乳突"],["鞍区","ANAT","鞍区"],["松果体","ANAT","松果体"],["脉络丛","ANAT","脉络丛"],["大脑脚","ANAT","大脑脚"],["小脑扁桃体","ANAT","小脑扁桃体"],["脊髓圆锥","ANAT","脊髓圆锥"],["马尾","ANAT","马尾"],["硬脊膜囊","ANAT","硬脊膜囊"],["腰大肌","ANAT","腰大肌"],["竖脊肌","ANAT","竖脊肌"],["髋臼","ANAT","髋臼"],["半月板前角","ANAT","半月板前角"],["半月板后角","ANAT","半月板后角"],["前交叉韧带","ANAT","前交叉韧带"],["后交叉韧带","ANAT","后交叉韧带"],["跟腱","ANAT","跟腱"],["腕骨","ANAT","腕骨"],["胸锁关节","ANAT","胸锁关节"],["膈肌","ANAT","膈肌"],["心脏瓣膜","ANAT","心脏瓣膜"],["支气管壁增厚","SIGN","支气管壁增厚"],["肺纹理紊乱","SIGN","肺纹理紊乱"],["肺门增大","SIGN","肺门增大"],["小叶间隔增厚","SIGN","小叶间隔增厚"],["牵拉性支气管扩张","SIGN","牵拉性支气管扩张"],["支气管血管束增粗","SIGN","支气管血管束增粗"],["瘢痕","SIGN","瘢痕"],["门静脉增宽","SIGN","门静脉增宽"],["食管胃底静脉曲张","SIGN","食管胃底静脉曲张"],["脾静脉增宽","SIGN","脾静脉增宽"],["肝表面不光整","SIGN","肝表面不光整"],["肝内胆管扩张","SIGN","肝内胆管扩张"],["胆囊壁毛糙","SIGN","胆囊壁毛糙"],["胆囊增大","SIGN","胆囊增大"],["胆总管增宽","SIGN","胆总管增宽"],["胰管扩张","SIGN","胰管扩张"],["胰腺钙化","SIGN","胰腺钙化"],["胰腺萎缩","SIGN","胰腺萎缩"],["双轨征","SIGN","双轨征"],["肠壁积气","SIGN","肠壁积气"],["腹膜后淋巴结增大","SIGN","腹膜后淋巴结增大"],["肠系膜淋巴结增大","SIGN","肠系膜淋巴结增大"],["肾周渗出","SIGN","肾周渗出"],["肾皮质变薄","SIGN","肾皮质变薄"],["膀胱小梁化","SIGN","膀胱小梁化"],["前列腺钙化","SIGN","前列腺钙化"],["宫腔积液","SIGN","宫腔积液"],["宫颈增大","SIGN","宫颈增大"],["宫颈纳囊","SIGN","宫颈纳囊"],["卵巢增大","SIGN","卵巢增大"],["乳腺肿块","SIGN","乳腺肿块"],["乳腺钙化","SIGN","乳腺钙化"],["腋窝淋巴结增大","SIGN","腋窝淋巴结增大"],["甲状腺弥漫性肿大","SIGN","甲状腺弥漫性肿大"],["甲状腺钙化","SIGN","甲状腺钙化"],["上颌窦黏膜增厚","SIGN","上颌窦黏膜增厚"],["鼻甲肥大","SIGN","鼻甲肥大"],["腺样体增大","SIGN","腺样体增大"],["乳突气房积液","SIGN","乳突气房积液"],["中耳积液","SIGN","中耳积液"],["扁桃体增大","SIGN","扁桃体增大"],["硬膜下高密度影","SIGN","硬膜下高密度影"],["硬膜外高密度影","SIGN","硬膜外高密度影"],["蛛网膜下腔高密度影","SIGN","蛛网膜下腔高密度影"],["脑室扩大","SIGN","脑室扩大"],["脑沟变浅","SIGN","脑沟变浅"],["颅内钙化灶","SIGN","颅内钙化灶"],["脊髓受压","SIGN","脊髓受压"],["椎体变扁","SIGN","椎体变扁"],["椎体楔形变","SIGN","椎体楔形变"],["椎体滑脱","SIGN","椎体滑脱"],["黄韧带肥厚","SIGN","黄韧带肥厚"],["关节面硬化","SIGN","关节面硬化"],["关节间隙增宽","SIGN","关节间隙增宽"],["骨赘形成","SIGN","骨赘形成"],["骨皮质中断","SIGN","骨皮质中断"],["骨皮质皱褶","SIGN","骨皮质皱褶"],["金属伪影","SIGN","金属伪影"],["T1WI低信号","SIGN","T1WI低信号"],["T2WI低信号","SIGN","T2WI低信号"],["浸润","SIGN","浸润"],["胸膜增厚粘连","SIGN","胸膜增厚粘连"],["支气管炎","DISEASE","支气管炎"],["慢性胰腺炎","DISEASE","慢性胰腺炎"],["肝内胆管结石","DISEASE","肝内胆管结石"],["胆囊腺肌症","DISEASE","胆囊腺肌症"],["胆囊癌","DISEASE","胆囊癌"],["胆管癌","DISEASE","胆管癌"],["脾囊肿","DISEASE","脾囊肿"],["脾破裂","DISEASE","脾破裂"],["肾盂肾炎","DISEASE","肾盂肾炎"],["肾结核","DISEASE","肾结核"],["肾挫伤","DISEASE","肾挫伤"],["输尿管狭窄","DISEASE","输尿管狭窄"],["膀胱憩室","DISEASE","膀胱憩室"],["肾上腺腺瘤","DISEASE","肾上腺腺瘤"],["肾上腺增生","DISEASE","肾上腺增生"],["精索静脉曲张","DISEASE","精索静脉曲张"],["子宫内膜息肉","DISEASE","子宫内膜息肉"],["子宫内膜增生","DISEASE","子宫内膜增生"],["卵巢畸胎瘤","DISEASE","卵巢畸胎瘤"],["宫颈囊肿","DISEASE","宫颈囊肿"],["亚急性甲状腺炎","DISEASE","亚急性甲状腺炎"],["鼻咽癌","DISEASE","鼻咽癌"],["腮腺炎","DISEASE","腮腺炎"],["扁桃体炎","DISEASE","扁桃体炎"],["中耳炎","DISEASE","中耳炎"],["食管裂孔疝","DISEASE","食管裂孔疝"],["胃溃疡","DISEASE","胃溃疡"],["结肠炎","DISEASE","结肠炎"],["肠套叠","DISEASE","肠套叠"],["肠穿孔","DISEASE","肠穿孔"],["腹膜炎","DISEASE","腹膜炎"],["腹腔脓肿","DISEASE","腹腔脓肿"],["硬膜下血肿","DISEASE","硬膜下血肿"],["硬膜外血肿","DISEASE","硬膜外血肿"],["脑挫裂伤","DISEASE","脑挫裂伤"],["脑水肿","DISEASE","脑水肿"],["骨髓瘤","DISEASE","骨髓瘤"],["淋巴结结核","DISEASE","淋巴结结核"],["胸腺增生","DISEASE","胸腺增生"],["纵隔气肿","DISEASE","纵隔气肿"],["心包炎","DISEASE","心包炎"],["心包囊肿","DISEASE","心包囊肿"],["支气管囊肿","DISEASE","支气管囊肿"],["肺错构瘤","DISEASE","肺错构瘤"],["肺炎性假瘤","DISEASE","肺炎性假瘤"],["结核性胸膜炎","DISEASE","结核性胸膜炎"],["胫骨平台骨折","DISEASE","胫骨平台骨折"],["颈椎病","DISEASE","颈椎病"],["腰椎滑脱","DISEASE","腰椎滑脱"],["膝关节退行性变","DISEASE","膝关节退行性变"],["骨软骨瘤","DISEASE","骨软骨瘤"],["硬膜下积液","DISEASE","硬膜下积液"],["脑膜炎","DISEASE","脑膜炎"],["边界清晰","STYLE","边界清晰"],["边界不清","STYLE","边界不清"],["边界模糊","STYLE","边界模糊"],["边界光整","STYLE","边界光整"],["边缘光滑","STYLE","边缘光滑"],["边缘毛糙","STYLE","边缘毛糙"],["界限清楚","STYLE","界限清楚"],["界限不清","STYLE","界限不清"],["类圆形","STYLE","类圆形"],["椭圆形","STYLE","椭圆形"],["圆形","STYLE","圆形"],["分叶状","STYLE","分叶状"],["不规则形","STYLE","不规则形"],["形态饱满","STYLE","形态饱满"],["形态变扁","STYLE","形态变扁"],["磨玻璃密度","STYLE","磨玻璃密度"],["实性密度","STYLE","实性密度"],["混杂密度影","STYLE","混杂密度影"],["水样密度","STYLE","水样密度"],["脂肪密度","STYLE","脂肪密度"],["钙化密度","STYLE","钙化密度"],["低密度","STYLE","低密度"],["高密度","STYLE","高密度"],["均匀强化","STYLE","均匀强化"],["边缘强化","STYLE","边缘强化"],["分隔强化","STYLE","分隔强化"],["渐进性延迟强化","STYLE","渐进性延迟强化"],["强化程度减低","STYLE","强化程度减低"],["强回声","STYLE","强回声"],["等回声","STYLE","等回声"],["点状强回声","STYLE","点状强回声"],["等信号","STYLE","等信号"],["信号均匀","STYLE","信号均匀"],["信号不均匀","STYLE","信号不均匀"],["信号混杂","STYLE","信号混杂"],["散在","STYLE","散在"],["弥漫","STYLE","弥漫"],["弥漫性","STYLE","弥漫性"],["局限性","STYLE","局限性"],["单发结节","STYLE","单发结节"],["多发结节","STYLE","多发结节"],["多发斑片影","STYLE","多发斑片影"],["大小约","STYLE","大小约"],["直径约","STYLE","直径约"],["长径约","STYLE","长径约"],["范围约","STYLE","范围约"],["大小不等","STYLE","大小不等"],["体积增大","STYLE","体积增大"],["内见分隔","STYLE","内见分隔"],["可见分隔","STYLE","可见分隔"],["内见液化坏死","STYLE","内见液化坏死"],["中心坏死","STYLE","中心坏死"],["内见气体","STYLE","内见气体"],["包膜完整","STYLE","包膜完整"],["包膜不完整","STYLE","包膜不完整"],["点状钙化","STYLE","点状钙化"],["粗大钙化","STYLE","粗大钙化"],["弧形钙化","STYLE","弧形钙化"],["斑片状钙化","STYLE","斑片状钙化"],["稳定","STYLE","稳定"],["表浅","STYLE","表浅"],["深部","STYLE","深部"],["沿支气管分布","STYLE","沿支气管分布"],["胸膜下分布","STYLE","胸膜下分布"],["阴性","STYLE","阴性"],["阳性","STYLE","阳性"],["未见异常","STYLE","未见异常"],["未见明显异常","STYLE","未见明显异常"],["未见明确异常","STYLE","未见明确异常"],["未见异常密度影","STYLE","未见异常密度影"],["未见明显异常密度影","STYLE","未见明显异常密度影"],["未见明显病变","STYLE","未见明显病变"],["影像表现未见明显异常","STYLE","影像表现未见明显异常"],["大致正常","STYLE","大致正常"],["基本正常","STYLE","基本正常"],["未见明显异常改变","STYLE","未见明显异常改变"],["余无特殊","STYLE","余无特殊"],["余未见明显异常","STYLE","余未见明显异常"],["余无异常","STYLE","余无异常"],["其余未见异常","STYLE","其余未见异常"],["余无著变","STYLE","余无著变"],["形态正常","STYLE","形态正常"],["大小正常","STYLE","大小正常"],["位置正常","STYLE","位置正常"],["显示清晰","STYLE","显示清晰"],["走行自然","STYLE","走行自然"],["未见明显扩大","STYLE","未见明显扩大"],["形态显示可","STYLE","形态显示可"],["第一","STYLE","第一"],["第二","STYLE","第二"],["第三","STYLE","第三"],["第四","STYLE","第四"],["第五","STYLE","第五"],["其一","STYLE","其一"],["其二","STYLE","其二"],["前者","STYLE","前者"],["后者","STYLE","后者"],["较大者","STYLE","较大者"],["较小者","STYLE","较小者"],["最大者","STYLE","最大者"],["最小者","STYLE","最小者"],["探及","STYLE","探及"],["显示","STYLE","显示"],["所示","STYLE","所示"],["表现为","STYLE","表现为"],["支持","STYLE","支持"],["考虑","STYLE","考虑"],["随诊","STYLE","随诊"],["对比","STYLE","对比"],["正常","STYLE","正常"],["肠管扩张","SIGN","肠管扩张"],["胃壁增厚","SIGN","胃壁增厚"],["肠系膜脂肪密度增高","SIGN","肠系膜脂肪密度增高"],["肾周筋膜增厚","SIGN","肾周筋膜增厚"],["肾实质变薄","SIGN","肾实质变薄"],["精囊腺增大","SIGN","精囊腺增大"],["主动脉钙化","SIGN","主动脉钙化"],["下腔静脉增宽","SIGN","下腔静脉增宽"],["肝静脉增宽","SIGN","肝静脉增宽"],["肝大","SIGN","肝大"],["门静脉积气","SIGN","门静脉积气"],["腹主动脉瘤样扩张","SIGN","腹主动脉瘤样扩张"],["肝内胆管积气","SIGN","肝内胆管积气"],["肺内结节","SIGN","肺内结节"],["双肺多发结节","SIGN","双肺多发结节"],["粟粒样结节","SIGN","粟粒样结节"],["纵隔淋巴结增大","SIGN","纵隔淋巴结增大"],["肺门淋巴结增大","SIGN","肺门淋巴结增大"],["上颌窦积液","SIGN","上颌窦积液"],["鼻中隔偏曲","SIGN","鼻中隔偏曲"],["颌下淋巴结增大","SIGN","颌下淋巴结增大"],["腮腺肿大","SIGN","腮腺肿大"],["乳头内陷","SIGN","乳头内陷"],["皮肤增厚","SIGN","皮肤增厚"],["脑软化","SIGN","脑软化"],["骶髂关节面硬化","SIGN","骶髂关节面硬化"],["关节面下囊变","SIGN","关节面下囊变"],["椎体终板炎","SIGN","椎体终板炎"],["椎间隙变窄","SIGN","椎间隙变窄"],["椎体血管瘤","SIGN","椎体血管瘤"],["肋骨骨皮质中断","SIGN","肋骨骨皮质中断"],["锁骨骨皮质中断","SIGN","锁骨骨皮质中断"],["腕骨骨质不连续","SIGN","腕骨骨质不连续"],["距骨骨髓水肿","SIGN","距骨骨髓水肿"],["跟腱增粗","SIGN","跟腱增粗"],["肩袖肌腱信号增高","SIGN","肩袖肌腱信号增高"],["关节囊积液","SIGN","关节囊积液"],["消化道穿孔","DISEASE","消化道穿孔"],["肠缺血","DISEASE","肠缺血"],["心力衰竭","DISEASE","心力衰竭"],["动脉粥样硬化","DISEASE","动脉粥样硬化"],["淋巴结炎","DISEASE","淋巴结炎"],["脑脓肿","DISEASE","脑脓肿"],["精囊炎","DISEASE","精囊炎"],["脂膜炎","DISEASE","脂膜炎"],["间皮瘤","DISEASE","间皮瘤"],["慢性前列腺炎","DISEASE","慢性前列腺炎"],["慢性宫颈炎","DISEASE","慢性宫颈炎"],["慢性肾盂肾炎","DISEASE","慢性肾盂肾炎"],["椎间盘退变","DISEASE","椎间盘退变"],["肩周炎","DISEASE","肩周炎"],["跟腱炎","DISEASE","跟腱炎"],["肋骨骨折","DISEASE","肋骨骨折"],["锁骨骨折","DISEASE","锁骨骨折"],["腕骨骨折","DISEASE","腕骨骨折"],["距骨骨软骨损伤","DISEASE","距骨骨软骨损伤"],["膀胱出口梗阻","DISEASE","膀胱出口梗阻"],["胆肠吻合术后","DISEASE","胆肠吻合术后"]],{"椎间盘突岀":"椎间盘突出","椎间盘突处":"椎间盘突出","椎间盘突出出":"椎间盘突出","椎间盘膨岀":"椎间盘膨出","椎间盘膨处":"椎间盘膨出","骨折征像":"骨折征象","骨折征相":"骨折征象","心影增打":"心影增大","心影曾大":"心影增大","肺纹理曾多":"肺纹理增多","肺文里增多":"肺纹理增多","关节间细":"关节间隙","黏膜曾厚":"黏膜增厚","肋隔角":"肋膈角","肋膈脚":"肋膈角","低密渡影":"低密度影","低密度影影":"低密度影","边届":"边界","病造":"病灶","随防":"随访","复査":"复查","胆襄":"胆囊","胆囊囊":"胆囊","末见":"未见","可见见":"可见","异尝":"异常","缩小小":"缩小","模湖":"模糊","模糊糊":"模糊","清析":"清晰","清晰晰":"清晰","曾强扫描":"增强扫描","增强打描":"增强扫描","平扫扫":"平扫","照影剂":"造影剂","造形剂":"造影剂","胸腔积夜":"胸腔积液","肺不涨":"肺不张","肾结市":"肾结石","肾结实":"肾结石","胆囊结市":"胆囊结石","脊柱侧湾":"脊柱侧弯","形态规责":"形态规则","密度曾高":"密度增高","密度减底":"密度减低","透亮渡":"透亮度","轮阔光整":"轮廓光整","前列腺曾生":"前列腺增生"},[["磨玻璃结节","肺腺癌"],["强回声伴声影","胆囊结石"],["强回声伴声影","肾结石"],["肾盂扩张","肾积水"]]]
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
// lexicon-v4:end
function inspect(f,d){
let hits=[],skip=new Set()
const add=(i,msg,...refs)=>hits.push({i,msg,refs})
let rows=[f,d].flatMap(el=>Array.from(el.value.matchAll(/[^。；;！\n]+/g),m=>({el,t:m[0],pos:m.index})))
const lex={
 肺:['结节','肿块','实变','大疱','肺气肿'],
 肾:['结石','囊肿','积水','肿块'],输尿管:['结石','扩张'],
 胸腔:['积液','积气'],肾上腺:['结节','肿块'],乳腺:['结节','肿块','囊肿'],
 甲状腺:['结节','囊肿'],卵巢:['囊肿','肿块'],上颌窦:['囊肿','积液'],
 膝关节:['积液'],髋关节:['积液'],肩关节:['积液'],踝关节:['积液'],
 肝:['囊肿','结节','肿块'],胆囊:['结石','息肉'],胰腺:['囊肿','肿块'],
 膀胱:['结石','憩室'],食管:['憩室'],十二指肠:['憩室'],结肠:['憩室'],乙状结肠:['憩室']
}
// Keep multi-character typo rules literal and review-only.
// Only pair explicitly listed site / feature combinations.
const groups=[
 ['额叶 颞叶 顶叶 枕叶 基底节区 丘脑 小脑半球 脑干 放射冠 半卵圆中心','梗死 出血 软化灶 缺血灶 血肿'],
 ['侧脑室 第三脑室 第四脑室','扩张 受压'],
 ['筛窦 蝶窦 额窦 上颌窦','黏膜增厚 囊肿 积液'],
 ['乳突 中耳','积液'],
 ['腮腺 颌下腺','结石 结节 肿块 囊肿'],
 ['眼眶 眼球','异物 占位'],
 ['甲状腺 乳腺','钙化 肿块'],
 ['颈总动脉 颈内动脉 颈外动脉 椎动脉 基底动脉 大脑前动脉 大脑中动脉 大脑后动脉 锁骨下动脉 腹主动脉 髂总动脉 髂外动脉 股动脉 腘动脉 肾动脉','狭窄 闭塞 斑块 钙化'],
 ['颈内静脉 门静脉 下腔静脉 股静脉 腘静脉 肺动脉','血栓 充盈缺损'],
 ['胸膜','增厚 钙化 结节'],['肺门 纵隔 腋窝 腹膜后 腹股沟','淋巴结肿大 淋巴结增大'],
 ['心包','积液 增厚 钙化'],['冠状动脉 冠脉','钙化 狭窄'],['气管 支气管','扩张 狭窄 异物'],
 ['肝 脾 胰腺 肾','钙化灶 血管瘤 裂伤 挫伤'],['肝内胆管 胆总管 胆管 胰管 肾盂','结石 扩张'],
 ['脾 肾上腺 前列腺 睾丸 附睾 宫颈 附件区','囊肿 结节 肿块'],
 ['胃 十二指肠 空肠 回肠 盲肠 升结肠 横结肠 降结肠 乙状结肠 直肠 食管 结肠','憩室 肿块 壁增厚'],
 ['腹腔 盆腔','积液 积气'],['子宫','肌瘤 增大'],['前列腺','增生 钙化'],['输卵管','积水 增粗'],
 ['肩关节 肘关节 腕关节 髋关节 膝关节 踝关节','积液 脱位 滑膜增厚'],
 ['股骨头','坏死 塌陷'],['半月板 前交叉韧带 后交叉韧带','损伤 撕裂'],
 ['肱骨 锁骨 肩胛骨 尺骨 桡骨 股骨 股骨颈 髌骨 胫骨 腓骨 跟骨 距骨 髂骨 耻骨 坐骨 骶骨 尾骨 胸骨 鼻骨 颧骨 下颌骨','骨折']
]
for(const [sites,features] of groups)for(const site of sites.split(' '))lex[site]=[...new Set([...(lex[site]||[]),...features.split(' ')])]
// RC002: only review the literal span. Ambiguous fragments require a suitable neighbor.
const typoContexts={
 '肺问':(_,after)=>/^(?:未见|区|影|结构|增大|肿大|淋巴结|血管|不大|正常)/.test(after),
 '心影影':(_,after)=>/^(?:增大|大小|不大|形态|饱满|正常|稍大|扩大)/.test(after),
 '胰线':(_,after)=>/^(?:形态|大小|密度|信号|体积|轮廓|实质|未见)/.test(after),
 '胰腺腺':(_,after)=>/^(?:形态|大小|密度|信号|体积|轮廓|未见)/.test(after),
 '脑于':(before,after)=>/(?:^|[，,、：:]|及|和|与)$/.test(before)&&/^(?:形态|大小|信号|密度|未见)/.test(after),
 '脑室室':(_,after)=>/^(?:系统|形态|大小|未见|扩张|受压)/.test(after),
 '骨拆线':(_,after)=>/^(?:清晰|模糊|可见|显示|走行|累及)/.test(after),
 '关节节':(_,after)=>/^(?:间隙|腔|面|囊|对位|软骨)/.test(after),
 '骨随':(_,after)=>/^(?:信号|水肿|腔内|腔未见|密度)/.test(after),
 '冠壮':(_,after)=>/^(?:位|面|动脉|切面)/.test(after),
 '盖化':before=>/(?:点状|斑点状|斑片状|结节状|条状|弧形|多发|粗大)$/.test(before),
 '密度度':(_,after)=>/^(?:均匀|不均|增高|减低|影|稍高|稍低|正常)/.test(after),
 '增强描':(_,after)=>/^(?:未见|后|示|可见|见|呈|显示)/.test(after),
 '信号号':(_,after)=>/^(?:均匀|不均|异常|正常|如常|增高|减低|影|未见)/.test(after)
}
const mistakes={
 "气凶": "气胸", "胸摸": "胸膜", "肺气种": "肺气肿", "肺问": "肺门", "心影影": "心影", "胰线": "胰腺", "膀光": "膀胱", "杆脏": "肝脏", "碑脏": "脾脏", "胰腺腺": "胰腺", "脑市": "脑室", "鼻豆": "鼻窦", "恼室": "脑室", "脑于": "脑干", "脑室室": "脑室", "脊住": "脊柱", "骨皮制": "骨皮质", "推间盘": "椎间盘", "骨拆线": "骨折线", "关节节": "关节", "骨随": "骨髓", "冠壮": "冠状", "盖化": "钙化", "密度度": "密度", "增强描": "增强扫描", "信号号": "信号",
 ...vocabulary().typos,'失状面':'矢状面','骶骼关节':'骶髂关节','骨摸反应':'骨膜反应','磨玻离':'磨玻璃','条锁影':'条索影','对北剂':'对比剂','上额窦':'上颌窦','班片影':'斑片影','椎间盘突岀':'椎间盘突出','椎间盘脱岀':'椎间盘脱出','椎间隙变窄窄':'椎间隙变窄','椎间盘澎出':'椎间盘膨出','椎体压宿':'椎体压缩','椎管狭诈':'椎管狭窄','骨质疏凇':'骨质疏松','骨质增身':'骨质增生','骨皮质不连继':'骨皮质不连续','关节间隙变柞':'关节间隙变窄','磨波璃':'磨玻璃','支气管扩张张':'支气管扩张','纵隔淋吧结':'纵隔淋巴结','淋巴节肿大':'淋巴结肿大','心包积也':'心包积液','甲状腺结接':'甲状腺结节','肾盂积永':'肾盂积水','胆囊结实':'胆囊结石','脑梗赛':'脑梗塞','腔隙性脑梗塞塞':'腔隙性脑梗塞','底密度影':'低密度影','边缘毛剌':'边缘毛刺','未见明显示异常':'未见明显异常','胸腔积夜':'胸腔积液','关节积夜':'关节积液','心包积夜':'心包积液','腹腔积夜':'腹腔积液','肺上夜':'肺上叶','肺下夜':'肺下叶','肺中夜':'肺中叶','未见明细异常':'未见明显异常','边界上清':'边界尚清','椎间盘彭出':'椎间盘膨出','椎间盘膨处':'椎间盘膨出','低密度赢':'低密度影','磨玻璃密度赢':'磨玻璃密度影','胆囊壁曾厚':'胆囊壁增厚','胸膜曾厚':'胸膜增厚','最大经约':'最大径约'}
// Same-length aliases retain the original UI selection offsets.
const aliases={'梗塞':'梗死','粘膜':'黏膜'}
const normalizeTerm=t=>t.replace(/梗塞|粘膜/g,k=>aliases[k])
const terms=Object.keys(lex).sort((a,b)=>b.length-a.length).join('|')
const pattern=new RegExp('([左右双两]侧?|[左右]叶(?=甲状腺))?('+terms+')(上叶|中叶|下叶|上段|中段|下段|末端|上极|下极|左侧叶|右侧叶|左叶|右叶)?','g')
const facts=[],blocked=new Set()
function ref(r,word,index){return {...r,sideWord:word,sidePos:index}}
function state(t){
 if(/其余|余未|除上述|除外伤|以外|之外|余肺|余双|除.+外[，,]/.test(t))return 'exception'
 if(/既往|病史|前片|上次|原有|原见|原[左右双]|术后|消失|吸收|不再显示|已排出/.test(t))return 'past'
 if(/不除外|不能排除|不排除|可能|疑似|考虑|待排|未见明确|未见明显|尚难|不能除外|未能排除|[?？]/.test(t))return 'maybe'
 const s=t.replace(/(?:未见|无)(?:明显|显著)?(?:变化|改变|增大|缩小|进展|增多|减少|加重)/g,'')
 if(/未见|无|未发现|未显示|未及|未检出|未示/.test(s))return 'negative'
 return 'positive'
}
// A complete tuple only: permit a common final unit, or a unit on each axis.
function dimensions(t){
 const m=/^[，,大小直径约为长短径：:\s]*((?:\d+(?:\.\d+)?(?:\s*(?:mm|cm|毫米|厘米|㎜|㎝))?\s*[x×*]\s*){0,2}\d+(?:\.\d+)?\s*(?:mm|cm|毫米|厘米|㎜|㎝))/i.exec(t)
 if(!m)return /^(?:大小|直径|约|为|\s)*\d+(?:\.\d+)?\s*[～~至—–-]\s*\d/.test(t)?{ambiguous:true}:{}
 const measure=m[1],rest=t.slice(m[0].length)
 if(/^\s*[x×*]/i.test(rest))return {ambiguous:true}
 if(/^\s*(?:[²³23/／＾^]|每秒|水柱|汞柱|[a-z])/i.test(rest))return {}
 if(/^\s*(?:[~～至—–-]|[、,，]\s*\d+(?:\.\d+)?\s*(?:mm|cm|毫米|厘米|㎜|㎝))/i.test(rest))return {ambiguous:true}
 const axes=measure.split(/[x×*]/i).map(s=>s.trim().match(/^(\d+(?:\.\d+)?)\s*(.*)$/))
 const unit=axes[axes.length-1][2]
 if(axes.slice(0,-1).some(x=>x[2])&&axes.some(x=>!x[2]))return {ambiguous:true}
 const size=axes.map(x=>Number(x[1])*(/^(cm|厘米|㎝)$/i.test(x[2]||unit)?10:1))
 if(size.some(n=>!Number.isFinite(n)||n<=0))return {ambiguous:true}
 return {measure,offset:m[0].length-measure.length,size}
}
function sizeDiff(p,q){
 // Unlabelled axes may be recorded in a different order.
 const order=a=>a.slice().sort((x,y)=>x-y)
 const b=order(q)
 return order(p).some((v,i)=>Math.abs(v-b[i])>0.001)
}
function collect(r){
 const t=r.t
 for(const [wrong,right] of Object.entries(mistakes)){
  for(let at=t.indexOf(wrong);at>=0;at=t.indexOf(wrong,at+wrong.length)){
   const guard=typoContexts[wrong]
   if(guard&&!guard(t.slice(0,at).trimEnd(),t.slice(at+wrong.length).trimStart()))continue
   add(11,'疑似错字，核对「'+right+'」',ref(r,wrong,at))
  }
 }
 for(const m of t.matchAll(/\d+\.{2,}\d+|\d+\s*[×xX*]{2,}\s*\d+|\d+\s*m{3,}|【\s*】|约\s*×\s*mm/gi))add(11,'数字格式或模板占位符待核对',ref(r,m[0],m.index))
 for(const m of t.matchAll(/(?:大小|长径|短径|直径|内径)约?\s*\d+(?:\.\d+)?(?:\s*[×xX*]\s*\d+(?:\.\d+)?){0,2}(?=\s*(?:[，,]|$))/g))add(11,'疑似漏写 mm，请核对尺寸',ref(r,m[0],m.index))
 for(const p of t.matchAll(/[^，,]+/g)){
  const text=p[0],sites=[...text.matchAll(pattern)]
  if(!sites.length)continue
  for(const [i,m] of sites.entries()){
   let [,side='',organ,loc='']=m
   const after=normalizeTerm(text.slice(m.index+m[0].length,sites[i+1]?.index))
   const prefix=i===0?text.slice(0,m.index):''
   if(organ==='甲状腺'){
    if(/甲状旁腺|淋巴结|后方|旁见/.test(after.split('结节')[0])&&after.includes('结节'))continue
    if(/^[左右]侧?叶$/.test(loc))side=loc[0]
    if(/^[左右]叶$/.test(side))side=side[0]
    loc=(/^[左右]侧?叶$/.test(loc)||!loc)?(after.match(/^(上极|中部|下极|峡部)/)||[''])[0]:loc
   }
   if(/其余|除上述|余肺|余双|余[左右]|除.*外/.test(prefix)||/除上述.*外[，,]/.test(t.slice(0,p.index)))continue
   if(organ==='肾'&&/^(盂|盏|周|门|动脉|静脉)/.test(after)||organ==='肝'&&/^(内胆管|门|外)/.test(after))continue
   const type=lex[organ].find(w=>after.includes(w))
   if(!type)continue
   const key=organ+type
   let context=prefix+m[0]+after
   if(/多发|数枚|多枚|分别|及多|双侧多/.test(context)||/、/.test(context)||lex[organ].filter(w=>after.includes(w)).length>1){blocked.add(key);skip.add(key+'多病灶或并列未配对');continue}
   if(after.indexOf(type)>18||/周围|伴有|继发于|导致|所致|排查|有无|或为/.test(after.slice(0,after.indexOf(type))))continue
   if(/^(左叶|右叶)$/.test(loc))side=loc[0]
   side=side.replace('侧','').replace('两','双')
   let status=state(context)
   if(/^(原|既往|前次)/.test(t.trim())&&!/^(原发)/.test(t.trim()))status='past'
   if(/^[，,](?:本次|现)?(?:未见显示|不再显示|已消失|已吸收)/.test(t.slice(p.index+text.length)))status='past'
   if(/已排出|未再见|未再显示/.test(context))status='past'
   if(/(左|右)侧?$/.test(prefix)&&!side)continue
   if(status==='exception')continue
   if(status==='past'||/^(既往|原有|病史)/.test(t.trim())){skip.add('既往或术后描述未配对');continue}
   const at=p.index+m.index
   const tailAt=at+m[0].length+after.indexOf(type)+type.length
   const z=dimensions(t.slice(tailAt))
   if(z.ambiguous)skip.add(key+'尺寸范围或写法需人工核对')
   const word=prefix+m[0]+text.slice(m.index+m[0].length,m.index+m[0].length+after.indexOf(type)+type.length)
   facts.push({...ref(r,word,at-prefix.length),key,organ,type,status,side,loc,measure:z.measure,measurePos:z.measure?tailAt+z.offset:undefined,size:z.size})
  }
 }
}
for(let r of rows){
let t=r.t
const folded=t.replace(/[０-９Ａ-Ｚａ-ｚ．]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248))
const units=/(?:\d+(?:\.\d+)?|\.\d+)(?:[ \t]*(?:×|x|＊|\*|～|~|–|-)[ \t]*\d+(?:\.\d+)?)*[ \t]*(毫米|厘米|公分|微米|纳米|分米|英寸|米|㎜|㎝|㎛|㎚|mm|cm|dm|[μµu]m|nm|m|inches|inch)(?![a-zＡ-Ｚａ-ｚ](?!\d)|[23]|\s*(?:[²³]|[＾^]\s*[23]|[/／]|[·⋅]|每秒|每分|水柱|汞柱|升|秒|[⁻−]))/gi
for(const match of folded.matchAll(units)){
 const offset=match.index+match[0].length-match[1].length
 const token=t.slice(offset,offset+match[1].length)
 if(/^(?:mm|cm|厘米|毫米|㎜|㎝)$/i.test(token))continue

 add(8,'非 mm 长度单位，请核对原始数值和单位',{...r,unitWord:t.slice(match.index,offset+token.length),unitPos:match.index})
}

const invalidLobe=t.match(/左(?:侧)?肺中叶|右(?:侧)?肺上叶舌段/)
if(invalidLobe)add(5,'请核对肺叶或肺段名称',ref(r,invalidLobe[0],invalidLobe.index))
const repeated=t.match(/(双肺|未见|明显|双侧|考虑)\1/)
if(repeated)add(7,'发现相邻重复用词',ref(r,repeated[0],repeated.index))
const evidence=(r,word,index)=>({...r,sideWord:word,sidePos:index})
const follow=t.match(/(?:原|前次|上次|既往)(?:直径|大小)?约?(\d+(?:\.\d+)?)\s*mm[，, ]*(?:现|本次)(?:直径|大小)?约?(\d+(?:\.\d+)?)\s*mm[，, ]*较前(缩小|增大)/)
if(follow&& !/多发|分别|体积|短径|长径/.test(t)&&(+follow[1]- +follow[2])*(follow[3]==='缩小'?1:-1)<0)add(9,'前后数值与变化方向相反，请核对',evidence(r,follow[0],follow.index))
collect(r)
}
for(const key of new Set(facts.map(x=>x.key))){
 const all=facts.filter(x=>x.key===key),pos=all.filter(x=>x.status==='positive'),neg=all.filter(x=>x.status==='negative')
 const single=x=>['左','右'].includes(x.side)
 const conflict=(a,b)=>single(a)&&single(b)&&a.side!==b.side
 const level=(a,b)=>a.loc&&b.loc&&a.loc!==b.loc
 const may=all.filter(x=>x.status==='maybe')
 if(may.length)skip.add(key+'存在不确定表述')
 for(const n of neg){
  if(key==='肺结节'&&/该|上述|此处|相应/.test(n.sideWord)){skip.add('肺结节否定句指代不清，请人工核对');continue}
  const p=pos.find(x=>{
   if(conflict(n,x)||level(n,x))return false
   if(key!=='肺结节')return true
   // A specific negative is narrower than the generic word "结节".
   const subtype=z=>z.sideWord.match(/(?:混合(?:性)?磨玻璃|部分实性|亚实性|非实性|磨玻璃(?:样|密度|性)?|实性)(?=(?:微小|小)?结节)/)?.[0].replace(/^磨玻璃.*$/,'磨玻璃')
   const limit=subtype(n)
   if(!limit)return true
   if(!subtype(x))skip.add('肺结节类型未能对应，请核对否定范围')
   return limit===subtype(x)
  })
  if(p)add(2,key+'有无表述冲突，请核对',p,n)
 }
 if(blocked.has(key))continue
 const candidates=all.filter(x=>x.status!=='negative')
 const a=candidates.filter(x=>x.el===f),b=candidates.filter(x=>x.el===d)
 if(a.length===1&&!b.length&&key==='输尿管结石'&&a[0].status==='positive'&&d.value.trim()&&!/结石|石症|输尿管|尿路|泌尿系/.test(d.value))add(10,'诊断未匹配输尿管结石，请核对是否需要列出',a[0])
 if(a.length>1||b.length>1){
  // Compare only one-to-one explicit side and site matches, independent of sentence order.
  const id=x=>x.side+'|'+x.loc
  const unique=(list,x)=>list.filter(t=>id(t)===id(x)).length===1
  let paired=0
  for(const x of a){
   if(!single(x)||!unique(a,x)||!unique(b,x))continue
   const y=b.find(t=>id(t)===id(x))
   if(x.status!=='positive'||y.status!=='positive')continue
   if(!x.size&&!y.size){paired++;continue}
   if(!x.size||!y.size||x.size.length!==y.size.length)continue
   if([x,y].some(t=>/既往|术后|原有|较前|前次|多发|分别/.test(t.t)))continue
   paired++
   if(sizeDiff(x.size,y.size))
    add(4,x.side+x.organ+x.loc+x.type+'尺寸 '+x.size.join('×')+' 与 '+y.size.join('×')+' mm，请核对',x,y)
  }
  if(paired!==a.length||paired!==b.length)skip.add(key+'未能唯一配对')
  continue
 }
 if(!a.length||!b.length)continue
 const [x]=a,[y]=b
 if(may.length&&all.some(k=>/未见|无|排除|除外|待排/.test(k.sideWord)))continue
 if(conflict(x,y))add(may.length?9:key==='胸腔积液'?2:0,key+'侧别不同，请核对是否同一病灶',x,y)
 else if(x.side===y.side&&level(x,y))add(9,key+'部位不同，请核对是否同一病灶',x,y)
 if(may.length||conflict(x,y)||level(x,y))continue
 let p=x.size,q=y.size
 if(p&&q&&p.length!==q.length)skip.add(key+'测量维数不同，请人工核对')
 if(p&&q&&p.length===q.length&&sizeDiff(p,q)){
 const ten=[10,0.1].some(k=>!sizeDiff(p.map(v=>v*k),q))
 add(ten?1:4,'候选病灶尺寸 '+p.join('×')+' 与 '+q.join('×')+' mm，请核对',x,y)}
}
// Check every asserted disc finding against the text of the findings field.
function discEntries(el){
 const entries=[]
 const region=s=>({颈:'C',胸:'T',腰:'L',骶:'S'}[s]||s.toUpperCase())
 const level=/([CTLS颈胸腰骶])\s*(\d{1,2})\s*[-–—－/／⁄~～至]\s*([CTLS颈胸腰骶])?\s*(\d{1,2})(?!\d)|腰\s*([一二三四五1-5])\s*(?:[-–—－/／⁄]\s*)?(腰|骶)?\s*([一二三四五1-5])(?![一二三四五六七八九十\d])/gi
 for(const r of rows){
  if(r.el!==el)continue
  const t=r.t.replace(/[０-９ＣＴＬＳｃｔｌｓ]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248))
  // Normalize captured labels only. The references below must still address the source text.
  const levels=[...t.matchAll(level)].filter(m=>{
   if(!m[5])return true
   if(!/[一二三四五骶]/.test(m[0]))return false
   const digit=c=>Number(c)||'零一二三四五'.indexOf(c)
   const a=digit(m[5]),b=digit(m[7])
   if(m[6]==='骶' ? !(a===5&&b===1) : b!==a+1)return false
   m[1]='腰';m[2]=a;m[3]=m[6];m[4]=b
   return true
  })
  if(levels.length>80){skip.add('单句节段过多，请人工核对');continue}
  let groupEnd=-1,groupStart=0
  for(let i=0;i<levels.length;i++){
   const m=levels[i],a=region(m[1]),b=m[3]?region(m[3]):a
   const key=a+Number(m[2])+'-'+b+Number(m[4])
   const label=a+Number(m[2])+'/'+(a===b?'':b)+Number(m[4])
   let k=groupEnd
   if(i>groupEnd){
   groupStart=i;k=i
   while(k+1<levels.length&&/^\s*(?:、|，|,|及|和|与|并|以及)\s*$/.test(t.slice(levels[k].index+levels[k][0].length,levels[k+1].index)))k++
   groupEnd=k
   }
   const start=levels[k].index+levels[k][0].length
   const body=t.slice(start,levels[k+1]?.index??t.length)
   const prefix=t.slice(Math.max(0,levels[groupStart].index-45),levels[groupStart].index).split(/[，,、]/).pop().trim()
   const denied=/(?:未见|未发现|未示|无|未显示|否认|排除)(?:明显|明确|显著)?$/
   const uncertain=/(?:不排除|不能排除|未能排除|尚难排除|不能除外|不除外|考虑|疑似|可能|可疑)$/
   const past=/既往|病史|曾有|上次|前片|术前/.test(prefix)||/术后|已消失|已吸收/.test(body)
   const negative=denied.test(prefix)&&!uncertain.test(prefix)
   const found=new Map()
   if(el===f&&!/突出|膨出|脱出/.test(body)&&/椎间盘(?:形态)?(?:正常|未见异常)/.test(body)){
    for(const kind of ['突出','膨出','脱出'])found.set(kind,'negative')
   }
   let end=start
   for(const hit of body.matchAll(/突出|膨出|脱出/g)){
    const pre=body.slice(0,hit.index)
    const clause=pre.split(/[，,]|但是|但|然而/).pop()
    if(/骨赘|椎体后缘|骨质增生|韧带|硬膜囊|神经根|椎管|椎弓根/.test(clause.split(/椎间盘/).pop()))continue
    if(!/椎间盘|纤维环|髓核/.test(pre)&&!/^[:：\s]*(?:向|后|前|左|右|中|央|侧|方|型|伴|轻度|稍|局限性|广泛性|可见|见|明显|未见|无)*$/.test(pre))continue
    const qualifier=body.slice(hit.index+hit[0].length).match(/^\s*(?:可能|待排|不除外|可疑|[？?])/)
    if(qualifier||/不排除|不能排除|未能排除|尚难排除|不能除外|不除外|疑似|可能|可疑|待排/.test(clause)||uncertain.test(prefix)){
     if(!found.has(hit[0]))found.set(hit[0],'uncertain')
     skip.add(label+'椎间盘'+hit[0]+'有不确定表述，请人工核对')
     continue
    }
    const neg=(negative&&!/但是|但|然而/.test(pre))||/未见|未发现|未示|未及|未显示|无|否认|不伴|未发现明显|未提示/.test(clause.replace(/未能排除|无明显变化/g,''))
    if(!found.has(hit[0])||!neg)found.set(hit[0],neg?'negative':'positive')
    end=start+hit.index+hit[0].length
   }
   const word=r.t.slice(m.index,k===i?end:m.index+m[0].length)
   entries.push({key,label,found,past,ref:ref(r,word,m.index)})
  }
 }
 return entries
}
const sexLabels=rows.flatMap(r=>Array.from(r.t.matchAll(/性别[：: ]+([男女])/g),m=>({label:m[1],where:ref(r,m[0],m.index)})))
if(sexLabels.length&&new Set(sexLabels.map(x=>x.label)).size===1){
 const {label,where}=sexLabels[0]
 const check=label==='男'?/子宫|卵巢|输卵管/:/前列腺|精囊腺|睾丸/
 for(const r of rows){
  const m=check.exec(r.t)
  if(m&&!/家族史|母亲|父亲|配偶|病史|术后|切除/.test(r.t))add(17,'性别字段与「'+m[0]+'」同时出现，请核对患者资料与模板',where,ref(r,m[0],m.index))
 }
}
const diagnosed=discEntries(d),described=discEntries(f),reported=new Set()
// Compare explicit assertions within findings, independently of omissions in the impression.
// Do not let an affirmative diagnosis hide a contradictory template sentence.
function checkTemplate(){
 const pairs=new Map()
 function remember(label,negative,link){
  if(!pairs.has(label))pairs.set(label,{})
  const pair=pairs.get(label),key=negative?'no':'yes'
  if(!pair[key])pair[key]=link
 }
 const unsafe=/既往|病史|以往|原有|上次|前次|上回|前片|术前|术后|较前|对比|复查|曾见|消失|吸收|不再|其余|剩余|余下|除外|排除|疑似|可疑|考虑|可能|待定|待排|未见(?:明显|明确|显著)|[?？]/
 // Keep uncertainty local only when a new, explicit structure starts its own clause.
 function scoped(t){
  return t.split(/[，,]\s*(?=(?:椎管|硬膜囊|脊髓|椎体|神经根|胆管|肝内胆管|胆囊|胰管|肾盂|输尿管)(?:内)?(?:未见|未发现|无))/)[0]
 }
 const phase='(动脉期|静脉期|门脉期|门静脉期|延迟期|皮质期|髓质期|实质期)'
 const site='([左右]侧?肾(?:上腺|上极|中部|下极)|肝[左右]叶|胰[头体尾])'
 const enhancement=new RegExp('^\\s*((?:本次(?:检查)?)?(?:增强(?:扫描)?)?(?:'+phase+'\\s*'+site+'|'+site+'\\s*'+phase+')\\s*(未见|未发现|未显示|无|可见|见)(?:一枚|一个|一)?(强化灶|强化结节))(?=\\s*(?:$|[，,]))')
 for(const r of rows){
  if(r.el!==f)continue
  if(/(?:该|上述|此处|相应)[^，,]{0,22}(?:未见|未发现|无)(?:磨玻璃|实性)?(?:结节|强化灶|强化结节|突出|膨出|脱出)/.test(r.t)){
   skip.add('所见有回指的否定句，程序未定位对象。请核对前后文，留意指代不清或同一处有无冲突')
   continue
  }
  if(unsafe.test(scoped(r.t)))continue
  // Require phase and anatomical location in the same clause. Do not infer either.
  const m=enhancement.exec(r.t)
  if(m)remember((m[2]||m[5])+(m[3]||m[4]).replace('侧','')+m[7],!['见','可见'].includes(m[6]),ref(r,m[1],m[0].length-m[1].length))
 }
 for(const item of described){
  const r=item.ref
  if(item.past||unsafe.test(scoped(r.t))||item.found.size!==1||!/^L[1-5]\/[2-5]$|^L5\/S1$/.test(item.label))continue
  if(item.label!=='L5/S1'&&Number(item.label[3])!==Number(item.label[1])+1)continue
  if(!/^\s*(?:本次)?\s*$/.test(r.t.slice(0,r.sidePos)))continue
  const m=/椎间盘\s*(未见|未发现|未显示|无|可见|见)?(?:向后方?|向前方?|向左后方?|向右后方?)?(突出|膨出|脱出)$/.exec(r.sideWord)
  if(!m||!item.found.has(m[2])||!/^(\s*$|\s*[，,])/.test(r.t.slice(r.sidePos+r.sideWord.length)))continue
  const negative=item.found.get(m[2])==='negative'
  if(item.found.get(m[2])==='uncertain'||negative!==/^(未见|未发现|未显示|无)$/.test(m[1]))continue
  remember(item.label+'椎间盘'+m[2],negative,r)
 }
 for(const [label,{yes,no}] of pairs){
  if(yes&&no)add(12,'所见内「'+label+'」有无表述冲突，请核对两处原文',yes,no)
 }
}
checkTemplate()
const broadDisc=!diagnosed.length&&/(?:下?腰椎?|多节段|多个)椎间盘[^。；\n]{0,10}(?:膨出|突出|脱出)/.test(d.value)
if(broadDisc&&described.length)skip.add('诊断概述椎间盘病变，未指定节段，请人工核对')
for(const item of diagnosed){
 if(item.past||/可能|待排|不排除|不能除外|疑似/.test(item.ref.t))continue
 for(const [kind,polarity] of item.found){
  const id=item.key+kind
  if(polarity!=='positive'||reported.has(id))continue
  reported.add(id)
  const same=described.filter(e=>e.key===item.key&&!e.past)
  if(same.some(e=>e.found.get(kind)==='positive'))continue
  const denied=same.find(e=>e.found.get(kind)==='negative')
  if(!denied&&same.some(e=>e.found.get(kind)==='uncertain'))continue
  const different=same.find(e=>[...e.found.values()].includes('positive'))
  const other=described.filter(e=>!e.past&&e.key!==item.key&&e.found.get(kind)==='positive')
  const near=denied||different||same[0]||(other.length===1?other[0]:null)
  const issue=denied?'所见有否定表述':different?'所见同节段描述为'+[...different.found].filter(x=>x[1]==='positive').map(x=>x[0]).join('、'):same.length?'所见提到该节段，未匹配到'+kind:near?'所见仅匹配到'+near.label+'，节段不同':'所见未匹配到该节段的对应描述'
  add(9,'诊断写有 '+item.label+' 椎间盘'+kind+'，'+issue+'，请核对',...(near?[near.ref]:[]),item.ref)
 }
}
let op=rows.find(r=>!/拟行|计划|否认|未行/.test(r.t)&&/胆囊(全)?切除术后/.test(r.t)),normal=rows.find(r=>!/既往|术前|原来/.test(r.t)&&/胆囊(大小|形态|大小形态)正常/.test(r.t))
if(op&&normal)add(3,'切除史与正常胆囊描述并存',op,normal)
// 独立核对骨关节检查部位。阴性结果也保留侧别。
function checkMskSides(){
 const names={膝:'膝关节',肩:'肩关节',髋:'髋关节',踝:'踝关节',腕:'腕关节',肘:'肘关节',足:'足',手:'手'}
 for(const n of ['膝','肩','髋','踝','腕','肘'])names[n+'关节']=n+'关节'
 for(const n of '肩锁关节 胸锁关节 骶髂关节 股骨头 股骨颈 股骨 髌骨 距下关节 桡腕关节 肱骨头 胫腓骨 尺桡骨 胫骨 腓骨 肱骨 尺骨 桡骨 锁骨 肩胛骨 跟骨 距骨 掌骨 跖骨 足踝 小腿 大腿 前臂 上臂 手指 足趾 前足 后足 胫骨平台 腓骨头 股骨髁 耻骨 坐骨 髂骨 髂翼 舟骨 肩峰 跟腱 半月板'.split(' '))names[n]=n
 const rx=new RegExp('([左右双两])(?:\\s*侧)?\\s*('+Object.keys(names).sort((a,b)=>b.length-a.length).join('|')+')','g')
 const groups=new Map()
 for(const r of rows){
  for(const m of r.t.matchAll(rx)){
   const site=names[m[2]],after=r.t.slice(m.index+m[0].length),lead=r.t.slice(0,m.index)
   if(m[2]==='手'&&/^(术|法|段)/.test(after)||m[2]==='足'&&/^够/.test(after))continue
   if(!groups.has(site))groups.set(site,{a:[],b:[],mixed:false})
   const g=groups.get(site)
   if(/[双两]/.test(m[1])||/[左右]侧?\s*(?:、|及|和|与|并|或|和\/或|\/)?\s*$/.test(lead)||/左右两?侧|双侧|两侧|双膝|双肩|双髋|双踝|双腕|双肘|双手|双足|对侧|健侧|患侧对比/.test(r.t)){
    g.mixed=true;continue
   }
   if(/既往|病史|曾有|上次|前次|前片|旧片|原片|对比片|术前片|原有|建议|拟行|复查对比/.test(lead)||/作对照|作为对照|为对照|对照侧/.test(after))continue
   const item={...ref(r,m[0],m.index),side:m[1]}
   g[r.el===f?'a':'b'].push(item)
  }
 }
 for(const [site,g] of groups){
  if(g.mixed){if(g.a.length||g.b.length)skip.add(site+'含双侧或并列描述，未自动核对侧别');continue}
  if(!g.a.length||!g.b.length)continue
  const A=new Set(g.a.map(x=>x.side)),B=new Set(g.b.map(x=>x.side))
  if(A.size!==1||B.size!==1){if(A.size!==B.size)skip.add(site+'含多个侧别，请人工核对');continue}
  const a=g.a[0],b=g.b[0]
  if(a.side===b.side){
   if(g.a.length===1&&g.b.length===1){
    function fx(z){
     const line=z.t.slice(z.sidePos)
     if(/既往|术后|陈旧|可疑|可能|不除外|不能排除|考虑|待排|未见明显|未见明确|未见移位|否认|建议|未见新鲜|未见错位|[?？]/.test(z.t))return null
     const m=line.match(/^([左右][^左右双；。]{0,25}?)(骨折|脱位)/)
     if(!m||/、|未见.*伴|未见.*但/.test(m[1]))return null
     const neg=/(未见|未发现|无)(骨折|脱位)$/.test(m[0])
     if(!neg&&/未|无|排除/.test(m[1]))return null
     return {...z,sideWord:m[0],neg,k:m[2]}
    }
    const x=fx(a),y=fx(b)
    if(x&&y&&x.k===y.k&&x.neg!==y.neg)add(12,site+x.k+'有无描述不同，请核对',x,y)
   }
   continue
  }
  if(hits.some(h=>h.i===0&&h.refs.some(t=>t.organ===site||t.sideWord?.includes(site))))continue
  add(0,site+'检查侧别矛盾：所见为'+a.side+'，印象为'+b.side+'。请核对原片侧标与申请部位',a,b)
 }
}
checkMskSides()
// 仅比较明确、单一、同部位的文字事实
const later=/([左右双两])(?:侧)?(基底节区?|丘脑|小脑半球|额叶|颞叶|顶叶|枕叶|半卵圆中心|放射冠|内囊|外囊|额顶叶|大脑中动脉|大脑前动脉|大脑后动脉|颈内动脉|颈总动脉|椎动脉|腮腺|颌下腺|乳突|眼眶|眼球|中耳|外耳道|上颌窦|筛窦|额窦|蝶窦|睾丸|附睾|附件区?|腹股沟区?|腋窝|肺(?:上叶|下叶|中叶)|肾盂|肾上腺|肾|输尿管|乳腺|卵巢|甲状腺|胸腔|肋骨)/g
const history=/原[左右]|未再见|未见显示|已消失|已吸收|既往|曾有|病史|前次|前片|原有|上次|原片|术前|术后|建议|拟行|对比|排除|待排|可疑|可能|疑似|除外|多发|陈旧|较前|复查|无明显变化|未见明显变化|[?？]/
const features=/脑梗死|脑梗塞|梗死|梗塞|脑出血|出血|血肿|软化灶|缺血灶|动脉瘤|闭塞|狭窄|斑块|占位|囊性灶|囊性影|囊肿|肿块|结节|肿物|结石|积水|骨折|实变|气胸|炎症|炎性改变|积液|疝|钙化灶/
const table=new Map()
function put(key,v){
 if(!table.has(key))table.set(key,[])
 table.get(key).push(v)
}
for(const r of rows){
 const t=r.t
 for(const m of t.matchAll(/(?:【待填】|\{待填\}|_{3,}|[？?]{3,}|[×xX]{3,}|待补充|左右侧待定|[左右]{1}侧侧(?!脑室|支循环|隐窝)|未见未发现)/g))add(11,'模板或重复文字待核对',ref(r,m[0],m.index))
 if(history.test(t.replace(/切除术后|全切术后/g,""))||/否认|未行|未切除|部分切除/.test(t))continue
 for(const [re,key] of [[/(左肾|右肾|子宫|脾脏|脾|左乳腺|右乳腺)(?:已行|已|行)?(?:全切除术后|切除术后|全切术后|已切除)/g,'op'],[/(左肾|右肾|子宫|脾脏|脾|左乳腺|右乳腺)(?:大小形态|大小|形态|形态大小|形态及大小)(?:均|大致)?正常/g,'normal']]){
  for(const m of t.matchAll(re))put('术后'+m[1].replace('脾脏','脾'),{...ref(r,m[0],m.index),type:key})
 }
 if(/术后/.test(t))continue
 if(/双侧|两侧|左、右|右、左|左右|右左|对侧|健侧|分别/.test(t))continue
 for(const p of t.matchAll(/[^，,]+/g)){
  const list=[...p[0].matchAll(later)]
  for(const [i,m] of list.entries()){
   const tail=p[0].slice(m.index+m[0].length,list[i+1]?.index)
   const head=p[0].slice(0,m.index)
   const organ=m[2].replace(/区$/,'')
   if(/^(肾盏|上腺|周|门|动脉|静脉)/.test(tail)&&organ==='肾')continue
   const feature=tail.match(features)
   if(!feature||feature.index>15||/[、]/.test(tail.slice(0,feature.index))||/、|及$|和$/.test(head))continue
   const phrase=m[0]+tail.slice(0,feature.index+feature[0].length)
   const k=feature[0].replace(/^脑/,'').replace('梗塞','梗死').replace('炎性改变','炎症')
   const context=(i?'':head)+phrase
   const polarity=/未见|无|未发现|未显示|未检出/.test(context)?'-':'+'
   put(organ+k,{...ref(r,phrase,p.index+m.index),side:m[1],polarity})
  }
  const rib=p[0].match(/([左右])侧?第([0-9]{1,2})肋骨?(?:可见|见)?(?:新鲜|不全性|线性)?骨折/)
  if(rib&&!/无|未见|未发现|、|多根|多处/.test(p[0]))put('单根肋骨骨折',{...ref(r,rib[0],p.index+rib.index),side:rib[1],rib:rib[2]})
 }
}
for(const [key,ls] of table){
 if(key.startsWith('术后')){
  const x=ls.find(l=>l.type==='op'),y=ls.find(l=>l.type==='normal')
  if(x&&y)add(12,'切除史与正常描述并存，请核对模板',x,y)
  continue
 }
 if(ls.length!==2||ls[0].el===ls[1].el)continue
 const [x,y]=ls
 if(!/^[左右]{2}$/.test(x.side+y.side))continue
 if(x.rib){
  if(x.side!==y.side||x.rib!==y.rib)add(12,'肋骨骨折侧别或序号不同，请核对',x,y)
  continue
 }
 if(x.side===y.side||x.polarity!=='+'||y.polarity!=='+')continue
 if(hits.some(h=>[0,2,9].includes(h.i)&&h.refs.some(v=>v.el===x.el&&v.pos===x.pos&&v.sideWord?.includes(x.sideWord))))continue
 add(0,key+'侧别不同，请核对所见和印象',x,y)
}

function openCompare(f,d){
 const kb={"terms":[{"id":"UBERON:0001485","en":"knee joint","cat":"骨关节","zh":["膝关节","膝"]},{"id":"UBERON:0001486","en":"hip joint","cat":"骨关节","zh":["髋关节","髋"]},{"id":"UBERON:0016884","en":"shoulder joint","cat":"骨关节","zh":["肩关节","肩"]},{"id":"UBERON:0001490","en":"elbow joint","cat":"骨关节","zh":["肘关节","肘"]},{"id":"UBERON:0001488","en":"ankle joint","cat":"骨关节","zh":["踝关节","踝"]},{"id":"UBERON:0001491","en":"wrist joint","cat":"骨关节","zh":["腕关节","腕"]},{"id":"UBERON:0001365","en":"sacro-iliac joint","cat":"骨关节","zh":["骶髂关节"]},{"id":"UBERON:0003692","en":"acromioclavicular joint","cat":"骨关节","zh":["肩锁关节"]},{"id":"UBERON:0001469","en":"sternoclavicular joint","cat":"骨关节","zh":["胸锁关节"]},{"id":"UBERON:0003700","en":"temporomandibular joint","cat":"骨关节","zh":["颞下颌关节","颞颌关节"]},{"id":"UBERON:0003698","en":"subtalar joint","cat":"骨关节","zh":["距下关节"]},{"id":"UBERON:0001105","en":"clavicle bone","cat":"骨关节","zh":["锁骨"]},{"id":"UBERON:0006849","en":"scapula","cat":"骨关节","zh":["肩胛骨"]},{"id":"UBERON:0002497","en":"acromion","cat":"骨关节","zh":["肩峰"]},{"id":"UBERON:0006633","en":"coracoid process of scapula","cat":"骨关节","zh":["喙突"]},{"id":"UBERON:0000976","en":"humerus","cat":"骨关节","zh":["肱骨"]},{"id":"UBERON:0006801","en":"proximal head of humerus","cat":"骨关节","zh":["肱骨头"]},{"id":"UBERON:0001423","en":"radius bone","cat":"骨关节","zh":["桡骨"]},{"id":"UBERON:0001424","en":"ulna","cat":"骨关节","zh":["尺骨"]},{"id":"UBERON:0006810","en":"olecranon","cat":"骨关节","zh":["鹰嘴","尺骨鹰嘴"]},{"id":"UBERON:0001435","en":"carpal bone","cat":"骨关节","zh":["腕骨"]},{"id":"UBERON:0002374","en":"metacarpal bone","cat":"骨关节","zh":["掌骨"]},{"id":"UBERON:0000981","en":"femur","cat":"骨关节","zh":["股骨"]},{"id":"UBERON:0006767","en":"head of femur","cat":"骨关节","zh":["股骨头"]},{"id":"UBERON:0007119","en":"neck of femur","cat":"骨关节","zh":["股骨颈"]},{"id":"UBERON:0002503","en":"greater trochanter","cat":"骨关节","zh":["大转子","股骨大转子"]},{"id":"UBERON:0002504","en":"lesser trochanter","cat":"骨关节","zh":["小转子","股骨小转子"]},{"id":"UBERON:0002446","en":"patella","cat":"骨关节","zh":["髌骨"]},{"id":"UBERON:0000979","en":"tibia","cat":"骨关节","zh":["胫骨"]},{"id":"UBERON:0001446","en":"fibula","cat":"骨关节","zh":["腓骨"]},{"id":"UBERON:0002395","en":"talus","cat":"骨关节","zh":["距骨"]},{"id":"UBERON:0001450","en":"calcaneus","cat":"骨关节","zh":["跟骨"]},{"id":"UBERON:0001455","en":"cuboid bone","cat":"骨关节","zh":["骰骨"]},{"id":"UBERON:0001448","en":"metatarsal bone","cat":"骨关节","zh":["跖骨"]},{"id":"UBERON:0001273","en":"ilium","cat":"骨关节","zh":["髂骨"]},{"id":"UBERON:0001274","en":"ischium","cat":"骨关节","zh":["坐骨"]},{"id":"UBERON:0001275","en":"pubis","cat":"骨关节","zh":["耻骨"]},{"id":"UBERON:0001269","en":"acetabular part of hip bone","cat":"骨关节","zh":["髋臼"]},{"id":"UBERON:0002398","en":"manus","cat":"骨关节","zh":["手部"]},{"id":"UBERON:0002387","en":"pes","cat":"骨关节","zh":["足部"]},{"id":"UBERON:0003671","en":"anterior cruciate ligament of knee joint","cat":"骨关节","zh":["前交叉韧带","前十字韧带"]},{"id":"UBERON:0003680","en":"posterior cruciate ligament of knee joint","cat":"骨关节","zh":["后交叉韧带","后十字韧带"]},{"id":"UBERON:0003676","en":"patellar ligament","cat":"骨关节","zh":["髌韧带"]},{"id":"UBERON:0003701","en":"calcaneal tendon","cat":"骨关节","zh":["跟腱"]},{"id":"UBERON:0002383","en":"supraspinatus muscle","cat":"骨关节","zh":["冈上肌"]},{"id":"UBERON:0001477","en":"infraspinatus muscle","cat":"骨关节","zh":["冈下肌"]},{"id":"UBERON:0001129","en":"subscapularis muscle","cat":"骨关节","zh":["肩胛下肌"]},{"id":"UBERON:0001476","en":"deltoid","cat":"骨关节","zh":["三角肌"]},{"id":"UBERON:0001370","en":"gluteus maximus","cat":"骨关节","zh":["臀大肌"]},{"id":"UBERON:0001388","en":"gastrocnemius","cat":"骨关节","zh":["腓肠肌"]},{"id":"UBERON:0001389","en":"soleus muscle","cat":"骨关节","zh":["比目鱼肌"]},{"id":"UBERON:0016525","en":"frontal lobe","cat":"神经头颈","zh":["额叶"]},{"id":"UBERON:0001872","en":"parietal lobe","cat":"神经头颈","zh":["顶叶"]},{"id":"UBERON:0001871","en":"temporal lobe","cat":"神经头颈","zh":["颞叶"]},{"id":"UBERON:0002021","en":"occipital lobe","cat":"神经头颈","zh":["枕叶"]},{"id":"UBERON:0002022","en":"insula","cat":"神经头颈","zh":["岛叶"]},{"id":"UBERON:0001873","en":"caudate nucleus","cat":"神经头颈","zh":["尾状核"]},{"id":"UBERON:0001874","en":"putamen","cat":"神经头颈","zh":["壳核"]},{"id":"UBERON:0001875","en":"globus pallidus","cat":"神经头颈","zh":["苍白球"]},{"id":"UBERON:0002245","en":"cerebellar hemisphere","cat":"神经头颈","zh":["小脑半球"]},{"id":"UBERON:0002285","en":"telencephalic ventricle","cat":"神经头颈","zh":["侧脑室"]},{"id":"UBERON:0001647","en":"facial nerve","cat":"神经头颈","zh":["面神经"]},{"id":"UBERON:0001645","en":"trigeminal nerve","cat":"神经头颈","zh":["三叉神经"]},{"id":"UBERON:0001322","en":"sciatic nerve","cat":"神经头颈","zh":["坐骨神经"]},{"id":"UBERON:0001814","en":"brachial nerve plexus","cat":"神经头颈","zh":["臂丛","臂丛神经"]},{"id":"UBERON:0010230","en":"eyeball of camera-type eye","cat":"神经头颈","zh":["眼球"]},{"id":"UBERON:0001817","en":"lacrimal gland","cat":"神经头颈","zh":["泪腺"]},{"id":"UBERON:0001764","en":"maxillary sinus","cat":"神经头颈","zh":["上颌窦"]},{"id":"UBERON:0002453","en":"ethmoid sinus","cat":"神经头颈","zh":["筛窦"]},{"id":"UBERON:0001760","en":"frontal sinus","cat":"神经头颈","zh":["额窦"]},{"id":"UBERON:0001724","en":"sphenoidal sinus","cat":"神经头颈","zh":["蝶窦"]},{"id":"UBERON:0001707","en":"nasal cavity","cat":"神经头颈","zh":["鼻腔"]},{"id":"UBERON:0001681","en":"nasal bone","cat":"神经头颈","zh":["鼻骨"]},{"id":"UBERON:0001683","en":"jugal bone","cat":"神经头颈","zh":["颧骨"]},{"id":"UBERON:0001678","en":"temporal bone","cat":"神经头颈","zh":["颞骨"]},{"id":"UBERON:0011220","en":"mastoid process of temporal bone","cat":"神经头颈","zh":["乳突"]},{"id":"UBERON:0001352","en":"external acoustic meatus","cat":"神经头颈","zh":["外耳道"]},{"id":"UBERON:0011859","en":"internal acoustic meatus","cat":"神经头颈","zh":["内听道"]},{"id":"UBERON:0001756","en":"middle ear","cat":"神经头颈","zh":["中耳"]},{"id":"UBERON:0001846","en":"internal ear","cat":"神经头颈","zh":["内耳"]},{"id":"UBERON:0001844","en":"cochlea","cat":"神经头颈","zh":["耳蜗"]},{"id":"UBERON:0001831","en":"parotid gland","cat":"神经头颈","zh":["腮腺"]},{"id":"UBERON:0001736","en":"submandibular gland","cat":"神经头颈","zh":["颌下腺","下颌下腺"]},{"id":"UBERON:0001832","en":"sublingual gland","cat":"神经头颈","zh":["舌下腺"]},{"id":"UBERON:0002373","en":"palatine tonsil","cat":"神经头颈","zh":["腭扁桃体"]},{"id":"UBERON:0001597","en":"masseter muscle","cat":"神经头颈","zh":["咬肌"]},{"id":"UBERON:0001532","en":"internal carotid artery","cat":"血管","zh":["颈内动脉"]},{"id":"UBERON:0001070","en":"external carotid artery","cat":"血管","zh":["颈外动脉"]},{"id":"UBERON:0001624","en":"anterior cerebral artery","cat":"血管","zh":["大脑前动脉"]},{"id":"UBERON:0001627","en":"middle cerebral artery","cat":"血管","zh":["大脑中动脉"]},{"id":"UBERON:0001636","en":"posterior cerebral artery","cat":"血管","zh":["大脑后动脉"]},{"id":"UBERON:0001535","en":"vertebral artery","cat":"血管","zh":["椎动脉"]},{"id":"UBERON:0001586","en":"internal jugular vein","cat":"血管","zh":["颈内静脉"]},{"id":"UBERON:0001533","en":"subclavian artery","cat":"血管","zh":["锁骨下动脉"]},{"id":"UBERON:0001587","en":"subclavian vein","cat":"血管","zh":["锁骨下静脉"]},{"id":"UBERON:0001394","en":"axillary artery","cat":"血管","zh":["腋动脉"]},{"id":"UBERON:0001398","en":"brachial artery","cat":"血管","zh":["肱动脉"]},{"id":"UBERON:0001404","en":"radial artery","cat":"血管","zh":["桡动脉"]},{"id":"UBERON:0001406","en":"ulnar artery","cat":"血管","zh":["尺动脉"]},{"id":"UBERON:0001184","en":"renal artery","cat":"血管","zh":["肾动脉"]},{"id":"UBERON:0001140","en":"renal vein","cat":"血管","zh":["肾静脉"]},{"id":"UBERON:0001191","en":"common iliac artery","cat":"血管","zh":["髂总动脉"]},{"id":"UBERON:0001309","en":"internal iliac artery","cat":"血管","zh":["髂内动脉"]},{"id":"UBERON:0001308","en":"external iliac artery","cat":"血管","zh":["髂外动脉"]},{"id":"UBERON:0002060","en":"femoral artery","cat":"血管","zh":["股动脉"]},{"id":"UBERON:0001361","en":"femoral vein","cat":"血管","zh":["股静脉"]},{"id":"UBERON:0002250","en":"popliteal artery","cat":"血管","zh":["腘动脉"]},{"id":"UBERON:0001544","en":"popliteal vein","cat":"血管","zh":["腘静脉"]},{"id":"UBERON:0001537","en":"anterior tibial artery","cat":"血管","zh":["胫前动脉"]},{"id":"UBERON:0001538","en":"posterior tibial artery","cat":"血管","zh":["胫后动脉"]},{"id":"UBERON:0001363","en":"great saphenous vein","cat":"血管","zh":["大隐静脉"]},{"id":"UBERON:0002048","en":"lung","cat":"胸腹盆","zh":["肺"]},{"id":"UBERON:0002402","en":"pleural cavity","cat":"胸腹盆","zh":["胸膜腔","胸腔"]},{"id":"UBERON:0000977","en":"pleura","cat":"胸腹盆","zh":["胸膜"]},{"id":"UBERON:0000310","en":"breast","cat":"胸腹盆","zh":["乳房","乳腺"]},{"id":"UBERON:0009472","en":"axilla","cat":"胸腹盆","zh":["腋窝"]},{"id":"UBERON:0002113","en":"kidney","cat":"胸腹盆","zh":["肾脏","肾"]},{"id":"UBERON:0001224","en":"renal pelvis","cat":"胸腹盆","zh":["肾盂"]},{"id":"UBERON:0000056","en":"ureter","cat":"胸腹盆","zh":["输尿管"]},{"id":"UBERON:0002369","en":"adrenal gland","cat":"胸腹盆","zh":["肾上腺"]},{"id":"UBERON:0000992","en":"ovary","cat":"胸腹盆","zh":["卵巢"]},{"id":"UBERON:0000473","en":"testis","cat":"胸腹盆","zh":["睾丸"]},{"id":"UBERON:0001301","en":"epididymis","cat":"胸腹盆","zh":["附睾"]},{"id":"UBERON:0000998","en":"seminal vesicle","cat":"胸腹盆","zh":["精囊腺","精囊"]},{"id":"UBERON:0003702","en":"inguinal canal","cat":"胸腹盆","zh":["腹股沟管"]},{"id":"UBERON:0001298","en":"psoas major muscle","cat":"胸腹盆","zh":["腰大肌"]},{"id":"MONDO:0002076","en":"pneumothorax","cat":"疾病","zh":["气胸"]},{"id":"MONDO:0001370","en":"pericardial effusion","cat":"疾病","zh":["心包积液"]},{"id":"MONDO:0005279","en":"pulmonary embolism","cat":"疾病","zh":["肺栓塞","肺动脉栓塞"]},{"id":"MONDO:0006932","en":"pulmonary edema","cat":"疾病","zh":["肺水肿"]},{"id":"MONDO:0005249","en":"pneumonia","cat":"疾病","zh":["肺炎"]},{"id":"MONDO:0004849","en":"pulmonary emphysema","cat":"疾病","zh":["肺气肿"]},{"id":"MONDO:0004822","en":"bronchiectasis","cat":"疾病","zh":["支气管扩张症","支气管扩张"]},{"id":"MONDO:0000744","en":"lung abscess","cat":"疾病","zh":["肺脓肿"]},{"id":"MONDO:0002771","en":"pulmonary fibrosis","cat":"疾病","zh":["肺纤维化"]},{"id":"MONDO:0005350","en":"abdominal aortic aneurysm","cat":"疾病","zh":["腹主动脉瘤"]},{"id":"MONDO:0005396","en":"thoracic aortic aneurysm","cat":"疾病","zh":["胸主动脉瘤"]},{"id":"MONDO:0002679","en":"cerebral infarction","cat":"疾病","zh":["脑梗死","脑梗塞"]},{"id":"MONDO:0005099","en":"subarachnoid hemorrhage","cat":"疾病","zh":["蛛网膜下腔出血"]},{"id":"MONDO:0001150","en":"hydrocephalus","cat":"疾病","zh":["脑积水"]},{"id":"MONDO:0016642","en":"meningioma","cat":"疾病","zh":["脑膜瘤"]},{"id":"MONDO:0006373","en":"pituitary gland adenoma","cat":"疾病","zh":["垂体腺瘤"]},{"id":"MONDO:0001569","en":"acoustic neuroma","cat":"疾病","zh":["听神经瘤","前庭神经鞘瘤"]},{"id":"MONDO:0008813","en":"arachnoid cyst","cat":"疾病","zh":["蛛网膜囊肿"]},{"id":"MONDO:0005961","en":"sinusitis","cat":"疾病","zh":["鼻窦炎"]},{"id":"MONDO:0005441","en":"otitis media","cat":"疾病","zh":["中耳炎"]},{"id":"MONDO:0000748","en":"mastoiditis","cat":"疾病","zh":["乳突炎"]},{"id":"MONDO:0004790","en":"fatty liver disease","cat":"疾病","zh":["脂肪肝"]},{"id":"MONDO:0002155","en":"cholecystitis","cat":"疾病","zh":["胆囊炎"]},{"id":"MONDO:0012672","en":"cholelithiasis","cat":"疾病","zh":["胆石症"]},{"id":"MONDO:0006699","en":"choledocholithiasis","cat":"疾病","zh":["胆总管结石"]},{"id":"MONDO:0006515","en":"acute pancreatitis","cat":"疾病","zh":["急性胰腺炎"]},{"id":"MONDO:0005003","en":"chronic pancreatitis","cat":"疾病","zh":["慢性胰腺炎"]},{"id":"MONDO:0004565","en":"intestinal obstruction","cat":"疾病","zh":["肠梗阻"]},{"id":"MONDO:0005649","en":"appendicitis","cat":"疾病","zh":["阑尾炎"]},{"id":"MONDO:0004235","en":"diverticulitis","cat":"疾病","zh":["憩室炎"]},{"id":"MONDO:0007721","en":"hiatus hernia","cat":"疾病","zh":["食管裂孔疝"]},{"id":"MONDO:0005510","en":"hydronephrosis","cat":"疾病","zh":["肾积水"]},{"id":"MONDO:0008171","en":"nephrolithiasis","cat":"疾病","zh":["肾结石"]},{"id":"MONDO:0006939","en":"pyelonephritis","cat":"疾病","zh":["肾盂肾炎"]},{"id":"MONDO:0010811","en":"benign prostatic hyperplasia","cat":"疾病","zh":["前列腺增生","良性前列腺增生"]},{"id":"MONDO:0003282","en":"ovarian cyst","cat":"疾病","zh":["卵巢囊肿"]},{"id":"MONDO:0005133","en":"endometriosis","cat":"疾病","zh":["子宫内膜异位症"]},{"id":"MONDO:0010888","en":"adenomyosis","cat":"疾病","zh":["子宫腺肌病","子宫腺肌症"]},{"id":"MONDO:0600025","en":"hydrosalpinx","cat":"疾病","zh":["输卵管积水"]},{"id":"MONDO:0005298","en":"osteoporosis","cat":"疾病","zh":["骨质疏松症","骨质疏松"]},{"id":"MONDO:0005246","en":"osteomyelitis","cat":"疾病","zh":["骨髓炎"]},{"id":"MONDO:0005178","en":"osteoarthritis","cat":"疾病","zh":["骨关节炎"]},{"id":"MONDO:0005392","en":"scoliosis","cat":"疾病","zh":["脊柱侧弯","脊柱侧凸"]},{"id":"MONDO:0008475","en":"spondylolisthesis","cat":"疾病","zh":["椎体滑脱","脊椎滑脱"]},{"id":"MONDO:0005306","en":"ankylosing spondylitis","cat":"疾病","zh":["强直性脊柱炎"]},{"id":"MONDO:0005393","en":"gout","cat":"疾病","zh":["痛风"]}],"rules":["^([左右])侧?(颞下颌关节|股骨大转子|股骨小转子|前交叉韧带|前十字韧带|后交叉韧带|后十字韧带|大脑前动脉|大脑中动脉|大脑后动脉|锁骨下动脉|锁骨下静脉|骶髂关节|肩锁关节|胸锁关节|颞颌关节|距下关节|尺骨鹰嘴|肩胛下肌|比目鱼肌|小脑半球|三叉神经|坐骨神经|臂丛神经|下颌下腺|腭扁桃体|颈内动脉|颈外动脉|颈内静脉|髂总动脉|髂内动脉|髂外动脉|胫前动脉|胫后动脉|大隐静脉|腹股沟管|膝关节|髋关节|肩关节|肘关节|踝关节|腕关节|肩胛骨|肱骨头|股骨头|股骨颈|大转子|小转子|髌韧带|冈上肌|冈下肌|三角肌|臀大肌|腓肠肌|尾状核|苍白球|侧脑室|面神经|上颌窦|外耳道|内听道|颌下腺|舌下腺|椎动脉|腋动脉|肱动脉|桡动脉|尺动脉|肾动脉|肾静脉|股动脉|股静脉|腘动脉|腘静脉|胸膜腔|输尿管|肾上腺|精囊腺|腰大肌|锁骨|肩峰|喙突|肱骨|桡骨|尺骨|鹰嘴|腕骨|掌骨|股骨|髌骨|胫骨|腓骨|距骨|跟骨|骰骨|跖骨|髂骨|坐骨|耻骨|髋臼|手部|足部|跟腱|额叶|顶叶|颞叶|枕叶|岛叶|壳核|臂丛|眼球|泪腺|筛窦|额窦|蝶窦|鼻腔|鼻骨|颧骨|颞骨|乳突|中耳|内耳|耳蜗|腮腺|咬肌|胸腔|胸膜|乳房|乳腺|腋窝|肾脏|肾盂|卵巢|睾丸|附睾|精囊|膝|髋|肩|肘|踝|腕|肺|肾)(?:可见|见|显示|提示|有)?(骨折|软化灶|狭窄|斑块|闭塞|积液|肿块|结节|囊肿|结石|撕裂|损伤|钙化灶|水肿|占位|血栓|断裂|挫伤|扩张|出血|梗死|积水|积气|脱位|炎症)$","^(?:(未见|无|未发现|未检出|未提示)|见|可见|提示)?(蛛网膜下腔出血|良性前列腺增生|子宫内膜异位症|支气管扩张症|前庭神经鞘瘤|强直性脊柱炎|肺动脉栓塞|支气管扩张|腹主动脉瘤|胸主动脉瘤|蛛网膜囊肿|胆总管结石|急性胰腺炎|慢性胰腺炎|食管裂孔疝|前列腺增生|子宫腺肌病|子宫腺肌症|输卵管积水|骨质疏松症|心包积液|肺纤维化|垂体腺瘤|听神经瘤|肾盂肾炎|卵巢囊肿|骨质疏松|骨关节炎|脊柱侧弯|脊柱侧凸|椎体滑脱|脊椎滑脱|肺栓塞|肺水肿|肺气肿|肺脓肿|脑梗死|脑梗塞|脑积水|脑膜瘤|鼻窦炎|中耳炎|乳突炎|脂肪肝|胆囊炎|胆石症|肠梗阻|阑尾炎|憩室炎|肾积水|肾结石|骨髓炎|气胸|肺炎|痛风)(?:征象|表现|证据)?$"]}
 const dict=new Map(kb.terms.flatMap(t=>t.zh.map(a=>[a,t])))
 const rules=kb.rules.map(r=>new RegExp(r))
 function scan(el){
  const a=new Map()
  for(const m of el.value.matchAll(/[^。；;！\n]+/g)){
   const t=m[0].trim()
   for(const [i,re] of rules.entries()){
    const g=re.exec(t)
    if(!g)continue
    const term=dict.get(g[2]),key=term.id+'|'+(i?'':g[3])
    if(a.has(key)||term.zh.some(z=>el.value.replace(m[0],'').includes(z)))a.set(key,null)
    else a.set(key,{el,pos:m.index,t:m[0],sidePos:m[0].indexOf(t),sideWord:t,flag:i?!!g[1]:g[1],term,i})
   }
  }
  return a
 }
 const b=scan(d),out=[]
 for(const [key,x] of scan(f)){
  const y=b.get(key)
  if(x&&y&&x.flag!==y.flag)out.push([x.i?12:0,x.term.zh[0]+(x.i?'有无表述相反':'侧别不同')+' · '+x.term.id,x,y])
 }
 return out
}
for(const [i,msg,x,y] of openCompare(f,d)){
 if(!hits.some(h=>[0,2,9,12].includes(h.i)&&h.refs.some(r=>r.el===f&&r.pos===x.pos)&&h.refs.some(r=>r.el===d&&r.pos===y.pos)))add(i,msg,x,y)
}

// Reverse textual coverage. Matching language does not establish a diagnosis.
const phraseMap={
 "肺结节": [
  "(?:圆形|类圆形|点状|小圆形)(?:磨玻璃|软组织|稍高|高)密度(?:影|灶)",
  "(?:磨玻璃|混合磨玻璃|实性)小(?:影|灶)"
 ],
 "肾结石": [
  "(?:肾盂|肾盏|集合系统|盂盏|上盏|中盏|下盏)(?:内|区)?(?:可见|见|有|散在|多发|数枚|一枚|小){0,4}(?:点状|斑点状|斑片状|颗粒状|类圆形)?(?:高密度|致密)(?:影|灶)",
  "(?:肾盂|肾盏|集合系统)(?:内|区)?(?:可见|见)?(?:点状|斑状)?强回声(?:光团|灶)?伴声影"
 ],
 "胸腔积液": [
  "(?:弧形|带状|条带状|少量|薄层)(?:水样|水|液体|液性低)密度(?:影|区|灶)",
  "液体信号影|液性分离"
 ],
 "肝囊肿": [
  "(?:水样|水性|近水样|水)密度(?:影|灶|区)",
  "(?:圆形|类圆形|椭圆形)无回声(?:区|灶)"
 ],
 "骨折": [
  "(?:骨皮质|骨质)(?:局部|部分)?(?:断续|断端错位|连续性欠佳|连续性受损|断裂并错位)",
  "(?:线状|线样|横行|斜行)(?:透亮线|透亮影|低密度线影)"
 ]
}
const reverseRules=[
 ['肺结节',/肺(?!门|动脉|静脉)|上肺|下肺|中肺/,/结节(?!病)/,/结节(?!病)|小结节影|结节样|磨玻璃(?:密度)?小?结节/],
 ['肾结石',/肾(?!上腺|动脉|静脉|周)/,/结石|石症/,/结石|石症|石样(?:高密度|强回声)/],
 ['胸腔积液',/胸腔|胸膜腔/,/积液|积水/,/积液|积水|液性(?:低)?密度(?:影|区)?|液体密度影|液性暗区|液性无回声区|液性信号/],
 ['肝囊肿',/肝(?!门|外|内胆管|动脉|静脉)/,/囊肿/,/囊肿|囊性(?:低密度|病灶|灶|结构|结节|信号|占位|无回声|暗区|病变)|囊样(?:灶|低密度)/],
 ['骨折',null,/骨折(?!史|术后|内固定)/,/骨折|骨皮质(?:连续性)?(?:欠连续|不连续|中断|断裂)|骨质连续性中断|骨折线/]
]
const anatomy=/肾上腺|肝内胆管|肺门|肺动脉|肺静脉|胸膜腔|胸腔|胆囊|胆管|输尿管|膀胱|甲状腺|乳腺|脾|胰|纵隔|淋巴|肝|肺|肾|胸膜|盆腔|腹腔/g
const boneSite=/肋骨|锁骨|肩胛骨|胸骨|股骨|胫骨|腓骨|髌骨|肱骨|尺骨|桡骨|腕骨|掌骨|指骨|趾骨|跖骨|跟骨|距骨|髂骨|耻骨|坐骨|骶骨|尾骨|鼻骨|颅骨|下颌骨|上颌骨|椎体|椎弓根|横突|棘突/g
function reverseMentions(el,rule){
 const [,site,diagnosis,finding]=rule,mentions=[]
 const related=el===f?new RegExp(phraseMap[rule[0]].join('|')):null
 for(const r of rows){
  if(r.el!==el)continue
  for(const fragment of r.t.matchAll(/[^，,：:]+/g)){
   const t=fragment[0],base=fragment.index
   const anchors=[...t.matchAll(site?anatomy:boneSite)]
   if(!site&&!anchors.length)anchors.push({index:0,0:''})
   for(let i=0;i<anchors.length;i++){
    const a=anchors[i]
    if(site&&!site.test(a[0]))continue
    const left=t.slice(i?anchors[i-1].index+anchors[i-1][0].length:0,a.index)
    const side=(left.match(/([左右双两])侧?(?:第?[\d一二三四五六七八九十、\-]+)?$/)||[])[1]?.replace('两','双')||''
    const piece=t.slice(a.index,anchors[i+1]?.index)
    if(site&&!site.test(piece))continue
    if(rule[0]==='肺结节'&&/^肺(?:门|动脉|静脉)/.test(piece))continue
    const literal=piece.match(el===d?diagnosis:finding)
    const candidateText=!literal&&related&&(site||a[0])?piece.match(related):null
    const m=literal||candidateText
    if(!m||m.index>72)continue
    const beforeSite=left.split(/[、及和并但]/).pop()
    const prefix=(i&&/结节|积液|结石|囊肿|骨折|未见异常|正常/.test(beforeSite)?'':beforeSite)+piece.slice(0,m.index)
    const tail=piece.slice(m.index+m[0].length)
    if(/^(?:性疾病|样改变待查|较前消失|已基本吸收|未再显示|未再见|未见显示)/.test(tail))continue
    if(/既往|病史|术前|前片|原有|曾有|复查目的|排查|有无|除外$/.test(prefix)||/^(?:史|术后|内固定术后|已消失|已吸收|已排出|未再显示)/.test(tail))continue
    if(/^(?:较前)?(?:消失|吸收完毕)/.test(tail))continue
    const before=prefix.replace(/不能排除|不排除|未能排除|未见明显变化|无明显变化/g,'')
    const neg=/(?:未见|未发现|未提示|未显示|未及|未示|未检出|未再见|否认|不伴|排除|无(?!回声|强化))[^，,；;。]{0,22}$/.test(before)&&!/但|可见|另见|伴有|发现有/.test(before.split(/未见|未发现|无/).pop())
    if(el===d&&(neg||/考虑|疑似|待排|不除外|不能排除|不排除|可能|可疑/.test(prefix)||/^(?:可能|待排|不除外|[?？])/.test(tail)))continue
    const at=Math.max(0,a.index-(left.match(/[左右双两]侧?$/)?.[0].length||0))
    if(candidateText&&(neg||/术后|既往|前片|不除外|未见|未发现|排除|未显示/.test(prefix)))continue
    mentions.push({indirect:!!candidateText,side,site:site?'':a[0],neg,ref:ref(r,t.slice(at,a.index+m.index+m[0].length),base+at)})
   }
  }
 }
 return mentions
}
for(const rule of reverseRules){
 const diagnoses=reverseMentions(d,rule)
 if(!diagnoses.length)continue
 const evidence=reverseMentions(f,rule),seen=new Set()
 for(const x of diagnoses){
  const tag=x.side+x.site
  if(seen.has(tag))continue
  seen.add(tag)
  const same=evidence.filter(y=>(!x.site||!y.site||x.site===y.site)&&(!x.side||!y.side||x.side===y.side||y.side==='双'||x.side==='双'))
  const positive=same.filter(y=>!y.neg&&!y.indirect)
  const oneSide=x.side==='双'&&positive.length>0&&positive.every(y=>y.side==='左'||y.side==='右')&&new Set(positive.map(y=>y.side)).size===1
  if(positive.length&&!oneSide)continue
  const linked=hits.some(h=>h.refs.some(v=>v.el===f)&&h.refs.some(v=>v.el===d&&v.pos===x.ref.pos&&v.sideWord&&v.sidePos<x.ref.sidePos+x.ref.sideWord.length&&x.ref.sidePos<v.sidePos+v.sideWord.length)&&/侧别|部位不同|有无表述冲突|阴阳性/.test(h.msg))
  if(linked)continue
  const related=same.find(y=>y.indirect)
  const denied=same.find(y=>y.neg)
  if(related&&!denied&&!oneSide){
   add(17,rule[0]+' · 所见有可能相关的措辞，请核对是否对应',related.ref,x.ref)
   continue
  }
  const nearby=positive[0]||denied||evidence.find(y=>!y.neg&&!y.indirect)
  const problem=oneSide?'诊断涉及双侧，所见仅匹配到一侧':same.length?'所见有否定表述':nearby?'所见仅匹配到其他部位或侧别':'所见未匹配到对应描述'
  add(16,'诊断有'+rule[0]+'，'+problem+'，请核对原文',...(nearby?[nearby.ref]:[]),x.ref)
 }
}
// Missing mentions are suggestions, never diagnoses. Suppress ambiguous contexts.
for(const r of rows){
 const m=/双肺(?:内)?未见(?:明显|明确)?(?:异常)?结节/.exec(r.t)
 if(!m)continue
 const other=rows.find(y=>y.el===r.el&&/(?:左|右)肺[^，。；]{0,10}(?:小|微小|实性|磨玻璃)?结节/.test(y.t)&&!/(?:左|右)肺[^，。；]{0,10}未见|除外|既往|其余|余双肺/.test(y.t))
 if(other&&!hits.some(h=>h.msg.includes('肺结节有无')))add(17,'同栏有双肺否定及单侧结节描述，请核对',ref(r,m[0],m.index),other)
}
const covered=new Set(reverseRules.map(r=>r[0]))
for(const x of facts){
 if(x.status!=='positive'||blocked.has(x.key)||facts.some(y=>y!==x&&x.key===y.key))continue
 const other=x.el===f?d:f
 if(!other.value.trim()||normalizeTerm(other.value).includes(x.type)||/梗塞|梗死/.test(x.type)&&/梗塞|梗死/.test(other.value))continue
 if(/病史|术后|既往|疑似|不能排除|不排除|建议|可能|考虑|待排|较前|未再|所述|多发/.test(x.t))continue
 if(hits.some(h=>h.refs.some(y=>y.el===x.el&&x.pos===y.pos)&&h.msg.includes(x.key)))continue
 if(x.el===d&&!covered.has(x.key)&&x.type!=='骨折')add(17,'诊断有'+x.key+'，所见未匹配对应词，请核对原文',x)
 if(x.el===f&&x.key!=='输尿管结石'&&!/术后|既往|病史/.test(other.value))add(17,'所见有'+x.key+'，诊断未匹配同类词，请核对是否需列出',x)
}
for(const x of described){
 if(x.past||!f.value.trim()||!d.value.trim()||/术后|既往|可能|考虑|疑似|未除外|不排除/.test(x.ref.t))continue
 if(![...x.found.values()].includes('positive')||diagnosed.some(y=>y.key===x.key)||hits.some(h=>h.i===9&&h.msg.includes('椎间盘')))continue
 if(broadDisc||/多节段|多发|多处|多个椎间盘/.test(d.value))continue
 add(17,'所见有 '+x.label+' 椎间盘描述，诊断未匹配该节段，请核对是否需列出',x.ref)
}
lexicalReview(f,d,rows,hits,add,ref)
return {hits,skip:[...skip],count:facts.length+described.length}
}

const lab15=(()=>{const rules=[["S", "膝关节侧别不一致，请核对原文", "([左右])[ 　\\t]*侧?[ 　\\t]*(?:未见)?膝关节"], ["S", "肩关节侧别不一致，请核对原文", "([左右])[ 　\\t]*侧?[ 　\\t]*肩关节"], ["S", "髋关节侧别不一致，请核对原文", "([左右])[ 　\\t]*侧?[ 　\\t]*髋关节"], ["S", "踝关节侧别不一致，请核对原文", "([左右])[ 　\\t]*侧?[ 　\\t]*踝关节"], ["S", "腕关节侧别不一致，请核对原文", "([左右])[ 　\\t]*侧?[ 　\\t]*腕关节"], ["S", "肘关节侧别不一致，请核对原文", "([左右])[ 　\\t]*侧?[ 　\\t]*肘关节"], ["S", "上颌窦侧别不一致，请核对原文", "([左右])[ 　\\t]*侧?[ 　\\t]*上颌窦"], ["S", "筛窦侧别不一致，请核对原文", "([左右])[ 　\\t]*侧?[ 　\\t]*筛窦"], ["S", "额窦侧别不一致，请核对原文", "([左右])[ 　\\t]*侧?[ 　\\t]*额窦"], ["S", "蝶窦侧别不一致，请核对原文", "([左右])[ 　\\t]*侧?[ 　\\t]*蝶窦"], ["S", "肾脏侧别不一致，请核对原文", "([左右])[ 　\\t]*侧?[ 　\\t]*肾(?!上腺|动脉|静脉|盂)脏?"], ["S", "肾上腺侧别不一致，请核对原文", "([左右])[ 　\\t]*侧?[ 　\\t]*肾上腺"], ["S", "甲状腺叶侧别不一致，请核对原文", "([左右])[ 　\\t]*侧?[ 　\\t]*甲状腺叶"], ["S", "乳腺侧别不一致，请核对原文", "([左右])[ 　\\t]*侧?[ 　\\t]*乳腺"], ["S", "卵巢侧别不一致，请核对原文", "([左右])[ 　\\t]*侧?[ 　\\t]*卵巢"], ["S", "输尿管侧别不一致，请核对原文", "([左右])[ 　\\t]*侧?[ 　\\t]*输尿管"], ["P", "疑似无关插词", "危机爱你|我爱你|今天天气|随便打字|乱七八糟|你好呀|心影苹果|气管飞机"], ["T", "疑似错字", "积夜|椎间盘彭出|低密度赢|磨玻璃密度赢|肺[上下中]夜|未见明细异常|最大经约"], ["N", "胸腔积液肯定与否定表述相反，请核对", "(?:^|[。；;，,\\n])[ 　]*(?:[0-9]+[.、])?[ 　]*((?:左侧|右侧|左|右|双侧|双)?)(未见|无|可见|见|有)?(?:明显|少量|大量)?胸腔积液(?=[。；;，,\\n]|$)"], ["N", "心包积液肯定与否定表述相反，请核对", "(?:^|[。；;，,\\n])[ 　]*(?:[0-9]+[.、])?[ 　]*((?:左侧|右侧|左|右|双侧|双)?)(未见|无|可见|见|有)?(?:明显|少量|大量)?心包积液(?=[。；;，,\\n]|$)"], ["N", "腹腔积液肯定与否定表述相反，请核对", "(?:^|[。；;，,\\n])[ 　]*(?:[0-9]+[.、])?[ 　]*((?:左侧|右侧|左|右|双侧|双)?)(未见|无|可见|见|有)?(?:明显|少量|大量)?腹腔积液(?=[。；;，,\\n]|$)"], ["N", "气胸肯定与否定表述相反，请核对", "(?:^|[。；;，,\\n])[ 　]*(?:[0-9]+[.、])?[ 　]*((?:左侧|右侧|左|右|双侧|双)?)(未见|无|可见|见|有)?(?:明显|少量|大量)?气胸(?=[。；;，,\\n]|$)"], ["N", "肺结节肯定与否定表述相反，请核对", "(?:^|[。；;，,\\n])[ 　]*(?:[0-9]+[.、])?[ 　]*((?:左侧|右侧|左|右|双侧|双)?)(未见|无|可见|见|有)?(?:明显|少量|大量)?肺结节(?=[。；;，,\\n]|$)"], ["N", "肾结石肯定与否定表述相反，请核对", "(?:^|[。；;，,\\n])[ 　]*(?:[0-9]+[.、])?[ 　]*((?:左侧|右侧|左|右|双侧|双)?)(未见|无|可见|见|有)?(?:明显|少量|大量)?肾结石(?=[。；;，,\\n]|$)"], ["N", "胆囊结石肯定与否定表述相反，请核对", "(?:^|[。；;，,\\n])[ 　]*(?:[0-9]+[.、])?[ 　]*((?:左侧|右侧|左|右|双侧|双)?)(未见|无|可见|见|有)?(?:明显|少量|大量)?胆囊结石(?=[。；;，,\\n]|$)"], ["N", "肾积水肯定与否定表述相反，请核对", "(?:^|[。；;，,\\n])[ 　]*(?:[0-9]+[.、])?[ 　]*((?:左侧|右侧|左|右|双侧|双)?)(未见|无|可见|见|有)?(?:明显|少量|大量)?肾积水(?=[。；;，,\\n]|$)"], ["N", "膝关节积液肯定与否定表述相反，请核对", "(?:^|[。；;，,\\n])[ 　]*(?:[0-9]+[.、])?[ 　]*((?:左侧|右侧|左|右|双侧|双)?)(未见|无|可见|见|有)?(?:明显|少量|大量)?膝关节积液(?=[。；;，,\\n]|$)"], ["N", "颅内出血肯定与否定表述相反，请核对", "(?:^|[。；;，,\\n])[ 　]*(?:[0-9]+[.、])?[ 　]*((?:左侧|右侧|左|右|双侧|双)?)(未见|无|可见|见|有)?(?:明显|少量|大量)?颅内出血(?=[。；;，,\\n]|$)"], ["T", "疑似错词，核对是否为“骨折征象”", "骨折征像"], ["T", "疑似错词，核对是否为“心影增大”", "心影增打"], ["T", "疑似错词，核对是否为“肺纹理增多”", "肺纹理曾多"], ["T", "疑似错词，核对是否为“关节间隙”", "关节间细"], ["T", "疑似错词，核对是否为“椎间盘膨出”", "椎间盘膨处"], ["T", "疑似错词，核对是否为“黏膜增厚”", "黏膜曾厚"], ["T", "疑似错词，核对是否为“肋膈角”", "肋隔角"], ["T", "疑似错词，核对是否为“低密度影”", "低密渡影"], ["T", "疑似错词，核对是否为“未见明显异常”", "未见明显异尝"], ["T", "疑似错词，核对是否为“未见”", "未见未见"], ["T", "疑似错词，核对是否为“可见”", "可见可见"], ["L", "同侧肺叶位置不一致，请核对", "([左右])侧?肺([上中下])叶"]];
function run(f,d){
 const out=[]
 function side(t,re){
  const a=[...t.matchAll(re)]
  if(a.length!==1)return null
  const m=a[0];if(/^[ 　]*(?:术后|切除后|置换后)/.test(t.slice(m.index+m[0].length)))return null;const prefix=t.slice(0,m.index).split(/[。；\n]/).pop()
  return /既往|病史|对照|上次|术后|双侧|左右|左、|右、|左及|右及/.test(prefix)?null:m
 }
 for(const [code,msg,p] of rules){
  const re=new RegExp(p,'g')
  if(code==='L'){
   const a=[...f.matchAll(re)],b=[...d.matchAll(re)]
   if(a.length===1&&b.length===1&&!/既往|术后|未见|多发|上、|中、|对比|复查|双肺|两肺/.test(f+'。'+d)&&a[0][1]===b[0][1]&&a[0][2]!==b[0][2])out.push({code,msg,words:[a[0][0],b[0][0]]})
  }else if(code==='N'){
   const a=[...f.matchAll(re)],b=[...d.matchAll(re)]
   const site=msg.split('肯定')[0]
   if(a.length===1&&b.length===1&&f.split(site).length===2&&d.split(site).length===2&&a[0][1].replace('侧','')===b[0][1].replace('侧','')&&/^(未见|无)$/.test(a[0][2])!==/^(未见|无)$/.test(b[0][2]))out.push({code,msg,words:[a,b].map(x=>x[0][0].replace(/^[。；;，,\n]/,'').trim())})
  }else if(code==='S'){
   const a=side(f,re),b=side(d,re)
   if(a&&b&&a[1]!==b[1])out.push({code,msg,words:[a[0],b[0]]})
  }else [f,d].forEach((t,i)=>{for(const m of t.matchAll(re))out.push({code,msg,words:i?[null,m[0]]:[m[0],null]})})
 }
 return out
}

const LabQC={check({findings:f,impression:d}){
if(!f.trim()||!d.trim()||f.length>12000||d.length>12000)return {state:'UNVERIFIED'}
const hits=run(f,d).map(({code,msg,words})=>({code,msg:msg+' · '+words.filter(Boolean).join(' / '),spans:words.flatMap((text,i)=>{if(!text)return [];const start=(i?d:f).indexOf(text);return [{text,start,end:start+text.length,field:i?'impression':'findings'}]})}))
return {state:hits.length?'REVIEW':'NO_MATCH',hits,skip:[]}
}}
return LabQC})()
// Match on equal-length copies. All references returned to the editor use its original text.
const rcFoldChars={'側':'侧','雙':'双','兩':'两','葉':'叶','門':'门','輸':'输','腎':'肾','動':'动','脈':'脉','總':'总','頸':'颈','內':'内','頜':'颌','竇':'窦','顳':'颞','橈':'桡','脛':'胫','關':'关','節':'节','腦':'脑','顱':'颅','額':'额','頂':'顶','頰':'颊','鎖':'锁','臟':'脏','膚':'肤','髖':'髋','腸':'肠','結':'结','積':'积','腫':'肿','見':'见','顯':'显','無':'无','確':'确','變':'变','異':'异','術':'术','後':'后','發':'发','擴':'扩','張':'张','狹':'狭','鈣':'钙','濃':'浓','陰':'阴','與':'与','對':'对','稱':'称','長':'长','徑':'径','廣':'广','單':'单','處':'处','較':'较','歷':'历','複':'复'}
function rcFold(t){
 return t.replace(/[\u3400-\u9fff]/g,x=>rcFoldChars[x]||x)
  .replace(/([左右]侧?)([上中下])肺叶/g,'$1肺$2叶')
  .replace(/[０-９Ａ-Ｚａ-ｚ．＊]/g,x=>String.fromCharCode(x.charCodeAt(0)-65248))
}
// Pair a single explicit lesion. Generic side rules cannot distinguish adjacent
// structures, phase or a second lobe introduced after a comma.
function focus432(result,F,D,thyroid){
 const site=thyroid?'甲状腺':'肾'
 const feature=thyroid?/结节/:/强化(?:灶|结节)/
 const title=thyroid?'甲状腺结节':'肾强化灶'
 if(!D.value.includes(site)||!feature.test(D.value))return
 function scan(el){
  const out=[]
  let prev=false
  for(const m of el.value.matchAll(/[^。；;！\n，,]+/g)){
   const t=m[0], inherited=thyroid&&prev&&/[，,]/.test(el.value[m.index-1])&&/^[左右]侧?叶/.test(t)
   prev=thyroid&&t.includes(site)
   if(!feature.test(t)||(!inherited&&!t.includes(site)))continue
   const invalid=thyroid?/甲状旁腺|颈部淋巴结|淋巴结|叶后方|腺旁/:/肾(?:脏)?(?:上腺|周|门|盂|盏|动脉|静脉)|输尿管/
   if(invalid.test(t))continue
   const match=thyroid?t.match(/甲状腺([左右])侧?叶|([左右])(?:侧|叶)?甲状腺|^([左右])侧?叶/):t.match(/([左右])侧?肾(?:脏)?/)
   const side=match&&match.slice(1).find(Boolean)
   const loc=(t.match(/上极|中部|下极|峡部/)||[''])[0]
   const prefix=el.value.slice(Math.max(0,m.index-40),m.index).split(/[。；;\n]/).pop()
   const phaseLead=prefix.match(/(?:^|[，,])(?:增强)?(动脉期|静脉期|门脉期|延迟期|皮质期|实质期|髓质期|平扫)[，,]$/)
   const phases=t.match(/动脉期|静脉期|门脉期|延迟期|皮质期|实质期|髓质期|平扫/g)||[]
   if(!phases.length&&phaseLead)phases.push(phaseLead[1])
   const phase=phases[0]||''
   const sites=t.match(/上极|中部|下极/g)||[]
   const separate=!thyroid&&sites.length===2&&/(?:上极|中部|下极)(?:及|和|、|与)(?:上极|中部|下极)各/.test(t)
   const uncertain=/未见|未及|未发现|未显示|未示|未明确|未检出|无明显|无强化|无结节|否认|不除外|排除|可能|疑似|可疑|考虑|待定|待排|既往|上次|术后|切除|前次|双|两侧|多发|分别|[?？]/.test(t)||
    (match&&match.index>t.search(feature))||(/左|右/.test(t)&&!side)||
    (thyroid?/肺|乳腺|腮腺/.test(t):/肝|胰|脾|肺|胆囊/.test(t))||
    (/既往|上次|前次|病史/.test(prefix)&&!/^本次/.test(t))||
    (t.match(/[左右]/g)||[]).length>1||(sites.length>1&&!separate)||phases.length>1
   for(const part of separate?sites:[loc])out.push({side,loc:part,phase,type:t.match(feature)[0],uncertain,ref:{el,t,pos:m.index,sideWord:match?match[0]:site,sidePos:match?match.index:t.indexOf(site)}})
  }
  return out
 }
 const a=scan(F),b=scan(D)
 if(!b.length)return
 const exact=(p,q)=>p.side&&p.side===q.side&&p.loc===q.loc&&p.phase===q.phase&&p.type===q.type&&!p.uncertain&&!q.uncertain
 const both=a.length===1&&b.length===1, x=a[0],y=b[0]
 const compatible=both&&x.side&&y.side&&!x.uncertain&&!y.uncertain&&x.loc===y.loc&&x.phase===y.phase&&x.type===y.type
 const resolved=b.length===1&&a.filter(p=>exact(p,y)).length===1
 const isthmus=both&&x.loc==='峡部'&&y.loc==='峡部'&&!x.side&&!y.side
 const relevant=h=>{
  if(thyroid)return /^甲状腺结节(?:侧别|部位)不同/.test(h.msg)
  if(/^肾脏侧别不一致/.test(h.msg))return true
  return /^肾结节(?:侧别|部位)不同/.test(h.msg)&&h.refs.some(r=>/强化结节/.test(r.sideWord||''))
 }
 // Preserve independent findings, including size, polarity and omissions.
 result.hits=result.hits.filter(h=>!relevant(h))
 if(compatible&&x.side!==y.side){
  result.hits.push({i:0,msg:title+'侧别不同，请核对是否同一病灶',refs:[x.ref,y.ref]})
 }else if(both&&x.side&&x.side===y.side&&x.loc&&y.loc&&x.loc!==y.loc&&x.phase===y.phase&&x.type===y.type&&!x.uncertain&&!y.uncertain){
  result.hits.push({i:9,msg:title+'部位不同，请核对是否同一病灶',refs:[x.ref,y.ref]})
 }else if(!resolved&&!isthmus&&!result.skip.some(m=>m.includes(title))){
  result.skip.push(title+'未能按部位、侧别或期相唯一配对，请人工核对')
 }
}
// Only compare uniquely paired, explicit statements. Neither field is authoritative.
function focus461(result,F,D){
 const ref=(el,word,p)=>({el,t:el.value,pos:0,sideWord:word,sidePos:p})
 const warn=(msg,...refs)=>result.hits.push({i:46,msg:msg+'，请核对原图及两栏文字',refs})
 const ambiguous=/未见|未发现|不除外|不能|无明显|未提示|否认|排除|疑似|可能|考虑|似有|可疑|待排|[?？]|既往|原有|前片|较前|对比|上次|陈旧|术后|双侧|否定|未发现|未示|不支持|不考虑|不能除外|除外|不伴|未及|可排除|无确切/
 function single(el,pattern,anchor){
  const all=[...el.value.matchAll(pattern)]
  if(all.length!==1||[...el.value.matchAll(anchor)].length!==1)return
  const m=all[0], clause=el.value.slice(0,m.index).split(/[，,。；;\n]/).pop()+el.value.slice(m.index).split(/[。；;\n]/)[0]
  if(ambiguous.test(clause)||/(?:无|非|未|不|及|和|、|[左右]侧?|[左右]侧?及)$/.test(clause.split(m[0])[0].trim()))return
  return {m,r:ref(el,m[0],m.index)}
 }
 function rib(el){
  const x=single(el,/([左右])侧?\s*(?:第\s*)?([0-9一二三四五六七八九十][0-9一二三四五六七八九十、,，至~～—\-－\s]{0,65}?)\s*(?:前|后|腋)?肋(?:骨)?(?:前段|后段|腋段|前支|后支|前弓|后弓)?(?:骨皮质)?(?:连续性中断|中断|骨折|折)/g,/肋/g)
  if(!x)return
  const ids=new Set(),num=s=>/^\d+$/.test(s)?Number(s):'零 一 二 三 四 五 六 七 八 九 十 十一 十二'.split(' ').indexOf(s)
  for(const group of x.m[2].trim().split(/[、,，]/)){
   const pair=group.split(/[至~～—\-－]/).map(n=>num(n.trim()))
   if(pair.length>2||pair.some(n=>n<1||n>12))return
   const [a,b=a]=pair
   if(a>b)return
   for(let i=a;i<=b;i++)ids.add(i)
  }
  return {ids,side:x.m[1],r:x.r}
 }
 const a=rib(F),b=rib(D)
 if(a&&b&&a.side===b.side&&[...b.ids].some(i=>!a.ids.has(i)))
  warn(a.side+'侧肋骨编号不一致，所见为 '+[...a.ids].join('、')+'，诊断为 '+[...b.ids].join('、'),a.r,b.r)
 const talus=el=>single(el,/([左右])侧?距骨(?:([内外])侧穹隆|穹隆([内外])侧)下?[^，,。；;\n内外无未不]{0,12}水肿/g,/距骨/g)
 const l=talus(F),r=talus(D)
 if(l&&r&&l.m[1]===r.m[1]&&(l.m[2]||l.m[3])!==(r.m[2]||r.m[3]))
  warn(l.m[1]+'距骨穹隆水肿内外侧不一致',l.r,r.r)
 function compareSide(pattern,anchor,label,old){
  const x=single(F,pattern,anchor),y=single(D,pattern,anchor)
  if(!x||!y||x.m[1]===y.m[1])return
  const prev=result.hits.findIndex(h=>h.msg==='诊断有'+old+'，所见未匹配对应词，请核对原文'||h.msg===old+'侧别不同，请核对是否同一病灶')
  if(prev>=0)result.hits.splice(prev,1)
  warn(label+'侧别不一致，所见为'+x.m[1]+'侧，诊断为'+y.m[1]+'侧',x.r,y.r)
 }
 compareSide(/([左右])侧?上颌窦内?(?:可见|见|有|伴有|伴)?(?:少量|短|小)?(?:液平|积液)/g,/(?:液平|积液)/g,'上颌窦液平或积液','上颌窦积液')
 compareSide(/([左右])侧?颈内动脉起始段(?:局部|局限性|轻度|明显)?(?:管腔)?(?:变细|狭窄)/g,/变细|狭窄/g,'颈内动脉起始段变细或狭窄','颈内动脉狭窄')
 function nodules(el){
  const out={}
  if((el.value.match(/结节/g)||[]).length!==2)return
  for(const s of el.value.matchAll(/[^。；;\n]+/g)){
   const t=s[0]
   if(!t.includes('结节'))continue
   if(ambiguous.test(t)||/多发|多个|多枚|数枚|混合|部分实性|非实性|实性成分|双肺|两肺|[×*~～]|范围|最大|分别|增大|缩小|稳定/.test(t))return
   const places=[...t.matchAll(/([左右])肺([上中下])叶/g)]
   if(!places.length||new Set(places.map(x=>x[0])).size!==1||(t.match(/[左右]/g)||[]).length!==places.length||(t.match(/[上中下]叶/g)||[]).length!==places.length)return
   const entries=[...t.matchAll(/(实性|磨玻璃(?:密度)?)结节(?:[（(]\s*IM\s*\d+\s*[）)])?\s*[，,]?\s*(?:直径|大小|径)?约?\s*(\d+(?:\.\d+)?)\s*(mm|cm|毫米|厘米)(?![a-zA-Z²³])/gi)]
   if(entries.length!==(t.match(/结节/g)||[]).length||(t.match(/mm|cm|毫米|厘米/gi)||[]).length!==entries.length)return
   for(const m of entries){
    const key=m[1]==='实性'?'solid':'ground'
    if(out[key]||!(Number(m[2])>0))return
    out[key]={place:places[0][0],size:Number(m[2])*(/cm|厘米/i.test(m[3])?10:1),r:ref(el,m[0],m.index+s.index)}
   }
  }
  if(out.solid&&out.ground&&out.solid.place===out.ground.place)return out
 }
 const f=nodules(F),d=nodules(D),eq=(u,v)=>Math.abs(u.size-v.size)<1e-6
 if(f&&d&&f.solid.place===d.solid.place&&!eq(f.solid,f.ground)&&eq(f.solid,d.ground)&&eq(f.ground,d.solid))
  warn(f.solid.place+'实性与磨玻璃结节尺寸疑似对调',f.solid.r,d.solid.r,f.ground.r,d.ground.r)
}
// Feedback categories contain no free text. They never suppress a warning.
const topics47=['距骨方位','掌跖骨编号','肋骨编号','侧别','节段','尺寸单位','标点','重复强化','模板占位','两栏匹配']
function category47(msg){
 if(msg.includes('距骨穹隆'))return topics47[0]
 if(/[掌跖]骨编号/.test(msg))return topics47[1]
 if(msg.includes('肋骨编号'))return topics47[2]
 if(/侧别|左右侧/.test(msg))return topics47[3]
 if(/节段|椎间盘/.test(msg))return topics47[4]
 if(/尺寸|单位|漏写 mm/.test(msg))return topics47[5]
 if(/标点|句号/.test(msg))return topics47[6]
 if(/未强化.*重复/.test(msg))return topics47[7]
 if(/占位|待填/.test(msg))return topics47[8]
 if(/未匹配|可能相关的措辞/.test(msg))return topics47[9]
 return ''
}
function focus47(result,F,D){
 const ref=(el,m)=>({el,t:el.value,pos:0,sideWord:m[0],sidePos:m.index})
 const add=(msg,...refs)=>result.hits.push({i:47,msg,refs})
 const clean=t=>!/(?:无|未|不|排除|除外|否认|疑|可能|待查|[?？]|既往|原有|前片|较前|对比|上次|陈旧|术后|双侧|两侧|多发)/.test(t)
 function site(el,re,anchor){
  const t=el.value
  if([...t.matchAll(anchor)].length!==1)return
  const m=re.exec(t)
  if(!m)return
  const before=t.slice(0,m.index).split(/[。；;\n]/).pop(),after=t.slice(m.index).split(/[。；;\n]|[，,]\s*(?:余踝周|踝周|周围软组织|跟腱|皮下软组织|(?:断端)?(?:未见|无)(?:明显)?移位)/)[0]
  if(!clean(before+after)||/[左右]/.test(before)||/[左右]/.test(after.slice(1))||/[、及和]\s*$/.test(before))return
  return {m,r:ref(el,m),after}
 }
 function talus(el){
  const x=site(el,/([左右])侧?距骨(?:([内外])侧穹隆|穹隆下?([内外])侧)下?/,/距骨/g)
  if(!x||/内外侧|外内侧|内、外|外、内/.test(x.after))return
  const tail=x.after.slice(x.m[0].length)
  if(/[内外]侧|[，,](?:[^，,]{0,6})(?:胫骨|跟骨|韧带)/.test(tail))return
  const edema=/^[^，,]{0,18}水肿/.test(tail)
  const signal=/^[^，,]{0,20}(?:脂抑|压脂|抑脂)?T\s*[12](?:WI|W)?\s*(?:呈|稍|为|略)?[高低]信号/i.test(tail)
  if(edema||signal)return {...x,edema,dir:x.m[2]||x.m[3]}
 }
 // Avoid a generic "unmatched" advisory only when the exact context is unique.
 function matched(key){
  const k=result.hits.findIndex(h=>h.i===17&&h.msg==='诊断有'+key+'，所见未匹配对应词，请核对原文')
  if(k>=0)result.hits.splice(k,1)
 }
 const fluid=/(?:^|[。；;，,\n])\s*盆腔内?(?:可见|见|有)(?:少量|少许|微量)液体密度影?\s*(?=[。；;，,\n]|$)/
 if(fluid.test(F.value)&&/(?:^|[。；;，,\n])\s*盆腔(?:少量|少许|微量)积液\s*(?=[。；;，,\n]|$)/.test(D.value)&&[F,D].every(e=>(e.value.match(/盆腔/g)||[]).length===1))matched('盆腔积液')
 const artery=t=>t.match(/(?:^|[。；;，,\n])\s*([左右])侧?颈内动脉起始段(?:局部|局限性)?(?:管腔)?(?:变细|狭窄)\s*(?=[。；;，,\n]|$)/)
 const fa=artery(F.value),da=artery(D.value)
 if(fa&&da&&fa[1]===da[1]&&[F,D].every(e=>(e.value.match(/颈内动脉/g)||[]).length===1))matched('颈内动脉狭窄')
 const u=talus(F),v=talus(D)
 if(u&&v&&(u.edema||v.edema)&&u.m[1]===v.m[1]&&u.dir!==v.dir&&!result.hits.some(h=>h.msg.includes('距骨穹隆')))
  add(u.m[1]+'距骨穹隆内外侧不一致，所见为'+u.dir+'侧，诊断为'+v.dir+'侧，请核对是否同一处',u.r,v.r)
 function digit(el){
  const x=site(el,/([左右])侧?(?:足部?|手部?)?\s*第\s*([1-5一二三四五])\s*([掌跖])骨/,/[掌跖]骨/g)
  if(!x||/(?:[、和及]|至|[-~～])\s*第?[一二三四五1-5]|第[一二三四五1-5][、和及]/.test(x.after))return
  const t=x.after.slice(x.m[0].length)
  if(!/^(?:头部?|颈部?|基底部?|近端|远端|中段|骨干|干)?(?:局部)?(?:可见|见|呈)?(?:骨折|裂纹骨折|线[样状]透亮影|骨皮质(?:连续性)?中断|骨折线)/.test(t))return
  return {...x,n:Number(x.m[2])||'零一二三四五'.indexOf(x.m[2])}
 }
 const a=digit(F),b=digit(D)
 if(a&&b&&a.m[1]===b.m[1]&&a.m[3]===b.m[3]&&a.n!==b.n&&/骨折/.test(b.after)){
  if((F.value+D.value).match(/骨折/g)?.length===1){
   const generic=result.hits.findIndex(h=>h.msg==='骨折 · 所见有可能相关的措辞，请核对是否对应')
   if(generic>=0)result.hits.splice(generic,1)
  }
  add(a.m[1]+'侧'+a.m[3]+'骨编号不一致，所见第'+a.n+'，诊断第'+b.n+'，请核对原图',a.r,b.r)
 }
 for(const el of [F,D]){
  const field=el===F?'所见':'诊断'
  const placeholder=/(?:[（(【]\s*(?:待填(?:写)?|待补(?:充)?)\s*[）)】]|(?:待填写|待填|待补充)\s*(?:mm|cm|HU|毫米|厘米))/i.exec(el.value)
  if(placeholder&&!result.hits.some(h=>/占位|待填/.test(h.msg)&&h.refs.some(r=>r.el===el)))
   add(field+'含待填占位项，请核对原始资料',ref(el,placeholder))
  const unit=/\d+(?:\.\d+)?\s*[,，、]\s*(?:mm|cm|毫米|厘米)(?![a-z])/i.exec(el.value)
  if(unit){
   const at=result.hits.findIndex(h=>h.msg==='疑似漏写 mm，请核对尺寸'&&h.refs.some(r=>{
    const i=r.pos+(r.sidePos??r.unitPos??r.measurePos??0)
    return r.el===el&&i+(r.sideWord||"").length>unit.index&&i<unit.index+unit[0].length
   }))
   if(at>=0)result.hits.splice(at,1)
   add(field+'数值与单位之间有多余标点，请核对尺寸',ref(el,unit))
  }
  const dup=/。{2,}|，{2,}|；{2,}/.exec(el.value)
  if(dup)add(field+'有重复标点，请核对',ref(el,dup))
  const repeated=/(?:未见|未|无)(?:明显)?强化\s*[,，]\s*(?:直径|大小|长径|径)?约?\s*\d+(?:\.\d+)?(?:\s*[×x*]\s*\d+(?:\.\d+)?)?\s*(?:mm|cm|毫米|厘米)\s*[,，]\s*(?:未见|未|无)(?:明显)?强化/i.exec(el.value)
  if(repeated)add(field+'同一测量前后均有未强化表述，可能重复，请核对',ref(el,repeated))
 }
}
function combined(origF,origD){
 const F={value:rcFold(origF.value)},D={value:rcFold(origD.value)}

 const result=inspect(F,D), extra=lab15.check({findings:F.value,impression:D.value})
 for(const h of extra.hits||[]){
 const refs=h.spans.map(s=>{let el=s.field==='findings'?F:D;return {el,t:el.value,pos:0,sideWord:s.text,sidePos:s.start}})
 const duplicate=result.hits.some(x=>refs.length&&refs.every(r=>x.refs.some(y=>{
 const word=y.sideWord||y.unitWord||y.measure||'',start=y.pos+(y.sidePos??y.unitPos??y.measurePos??0)
 return y.el===r.el&&word&&start<r.sidePos+r.sideWord.length&&r.sidePos<start+word.length
 })))
 if(!duplicate)result.hits.push({i:15,msg:h.msg,refs})
 }
 focus432(result,F,D,false)
 focus432(result,F,D,true)
 focus461(result,F,D)
 focus47(result,F,D)
 const restored=new Set()
 for(const h of result.hits)for(const r of h.refs){
  if(restored.has(r))continue
  restored.add(r)
  r.el=r.el===F?origF:origD
  r.t=r.el.value.slice(r.pos,r.pos+r.t.length)
  for(const [word,offset] of [['sideWord','sidePos'],['measure','measurePos'],['unitWord','unitPos']]){
   if(r[word]&&Number.isInteger(r[offset]))r[word]=r.t.slice(r[offset],r[offset]+r[word].length)
  }
 }
 return result
}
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
