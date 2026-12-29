from pathlib import Path
import csv,json
base=Path(__file__).resolve().parent
with (base/'lexicon.tsv').open(encoding='utf-8-sig') as f:
 rows=list(csv.DictReader(f,delimiter='\t'))
assert len(rows)==len({r['id'] for r in rows})
typos=set('椎间盘突岀 椎间盘突处 椎间盘突出出 椎间盘膨岀 椎间盘膨处 骨折征像 骨折征相 心影增打 心影曾大 肺纹理曾多 肺文里增多 关节间细 黏膜曾厚 肋隔角 肋膈脚 低密渡影 低密度影影 边届 病造 随防 复査 胆襄 胆囊囊 末见 可见见 异尝 缩小小 模湖 模糊糊 清析 清晰晰 曾强扫描 增强打描 平扫扫 照影剂 造形剂 胸腔积夜 肺不涨 肾结市 肾结实 胆囊结市 脊柱侧湾 形态规责 密度曾高 密度减底 透亮渡 轮阔光整 前列腺曾生'.split())
terms=[];mistakes={};bridges=[]
for r in rows:
 c,k=r['canonical'],r['category']
 if k in ('ANAT','DISEASE','SIGN','TERM') and (len(c)>=2 or k=='ANAT'):
  terms.append([c,k,c])
  for alt in r['synonyms'].split('|'):
   if alt in {'脑梗塞','胸水','胸膜腔积液','胸膜腔积气','关节腔积液','关节内积液','桥脑','视丘','肾内结石','肾盂结石','肾盏结石','肾盂积水'}:
    terms.append([alt,k,c])
 if k=='TYPO':
  for t in r['synonyms'].split('|'):
   if t in typos: mistakes[t]=c
 if k=='BRIDGE' and (c,r['bridge_to']) in [('强回声伴声影','肾结石'),('强回声伴声影','胆囊结石'),('肾盂扩张','肾积水'),('磨玻璃结节','肺腺癌')]:
  bridges.append([c,r['bridge_to']])
assert len(bridges)==4 and set(mistakes)==typos
with (base/'extra.tsv').open(encoding='utf8') as f:
 for row in csv.DictReader(f,delimiter='\t'):
  c=row['canonical']
  if not any(t[0]==c for t in terms):terms.append([c,row['category'],c])
data=json.dumps([terms,mistakes,bridges],ensure_ascii=False,separators=(',',':'))
p=base/'Core.js'
s=p.read_text('utf-8-sig')
start='// lexicon-v4:start'
end='// lexicon-v4:end'
if start in s:s=s[:s.index(start)]+s[s.index(end)+len(end):].lstrip('\n')
block=(base/'lexicon-engine.js').read_text('utf-8-sig').replace('/*DATA*/',data)
s=s.replace('function inspect(f,d){',start+'\n'+block.rstrip()+'\n'+end+'\nfunction inspect(f,d){')
p.write_text(s,encoding='utf8',newline='\n')
print(len(rows),len(terms),len(set(t[0] for t in terms)),len(mistakes),len(bridges))
