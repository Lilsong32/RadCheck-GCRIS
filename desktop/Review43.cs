using System;
using System.IO;
using System.Linq;
using System.Collections.Generic;
using System.Text;
using System.Text.RegularExpressions;
using Microsoft.VisualBasic.FileIO;

sealed class ReviewPair {
 public readonly Revision Original,Final,Template;
 readonly int[] orderA,orderB;
 static Revision Read(string a,string b,int n){
  if(String.IsNullOrWhiteSpace(a)||String.IsNullOrWhiteSpace(b)||a.Length+b.Length>12000||Trail.Sensitive(a+"\n"+b)||
     ReportVault.Filter(a).Contains("〔隐去〕")||ReportVault.Filter(b).Contains("〔隐去〕")||
     Regex.IsMatch(a+"\n"+b,@"(?:^|\n)\s*(?:\{\\rtf|<\s*(?:p|div|html|body|span|br)\b)",RegexOptions.IgnoreCase))throw new FormatException();
  return new Revision(a.Trim().Replace("\r\n","\n"),b.Trim().Replace("\r\n","\n"),n);
 }
 public ReviewPair(string[] v){
  if(v.Length!=6||v.Any(x=>x==null))throw new FormatException();
  Original=Read(v[0],v[1],1);Final=Read(v[2],v[3],2);
  if(!String.IsNullOrWhiteSpace(v[4])||!String.IsNullOrWhiteSpace(v[5]))Template=Read(v[4],v[5],0);
  if(ChangedA)orderA=OrderMap(Original.A,Final.A);
  if(ChangedB)orderB=OrderMap(Original.B,Final.B);
 }
 public bool ChangedA{get{return Trail.Trim(Original.A)!=Trail.Trim(Final.A);}}
 public bool ChangedB{get{return Trail.Trim(Original.B)!=Trail.Trim(Final.B);}}
 public string Kind{get{return ChangedA?(ChangedB?"两栏修改":"仅改所见"):(ChangedB?"仅改诊断":"无文字变化");}}
 public bool OrderOnly{get{return (orderA!=null||orderB!=null)&&(!ChangedA||orderA!=null)&&(!ChangedB||orderB!=null);}}
 public bool Extensive{get{return (ChangedA&&orderA==null&&!Trail.CloseText(Original.A,Final.A))||(ChangedB&&orderB==null&&!Trail.CloseText(Original.B,Final.B));}}
 public Dictionary<string,string> ReminderOptions(){
  if(OrderOnly||(!ChangedA&&!ChangedB))return new Dictionary<string,string>();
  var map=Patterns.Options(Original,Final);
  // An exact fingerprint is always possible. It is not evidence of a correction.
  return map.Where(p=>!p.Key.StartsWith("精确")).ToDictionary(p=>p.Key,p=>p.Value);
 }
 static string[] Segments(string s){
  return Regex.Split(s??"",@"(?<=[。！？；;])|\r?\n").Select(x=>x.Trim()).Where(x=>x.Length>0).ToArray();
 }
 static int[] OrderMap(string x,string y){
  var a=Segments(x);var b=Segments(y);
  if(a.Length<2||a.Length!=b.Length)return null;
  // Consume each occurrence once, never merge duplicates or compare across columns.
  var positions=new Dictionary<string,Queue<int>>(StringComparer.Ordinal);
  for(int i=0;i<a.Length;i++){
   string t=Trail.Trim(a[i]);Queue<int> q;
   if(!positions.TryGetValue(t,out q))positions[t]=q=new Queue<int>();
   q.Enqueue(i);
  }
  var map=new int[b.Length];bool moved=false;
  for(int j=0;j<b.Length;j++){
   Queue<int> q;
   if(!positions.TryGetValue(Trail.Trim(b[j]),out q)||q.Count==0)return null;
   map[j]=q.Dequeue();moved|=map[j]!=j;
  }
  return moved?map:null;
 }
 // Exact ordered anchors only. A changed block can contain several sites.
 // Never attribute an insertion to a lesion or treat its contents as a rule.
 static string Section(string name,string x,string y,string template,int[] order){
  if(Trail.Trim(x)==Trail.Trim(y))return name+"　未修改\r\n";
  var a=Segments(x);var b=Segments(y);
  if(order!=null){
   var moves=new StringBuilder(name+"　仅调整句序（各句文字和次数相同，请核对上下文）\r\n");
   int count=0;
   for(int j=0;j<order.Length;j++)if(order[j]!=j){
    if(++count>30){moves.AppendLine("其余位置请在对照原文中核对。");break;}
    moves.AppendLine("  原第 "+(order[j]+1)+" 句 → 终第 "+(j+1)+" 句　"+b[j]);
   }
   return moves.AppendLine().ToString();
  }
  if(a.Length>180||b.Length>180)return name+"　分段过多，请在原文中逐段核对。\r\n";
  var defaults=new HashSet<string>(Segments(template).Select(Trail.Trim));
  var u=a.Select(Trail.Trim).ToArray();var v=b.Select(Trail.Trim).ToArray();
  int[,] l=new int[a.Length+1,b.Length+1];
  for(int i=a.Length-1;i>=0;i--)for(int j=b.Length-1;j>=0;j--)
    l[i,j]=u[i]==v[j]?1+l[i+1,j+1]:Math.Max(l[i+1,j],l[i,j+1]);
  var s=new StringBuilder(name+"\r\n");int p=0,q=0,idx=0;
  while(p<a.Length||q<b.Length){
   if(p<a.Length&&q<b.Length&&u[p]==v[q]){p++;q++;continue;}
   int start=p,end=q;
   while(p<a.Length||q<b.Length){
    if(p<a.Length&&q<b.Length&&u[p]==v[q])break;
    if(q==b.Length||(p<a.Length&&l[p+1,q]>=l[p,q+1]))p++;else q++;
   }
   string before=String.Join(" ",a.Skip(start).Take(p-start)),after=String.Join(" ",b.Skip(end).Take(q-end));
   s.AppendLine("  "+(++idx)+"　"+(start==p?"新增":end==q?"删除":"改动"));
   for(int t=start;t<p;t++)s.AppendLine("  原 "+(t+1)+"　"+(defaults.Contains(u[t])?"[与模板同句] ":"")+a[t]);
   for(int t=end;t<q;t++)s.AppendLine("  终 "+(t+1)+"　"+(defaults.Contains(v[t])?"[与模板同句] ":"")+b[t]);
   if(p-start==1&&q-end==1&&!defaults.Contains(u[start])&&Trail.CloseText(before,after))
    s.AppendLine(Trail.Diff(before,after));
   s.AppendLine();
  }
  return s.ToString();
 }
 public string Report(){
  return Kind+"　·　"+(Template==null?"未提供模板，来源未知":"模板只按同栏整句匹配")+
   (Extensive?"　·　变化较大，请核对是否重写或换模板":"")+
   "\r\n按原文顺序列出差异，不推断部位、期相或修改原因。\r\n\r\n"+
   Section("影像学表现",Original.A,Final.A,Template==null?null:Template.A,orderA)+"\r\n"+
   Section("影像学诊断",Original.B,Final.B,Template==null?null:Template.B,orderB);
 }
}
sealed class ReviewBatch {
 public const string Header="原稿分组键,终稿分组键,原稿审核轮次,终稿审核轮次,原稿版本,终稿版本,原稿状态,终稿状态,本人审核,原稿所见,原稿诊断,终稿所见,终稿诊断,模板所见,模板诊断";
 public readonly List<ReviewPair> Pairs=new List<ReviewPair>();
 public int Total,Invalid,Conflict,Unverified;
 public string Summary(){
  return "共 "+Total+" 行　可核对 "+Pairs.Count+"　状态或归属不符 "+Unverified+"　重复或冲突 "+Conflict+"　内容无效 "+Invalid+
   "\r\n仅改所见 "+Pairs.Count(p=>p.ChangedA&&!p.ChangedB)+"　仅改诊断 "+Pairs.Count(p=>!p.ChangedA&&p.ChangedB)+
   "　两栏修改 "+Pairs.Count(p=>p.ChangedA&&p.ChangedB)+"　无变化 "+Pairs.Count(p=>!p.ChangedA&&!p.ChangedB)+"　（改动中仅调序 "+Pairs.Count(p=>p.OrderOnly)+"）";
 }
 public static ReviewBatch Import(Stream src){
  if(src.Length>8*1024*1024)throw new FormatException();
  var rows=new List<string[]>();
  using(var reader=new TextFieldParser(src,new UTF8Encoding(false,true),true)){
   reader.SetDelimiters(",");reader.HasFieldsEnclosedInQuotes=true;
   if(reader.EndOfData||!reader.ReadFields().SequenceEqual(Header.Split(',')))throw new FormatException();
   while(!reader.EndOfData){
    var v=reader.ReadFields();
    if(v.Length!=15||rows.Count>=500)throw new FormatException();
    rows.Add(v);
   }
  }
  var result=new ReviewBatch{Total=rows.Count};
  var counts=new Dictionary<string,int>(StringComparer.OrdinalIgnoreCase);
  foreach(var v in rows){
   foreach(var k in new[]{v[0]+"|"+v[2],v[1]+"|"+v[3]}.Distinct(StringComparer.OrdinalIgnoreCase)){
    int n;counts.TryGetValue(k,out n);counts[k]=n+1;
   }
  }
  foreach(var v in rows){
   if(v.Take(6).Any(x=>!Regex.IsMatch(x,@"^[a-zA-Z0-9._-]{1,80}$"))||v[0]!=v[1]||v[2]!=v[3]||
      String.Equals(v[4],v[5],StringComparison.OrdinalIgnoreCase)||v[6]!="已提交"||v[7]!="已审核"||v[8]!="是"){
    result.Unverified++;continue;
   }
   if(counts[v[0]+"|"+v[2]]!=1){result.Conflict++;continue;}
   try{result.Pairs.Add(new ReviewPair(v.Skip(9).ToArray()));}
   catch(FormatException){result.Invalid++;}
  }
  return result;
 }
}
