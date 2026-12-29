using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Text.RegularExpressions;
using System.IO;
using System.Security.Cryptography;
using System.Web.Script.Serialization;
using System.Windows.Forms;
using System.Threading;
using System.Drawing;

sealed class Revision {
 public readonly string A,B,Time;
 public readonly int Index;
 public Revision(string a,string b,int index){A=a;B=b;Time=DateTime.Now.ToString("HH:mm:ss");Index=index;}
 public override string ToString(){return "第 "+Index+" 稿    "+Time;}
}
sealed class Trail {
 public readonly List<Revision> Items=new List<Revision>();
 public string Status="等待两栏填写";
 public Revision Last{get{return Items.LastOrDefault();}}
 int serial;
 public void Clear(){Items.Clear();serial=0;Status="已清空本次轨迹";}
 public static string Trim(string x){return Regex.Replace((x??"").Trim(),@"\s+","");}
 static string Clean(string t){return Regex.Replace(t.Trim(),@"\r\n?","\n");}
 public static bool Sensitive(string t){
  return Regex.IsMatch(t,@"姓名|患者编号|身份证|医院|住址|联系电话|手机号|门诊号|申请号|住院号|检查号|病历号|报告医|审核医|患者[：:]|出生日期|https?://|@|(?:\d[ -]*){7,}|(?:19|20)\d\d[-./年]\d{1,2}[-./月]\d{1,2}");
 }
 public bool Take(string a,string b){
  a=Clean(a);b=Clean(b);
  if(a==""||b==""||a.Length+b.Length>12000||Sensitive(a+"\n"+b)){
   Clear();Status=(a==""||b=="")?"等待两栏填写":"疑似身份信息或过长，未跟踪";return false;
  }
  var last=Last;
  if(last!=null&&Trim(a)==Trim(last.A)&&Trim(b)==Trim(last.B))return false;
  Items.Add(new Revision(a,b,++serial));
  if(Items.Count>40)Items.RemoveAt(1);
  Status=serial>40?"保留首稿及最近 39 稿":"仅在本次窗口保留原文";
  return true;
 }
 public static bool CloseText(string x,string y){
  x=Trim(x);y=Trim(y);if(x==y)return true;
  if(x.Length<3||y.Length<3)return false;
  var pairs=new Dictionary<string,int>();
  for(int i=1;i<x.Length;i++){var s=x.Substring(i-1,2);int n;pairs.TryGetValue(s,out n);pairs[s]=n+1;}
  int hits=0;
  for(int i=1;i<y.Length;i++){var s=y.Substring(i-1,2);int n;if(pairs.TryGetValue(s,out n)&&n>0){pairs[s]--;hits++;}}
  return 2.0*hits/(x.Length+y.Length-2)>=.52;
 }
 public static string Lines(string t){return t.Replace("\n","\r\n");}
 public static string Diff(string x,string y){
  if(Trim(x)==Trim(y))return "（未修改）";
  int n=0,m=0,l=Math.Min(x.Length,y.Length);
  while(n<l&&x[n]==y[n])n++;
  while(n+m<l&&x[x.Length-1-m]==y[y.Length-1-m])m++;
  // Prefer intact level/measure tokens over a split leading letter or digit.
  if(n>0&&Char.IsHighSurrogate(x[n-1]))n--;
  if(n>0&&n+m==l&&Regex.IsMatch(x[n-1].ToString(),"[a-zA-Z0-9]")){
   int alt=n;
   while(alt>0&&Regex.IsMatch(x[alt-1].ToString(),"[a-zA-Z0-9]")&&x[x.Length-m-1]==y[y.Length-m-1]){alt--;m++;n--;}
  }
  if(n>0&&n+m==l&&Char.IsLowSurrogate(x[n-1])&&x[x.Length-m-1]==y[y.Length-m-1]){n--;m++;}
  if(m>0&&Char.IsLowSurrogate(x[x.Length-m]))m--;
  string before=x.Substring(n,x.Length-n-m),after=y.Substring(n,y.Length-n-m);
  var prefix=x.Substring(Math.Max(0,n-20),Math.Min(n,20));
  var suffix=x.Substring(x.Length-m,Math.Min(20,m));
  return Lines((before==""?"新增":after==""?"删除":"修改")+"   ·   原文第 "+(n+1)+" 字处\r\n原    "+prefix+"【"+before+"】"+suffix+"\r\n现    "+prefix+"【"+after+"】"+suffix);
 }
}
// Only fixed pattern IDs or exact two-column fingerprints are allowed on disk.
static class Patterns {
 static readonly string[] organs={"肺","肾","肾上腺","乳腺","甲状腺","卵巢","肩关节","膝关节","髋关节","胸腔","输尿管"};
 static readonly string[] findings={"结节","结石","囊肿","积液","骨折","肿块","积气"};
 static readonly string[] discs={"突出","膨出","脱出"};
 static readonly Regex level=new Regex(@"(?<![A-Z0-9])([LCT])(\d{1,2})[/／\-–]([LCTS]?)(\d{1,2})(?![0-9])",RegexOptions.IgnoreCase);
 static string[] Sent(string text){return Regex.Split(Regex.Replace(text,@"[ \t　]",""),@"[。；;\r\n！？]+").Where(x=>x.Length>0).ToArray();}
 static bool Uncertain(string t){return Regex.IsMatch(t,"未见|不见|否认|排除|无明显|未发现|术后|既往|疑似|可能|未提示|不除外|双侧|双肺|双肾|[无否]");}
 static Dictionary<string,string> Levels(string t,string word){
  var r=new Dictionary<string,string>();
  foreach(var s in Sent(Match432.Levels(t))){
   if(!s.Contains("椎间盘")||!s.Contains(word)||Uncertain(s)||discs.Count(w=>s.Contains(w))!=1)continue;
   foreach(Match m in level.Matches(s.ToUpperInvariant())){
    var a=m.Groups[1].Value;var b=m.Groups[3].Value;
    if(b==a)b="";
    r[a+m.Groups[2].Value+"/"+b+m.Groups[4].Value]=a;
   }
  }
  return r;
 }
 static string Side(string s,string organ){
  if(Uncertain(s)||s.Contains("双")||s.Contains("两")||s.Contains("分别"))return "";
  var m=Regex.Match(s,@"([左右])侧?"+organ+(organ=="肾"?"(?!上腺)":""));
  if(!m.Success||Regex.Matches(s,"[左右]").Count!=1)return "";
  return m.Groups[1].Value;
 }
 static string OneMeasure(string s){
  var m=Regex.Match(s,@"(\d{1,3}(?:\.\d{1,3})?)(mm|cm|毫米|厘米)",RegexOptions.IgnoreCase);
  if(!m.Success||Regex.Matches(s,@"\d+(?:\.\d+)?").Count!=1||Regex.IsMatch(s,@"[×~～<>]|多发|较前|前次|短径|距离|层厚|直径范围|其余|数枚|分别|散在"))return null;
  decimal v;
  if(!Decimal.TryParse(m.Groups[1].Value,System.Globalization.NumberStyles.AllowDecimalPoint,System.Globalization.CultureInfo.InvariantCulture,out v)||v<=0)return null;
  return (v*(Regex.IsMatch(m.Groups[2].Value,"cm|厘米",RegexOptions.IgnoreCase)?10:1)).ToString("0.###",System.Globalization.CultureInfo.InvariantCulture);
 }
 public static Dictionary<string,string> Detect(string a,string b){
  var r=new Dictionary<string,string>();
  foreach(var word in discs){
   var left=Levels(a,word);var right=Levels(b,word);
   foreach(var k in right.Keys.Except(left.Keys)){
    string region=right[k]=="L"?"腰椎":right[k]=="C"?"颈椎":"胸椎";
    if(!a.Contains(region)&&!left.Values.Contains(right[k]))continue;
    r["节段 · "+region.Substring(0,1)+"椎间盘"+word]="诊断中的 "+k+" 未在所见匹配到同类表述";
   }
  }
  var f=Sent(a);var d=Sent(b);
  Match432.Add(r,f,d,true);
  Match432.Add(r,f,d,false);
  foreach(var organ in organs)foreach(var what in findings){
   if(!a.Contains(what)||!b.Contains(what)||!a.Contains(organ)||!b.Contains(organ))continue;
   var xs=f.Where(s=>s.Contains(organ)&&s.Contains(what)).ToArray();
   var ys=d.Where(s=>s.Contains(organ)&&s.Contains(what)).ToArray();
   if(xs.Length!=1||ys.Length!=1)continue;
   string x=xs[0],y=ys[0],key=organ+what;
   if(organ=="肾"&&what=="结节"&&(x.Contains("强化结节")||y.Contains("强化结节")))continue;
   if(organ=="甲状腺"&&what=="结节"&&(x.Contains("甲状旁腺")||y.Contains("甲状旁腺")))continue;
   if(Regex.IsMatch(x,@"(?:未见|无)(?:明显)?"+what)&&!Uncertain(y)&&!Regex.IsMatch(x,"[，,、]|其余"))
    r["否定 · "+key]="请确认两栏的有无表述";
   string sx=Side(x,organ),sy=Side(y,organ);
   if(sx==""||sy=="")continue;
   if(sx!=sy){
    if(organ!="甲状腺"||what!="结节")r["侧别 · "+key]="所见为"+sx+"，诊断为"+sy+"，请核对是否同一处";
   }
   else{
    var u=OneMeasure(x);var v=OneMeasure(y);
    if(u!=null&&v!=null&&u!=v)r["尺寸 · "+key]="所见 "+u+" mm，诊断 "+v+" mm，请核对部位和测量轴";
   }
  }
  return r;
 }
 public static string Fingerprint(string a,string b){
  byte[] bytes=Encoding.UTF8.GetBytes(new JavaScriptSerializer().Serialize(new[]{Trail.Trim(a),Trail.Trim(b)}));
  using(var sha=SHA256.Create())return Convert.ToBase64String(sha.ComputeHash(bytes));
 }
 public static Dictionary<string,string> Options(Revision first,Revision last){
  var before=Detect(first.A,first.B);var after=Detect(last.A,last.B);
  var result=new Dictionary<string,string>();
  foreach(var p in before)if(!after.ContainsKey(p.Key))result.Add(p.Key,p.Key+"   ·   "+p.Value);
  var exact="精确 · "+(Trail.Trim(first.A)==Trail.Trim(last.A)?"诊断":Trail.Trim(first.B)==Trail.Trim(last.B)?"所见":"两栏");
  result[exact]=exact+"修改   ·   仅原两栏完全重现时提醒";
  return result;
 }
}
sealed class Lesson {
 public string Label{get;set;} public string Signature{get;set;} public string Date{get;set;}
 public override string ToString(){return Date+"    "+Label+(Signature==""?"":"    #"+Signature.Substring(0,6));}
}
sealed class LessonStore {
 public static LessonStore Current=new LessonStore(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"RadCheck","Learn41","confirmed.dat"));
 readonly string path;
 public LessonStore(string value){path=value;}
 T Locked<T>(Func<T> op){
  using(var m=new Mutex(false,@"Local\RadCheckLearn41_Write")){
   try{if(!m.WaitOne(2000))throw new IOException();}catch(AbandonedMutexException){}
   try{return op();}finally{m.ReleaseMutex();}
  }
 }
 List<Lesson> Read(){
  byte[] b;
  try{b=File.ReadAllBytes(path);}catch(FileNotFoundException){return new List<Lesson>();}catch(DirectoryNotFoundException){return new List<Lesson>();}
  var json=Encoding.UTF8.GetString(ProtectedData.Unprotect(b,null,DataProtectionScope.CurrentUser));
  var list=new JavaScriptSerializer().Deserialize<List<Lesson>>(json);
  if(list==null||list.Count>1000||list.Any(x=>x==null||x.Label==null||x.Date==null||x.Signature==null||(x.Signature.Length!=0&&x.Signature.Length!=44)))throw new InvalidDataException();
  return list;
 }
 public List<Lesson> List(){return Locked(()=>Read());}
 void Write(List<Lesson> list){
  Directory.CreateDirectory(Path.GetDirectoryName(path));
  string tmp=path+"."+Guid.NewGuid().ToString("N")+".tmp";
  try{
   var data=Encoding.UTF8.GetBytes(new JavaScriptSerializer().Serialize(list));
   File.WriteAllBytes(tmp,ProtectedData.Protect(data,null,DataProtectionScope.CurrentUser));
   if(File.Exists(path))File.Replace(tmp,path,null);else File.Move(tmp,path);
  }finally{if(File.Exists(tmp))File.Delete(tmp);}
 }
 public bool Remember(Revision old,Revision now,string label){
  if(!Patterns.Options(old,now).ContainsKey(label)||(Trail.Trim(old.A)==Trail.Trim(now.A)&&Trail.Trim(old.B)==Trail.Trim(now.B)))throw new ArgumentException();
  string key=label.StartsWith("精确")?Patterns.Fingerprint(old.A,old.B):"";
  return Locked(delegate{
   var l=Read();if(l.Any(x=>key==""?x.Label==label:x.Signature==key))return false;
   if(l.Count>=1000)throw new IOException();
   l.Add(new Lesson{Date=DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss"),Label=label,Signature=key});Write(l);return true;
  });
 }
 public void Forget(Lesson item){
  Locked(delegate{var l=Read();if(l.RemoveAll(x=>x.Date==item.Date&&x.Label==item.Label&&x.Signature==item.Signature)>0)Write(l);return 0;});
 }
 public string[] Recall(string a,string b){
  try{
   var l=List();if(l.Count==0||a.Length+b.Length>12000||Trail.Sensitive(a+"\n"+b))return new string[0];
   var sig=Patterns.Fingerprint(a,b);var active=Patterns.Detect(a,b);var messages=new List<string>();
   foreach(var item in l){
    if(item.Signature==sig)messages.Add("纠错记忆 · "+item.Label+"，两栏与曾确认修改前一致，请复核");
    else if(item.Signature==""&&active.ContainsKey(item.Label))messages.Add("纠错记忆 · "+item.Label+"，"+active[item.Label]);
   }
   return messages.ToArray();
  }catch{return new[]{"纠错记忆暂不可读，未覆盖原记录。"};}
 }
}
