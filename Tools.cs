using System;
using System.Text;
using System.Text.RegularExpressions;
using System.Collections.Generic;
using System.Linq;
using System.Globalization;
static class Tools {
 public static readonly Regex Size=new Regex(@"(?<![\d.])\d+(?:\.\d+)?(?:\s*[xX×*乘]\s*\d+(?:\.\d+)?){0,2}\s*(?:mm|cm|毫米|厘米)",RegexOptions.IgnoreCase);
 public static bool Lung(string s){return Regex.IsMatch(s,"肺癌|肺腺癌|肺鳞癌|肺恶性|肺.{0,12}(肿块|占位|结节)|NSCLC",RegexOptions.IgnoreCase);}
 public static string Clean(string s){return Regex.Replace(Regex.Replace(s,@"[ \t]+([，。；、])","$1"),@"[ \t]{2,}"," ").Trim();}
 static string[] Lines(string s){return Regex.Split(s,@"[。；\r\n]+").Select(x=>x.Trim()).Where(x=>x.Length>0).ToArray();}
 public static string Diff(string old,string current){
  if(String.IsNullOrWhiteSpace(old)||String.IsNullOrWhiteSpace(current))return "请同时填写前次和本次所见。";
  var prior=new List<string>(Lines(old));var plus=new List<string>();
  foreach(string t in Lines(current))if(!prior.Remove(t))plus.Add(t);
  return "仅本次出现的句子\r\n"+(plus.Count>0?String.Join("\r\n",plus):"无")+"\r\n\r\n仅前次出现的句子\r\n"+(prior.Count>0?String.Join("\r\n",prior):"无");
 }
 public static string Review(string x,string y){
  var s=new StringBuilder();
  if(String.IsNullOrWhiteSpace(x))s.AppendLine("所见为空。");
  if(String.IsNullOrWhiteSpace(y))s.AppendLine("诊断为空。");
  foreach(var t in new[]{x,y}){
   if(Regex.IsMatch(t,@"[。；，、]{2,}|([\u4e00-\u9fff]{2,8})\1"))s.AppendLine("发现相邻重复文字或标点，请核对。");
   if(Regex.IsMatch(t,@"_{2,}|\?{2,}|待填写|XXX|【\s*】"))s.AppendLine("疑似模板占位符残留。");
  }
  if(x.Trim().Length>0&&y.Trim().Length>0){
   int count;var rules=new LocalRules(System.IO.Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"RadCheck","Lab168"));
   try{
    var hits=rules.Check(x,y,out count);
    s.AppendLine("已唯一匹配 "+count+" 组个人词对，字面冲突 "+hits.Count+" 组。");
    foreach(dynamic h in hits)s.AppendLine(h.reportFindings+" → "+h.reportConclusions);
   }catch{s.AppendLine("个人词库读取失败。");}
  }
  return s.ToString();
 }
 public static string SizeBand(string value){
  if(!Regex.IsMatch(value,"^"+Size.ToString()+"$",RegexOptions.IgnoreCase))return "请核对尺寸格式";
  double d=Regex.Matches(value,@"\d+(?:\.\d+)?").Cast<Match>().Max(m=>Double.Parse(m.Value,CultureInfo.InvariantCulture));
  if(Regex.IsMatch(value,"cm|厘米",RegexOptions.IgnoreCase))d*=10;
  if(d<=0||d>500)return "请核对量值和单位";
  return d.ToString("0.###")+" mm   ·   仅按尺寸对应 "+(d<=10?"T1a":d<=20?"T1b":d<=30?"T1c":d<=40?"T2a":d<=50?"T2b":d<=70?"T3":"T4");
 }
 public static string Evidence(string x,string y){
  string t=x+"\n"+y;
  var s=new StringBuilder("肺癌分期线索   /   请核对原文中的否定、既往和不确定表述。\r\n");
  if(!Lung(t))s.AppendLine("未识别到明确肺部肿瘤线索。");
  if(Regex.IsMatch(t,"术后|放疗|化疗|免疫治疗|新辅助|复发"))s.AppendLine("存在治疗或复发用语，请先确认分期时点。");
  foreach(var group in new[]{"T  原发灶及测量|肿块|占位|结节|肺癌|最大径|实性成分","T  局部侵犯|侵犯|累及|胸膜|胸壁|气管|纵隔|肺不张","N  区域淋巴结|淋巴结|淋巴转移|肺门|隆突下","M  远处病变|转移|播散|胸腔积液|心包积液|对侧肺"}){
   int i=group.IndexOf('|');var rows=Lines(t).Where(l=>Regex.IsMatch(l,group.Substring(i+1))).Distinct().ToArray();
   s.AppendLine().AppendLine(group.Substring(0,i));
   if(rows.Length==0)s.AppendLine("未匹配到相关文字，需人工核对。");
   foreach(string l in rows)s.AppendLine("• "+l);
  }
  var codes=Regex.Matches(t,@"(?i)(?<![a-z0-9])(?:yc|yp|c|p|r)?T(?:is|mi|[0-4x])[a-c]?\s*N[0-3x][ab]?\s*M[01x][abc]?[12]?(?![a-z0-9])");
  foreach(Match code in codes)s.AppendLine("\r\n原文已有分期标记  "+code.Value);
  return s.ToString();
 }
 public static string Calc(int mode,double a,double b,double c){
  if(a<=0||b<=0||Double.IsInfinity(a+b+c)||Double.IsNaN(a+b+c))return "请输入有效正数。";
  if(mode==0)return ((b-a)/a*100).ToString("0.##")+" %";
  if(mode==1)return (b/a).ToString("0.###")+" 倍";
  if(mode==2&&c>0)return (Math.PI/6*a*b*c/1000).ToString("0.##")+" mL";
  if(mode==3&&c>0&&b>a)return (c*Math.Log(2)/Math.Log(b/a)).ToString("0.##")+" 天";
  return "请核对第三项数值，倍增时间要求本次体积大于前次。";
 }
}

