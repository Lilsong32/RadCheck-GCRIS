using System;
using System.Linq;
using System.Collections.Generic;
using System.Text.RegularExpressions;

// Memory candidates are deliberately stricter than the live review prompts.
static class Match432 {
 static readonly Regex Lumbar=new Regex(@"腰\s*([一二三四五1-5])\s*(?:[-–—－/／⁄]\s*)?(腰|骶)?\s*([一二三四五1-5])(?![一二三四五六七八九十\d])");
 static int Num(string x){int i="零一二三四五".IndexOf(x,StringComparison.Ordinal);return i>0?i:Int32.Parse(x);}
 public static string Levels(string s){
  return Lumbar.Replace(s,m=>{
   if(!Regex.IsMatch(m.Value,"[一二三四五骶]")&&!Regex.IsMatch(m.Value,"[-–—－/／⁄]"))return m.Value;
   int a=Num(m.Groups[1].Value),b=Num(m.Groups[3].Value);
   if(m.Groups[2].Value=="骶")return a==5&&b==1?"L5/S1":m.Value;
   return b==a+1?"L"+a+"/"+b:m.Value;
  });
 }
 static readonly Regex Renal=new Regex(@"([左右])侧?肾(?:脏)?(?!上腺|周|门|盂|盏|动脉|静脉)");
 static readonly Regex Thyroid=new Regex(@"甲状腺([左右])侧?叶|([左右])(?:侧|叶)?甲状腺");
 static readonly Regex Phase=new Regex("动脉期|静脉期|门脉期|延迟期|皮质期|实质期|髓质期|平扫");
 static readonly Regex Position=new Regex("上极|中部|下极|峡部");
 static readonly Regex Risk=new Regex(@"未见|未及|未发现|未示|未显示|未明确|未检出|无明显|无强化|否认|排除|不除外|术后|切除|既往|上次|前次|可能|考虑|疑似|待定|待排|双|两侧|多发|分别|甲状旁腺|后方|肾上腺|肾周|输尿管|淋巴结|[?？]");
 static string Side(string[] lines,bool thyroid,out string signature){
  signature="";
  var candidates=lines.Where(t=>thyroid?t.Contains("甲状腺")&&t.Contains("结节"):t.Contains("肾")&&Regex.IsMatch(t,"强化(?:结节|灶)")).ToArray();
  if(candidates.Length!=1)return "";
  var s=candidates[0];
  var m=(thyroid?Thyroid:Renal).Match(s);
  if(!m.Success||Risk.IsMatch(s)||Regex.Matches(s,"[左右]").Count!=1||
    Regex.IsMatch(s,thyroid?"肺|乳腺|腮腺|无结节|可疑":"肝|胰|脾|肺|胆囊|可疑")||
    m.Index>s.IndexOf(thyroid?"结节":"强化",StringComparison.Ordinal)||
    Phase.Matches(s).Count>1||Position.Matches(s).Count>1||Regex.IsMatch(s,@"[，,、]"))return "";
  signature=Position.Match(s).Value+"|"+Phase.Match(s).Value+"|"+(s.Contains("结节")?"结节":"灶");
  return m.Value.Contains("左")?"左":"右";
 }
 public static void Add(Dictionary<string,string> result,string[] f,string[] d,bool thyroid){
  string x,y;string a=Side(f,thyroid,out x),b=Side(d,thyroid,out y);
  if(a!=""&&b!=""&&a!=b&&x==y)
    result["侧别 · "+(thyroid?"甲状腺结节":"肾强化灶")]="所见为"+a+"，诊断为"+b+"，请核对是否同一处";
 }
}
