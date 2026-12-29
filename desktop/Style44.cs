using System;
using System.Linq;
using System.Text.RegularExpressions;
using System.Collections.Generic;
using System.Web.Script.Serialization;

// Only a closed vocabulary can enter the profile. These are comparisons, not synonyms.
static class Style44 {
 static readonly string[] groups={
  "边界清晰|边界清楚|边界尚清|边缘清晰|边缘清楚|边界较清",
  "边界欠清|边界不清|边界模糊|边缘欠清|边缘模糊|边缘不清",
  "未见明显异常|未见明确异常|未见确切异常|未见异常",
  "未见明显强化|未见明确强化|未见强化",
  "未见明显增大|未见明确增大|未见增大",
  "未见明显|未见明确|未见确切",
  "增强扫描后|增强扫描示|增强后|增强扫描",
  "呈不均匀强化|不均匀强化|强化不均匀",
  "形态大小正常|大小形态正常|形态大小如常|大小形态如常",
  "较前无明显变化|较前未见明显变化|较前相仿|与前片相仿|较前大致相仿",
  "大小约为|大小约|大小为","直径约为|直径约","长径约为|长径约",
  "建议定期复查|建议复查|建议随访|建议随诊|建议随访复查|建议定期随访",
  "建议结合临床|请结合临床|结合临床",
  "可能性较大|可能性大|可能性较高",
  "首先考虑|多考虑|考虑为|考虑",
  "不能除外|不除外|不能排除|不排除",
  "退行性改变|退行性变|退变","术后改变|术后变化",
  "中线结构居中|中线居中","腰椎生理曲度变直|腰椎曲度变直",
  "可见|见","双肺|两肺","散在分布|散在","最大者|较大者"
 };
 static readonly Dictionary<string,int> family=groups.SelectMany((g,i)=>g.Split('|').Select(t=>new{t,i})).ToDictionary(p=>p.t,p=>p.i);
 static readonly Regex rx=new Regex(String.Join("|",family.Keys.OrderByDescending(x=>x.Length).Select(Regex.Escape)));
 static readonly HashSet<string> valid=new HashSet<string>(from g in groups from x in g.Split('|') from y in g.Split('|') where x!=y from c in new[]{"所见","诊断"} select c+"|"+x+"|"+y);
 public static bool Valid(string k){return k!=null&&valid.Contains(k);}
 static string[] Lines(string s){
  return Regex.Split(s??"",@"[。！？；;\r\n]+").Select(Trail.Trim).Where(x=>x.Length>0).ToArray();
 }
 sealed class Line {
  public string Raw,Key;
  public string[] Tokens;
  public Line(string s){
   Raw=s;
   var tags=new List<string>();
   Key=rx.Replace(s,m=>{
    if(m.Value=="见"&&m.Index>0&&"未不罕常偶少".Contains(s[m.Index-1]))return m.Value;
    tags.Add(m.Value);return "\u001f"+family[m.Value]+"\u001e";
   });
   Tokens=tags.ToArray();
  }
 }
 static Dictionary<string,Line> Index(string s){
  var result=new Dictionary<string,Line>();
  foreach(string str in Lines(s)){
   if(str.Length>400||str.Any(Char.IsControl))continue;
   var line=new Line(str);
   if(line.Tokens.Length!=0)result[line.Key]=result.ContainsKey(line.Key)?null:line;
  }
  return result;
 }
 static void Compare(string column,string original,string final,string template,HashSet<string> hits){
  if(Trail.Trim(original)==Trail.Trim(final))return;
  var a=Index(original);var b=Index(final);
  var skip=new HashSet<string>(Lines(template));
  foreach(var pair in a){
   Line x=pair.Value,y;
   if(x==null||!b.TryGetValue(pair.Key,out y)||y==null||skip.Contains(y.Raw)||x.Tokens.Length!=y.Tokens.Length)continue;
   var diff=Enumerable.Range(0,x.Tokens.Length).Where(i=>x.Tokens[i]!=y.Tokens[i]).ToArray();
   if(diff.Length!=1)continue;
   int j=diff[0];
   var id=column+"|"+x.Tokens[j]+"|"+y.Tokens[j];
   if(Valid(id))hits.Add(id);
  }
 }
 public static string[] Changes(ReviewPair p){
  var hits=new HashSet<string>();
  if(!p.OrderOnly){
   Compare("所见",p.Original.A,p.Final.A,p.Template==null?null:p.Template.A,hits);
   Compare("诊断",p.Original.B,p.Final.B,p.Template==null?null:p.Template.B,hits);
  }
  return hits.OrderBy(x=>x,StringComparer.Ordinal).ToArray();
 }
 public static Dictionary<string,string[]> Analyze(IEnumerable<ReviewPair> rows){
  var changes=new Dictionary<string,string[]>();
  foreach(var pair in rows){
   var tags=Changes(pair);
   if(tags.Length==0)continue;
   string k=Patterns.Fingerprint(Patterns.Fingerprint(pair.Original.A,pair.Original.B),Patterns.Fingerprint(pair.Final.A,pair.Final.B));
   if(!changes.ContainsKey(k))changes[k]=tags;
  }
  return changes;
 }
 public static Dictionary<string,int> Count(IEnumerable<string[]> data){
  return data.SelectMany(x=>x).GroupBy(x=>x).ToDictionary(g=>g.Key,g=>g.Count());
 }
}
