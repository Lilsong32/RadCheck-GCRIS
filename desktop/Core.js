// Uberon contributors https://obofoundry.org/ontology/uberon CC BY 3.0 https://creativecommons.org/licenses/by/3.0/ + Mondo contributors https://obofoundry.org/ontology/mondo.html CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ | selected IDs and labels, Chinese adaptations by RadCheck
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

function runLocal(encoded){
 const [a,b,preferences,feedback]=JSON.parse(Buffer.from(encoded,'base64').toString('utf8'))
 const f={value:a},d={value:b}
 const {hits,skip,count}=combined(f,d)
 const messages=[...new Set(hits.map(h=>h.msg))]
 console.log(JSON.stringify({messages,skip,count,topics:feedback===true?messages.map(category47):undefined,personal:preferences?rc46.hints(a,b,preferences):undefined}))
}
