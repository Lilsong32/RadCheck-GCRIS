using System;
using System.IO;
using System.Linq;
using System.Text;
using System.Text.RegularExpressions;
using System.Security.Cryptography;
using System.Collections.Generic;
using System.Web.Script.Serialization;

// Only a short excerpt is persisted; editor identity and both full columns live in RAM.
sealed class Correction482 {
 public static readonly string[] Categories={"待分类","侧别","节段","尺寸单位","编号","模板占位","重复文字","标点","两栏匹配","其他"};
 public static readonly string[] Kinds={"未判定","漏检","误报","提示准确","仅改写"};
 public string Kind{get;set;}
 public DateTime Time{get;set;}
 public int Field{get;set;}
 public int Offset{get;set;}
 public string Left{get;set;}
 public string Before{get;set;}
 public string Right{get;set;}
 public string After{get;set;} // null means no safe pairing; empty means deletion.
 public string Category{get;set;}
 public bool Confirmed{get;set;}
 public string Check{get;set;}
 public static string Guess(string t){
  if(Regex.IsMatch(t,@"(?i)[CTLS]\d{1,2}([/~-][CTLS]?\d{1,2})?|[颈胸腰骶]椎?\d"))return "节段";
  if(Regex.IsMatch(t,"[左右]"))return "侧别";
  if(Regex.IsMatch(t,@"(?i)\d\s*(mm|cm|毫米|厘米)|^(mm|cm|毫米|厘米)$"))return "尺寸单位";
  if(Regex.IsMatch(t,@"第[一二三四五六七八九十\d]+"))return "编号";
  if(Regex.IsMatch(t,@"_{2,}|待填|××"))return "模板占位";
  if(Regex.IsMatch(t,@"^[，。；、：,.;:！？]+$"))return "标点";
  if(Regex.IsMatch(t,@"^(.{1,16})\1$"))return "重复文字";
  return Categories[0];
 }
 public static Correction482 Create(string text,int field,int start,string selected,string status){
  if(field<0||field>1||String.IsNullOrWhiteSpace(selected)||selected.Length>200||
     start<0||start>text.Length-selected.Length||text.Substring(start,selected.Length)!=selected)
    throw new FormatException();
  int end=start+selected.Length;
  if(Char.IsLowSurrogate(selected[0])||Char.IsHighSurrogate(selected[selected.Length-1]))throw new FormatException();
  int left=Math.Max(0,start-24),right=Math.Min(text.Length,end+24);
  if(Char.IsLowSurrogate(text[left]))left++;
  if(right<text.Length&&Char.IsLowSurrogate(text[right]))right--;
  return new Correction482{Time=DateTime.Now,Field=field,Offset=start,Left=text.Substring(left,start-left),
   Before=selected,Right=text.Substring(end,right-end),Kind=Kinds[0],Category=Guess(selected),Check=status};
 }
}
sealed class Pending482 {
 public readonly Correction482 Row;
 readonly string[] pair;
 readonly string editor;
 readonly int epoch;
 readonly long deadline;
 public readonly string Path;
 public Pending482(Correction482 row,string[] original,string control,int stamp,long now,string path){
  Row=row;pair=(string[])original.Clone();editor=control;epoch=stamp;deadline=now+60000;Path=path;
 }
 public bool Valid(int stamp,long now){return epoch==stamp&&now<deadline;}
 public bool Same(string[] next){return next[0]==pair[0]&&next[1]==pair[1];}
 // Never search for a similar sentence in the next report. Accept just the selected span.
 public string Candidate(string[] next,string current,int stamp,long now){
  int i=Row.Field;
  if(!Valid(stamp,now)||String.IsNullOrEmpty(editor)||editor!=current||
     next[1-i]!=pair[1-i]||Same(next)||String.IsNullOrWhiteSpace(next[i]))return null;
  string prefix=pair[i].Substring(0,Row.Offset),suffix=pair[i].Substring(Row.Offset+Row.Before.Length);
  if((prefix+suffix).Trim().Length<6)return null;
  string edited=next[i];
  if(!edited.StartsWith(prefix,StringComparison.Ordinal)||!edited.EndsWith(suffix,StringComparison.Ordinal))return null;
  int length=edited.Length-prefix.Length-suffix.Length;
  if(length<0||length>200)return null;
  string result=edited.Substring(prefix.Length,length);
  if(result.Length!=0&&(Char.IsLowSurrogate(result[0])||Char.IsHighSurrogate(result[result.Length-1])))return null;
  return result;
 }
}
sealed class CorrectionStore482 {
 public static readonly CorrectionStore482 Current=new CorrectionStore482(Path.Combine(
  Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"RadCheck","Marks482"));
 readonly string folder;
 static readonly byte[] salt=Encoding.UTF8.GetBytes("RadCheck.GCRIS.Mark.1");
 public CorrectionStore482(string directory){folder=directory;}
 public string Add(Correction482 row){
  Directory.CreateDirectory(folder);
  string name=Path.Combine(folder,Guid.NewGuid().ToString("N")+".rcm");
  Save(name,row,true);return name;
 }
 public void Save(string name,Correction482 row,bool create=false){
  string tmp=name+"."+Guid.NewGuid().ToString("N")+".tmp";
  try{
   byte[] bytes=Encoding.UTF8.GetBytes(new JavaScriptSerializer().Serialize(row));
   File.WriteAllBytes(tmp,ProtectedData.Protect(bytes,salt,DataProtectionScope.CurrentUser));
   if(create)File.Move(tmp,name);else File.Replace(tmp,name,null);
  }finally{if(File.Exists(tmp))File.Delete(tmp);}
 }
 public Correction482 Read(string name){
  if(new FileInfo(name).Length>32768)throw new FormatException();
  var clear=ProtectedData.Unprotect(File.ReadAllBytes(name),salt,DataProtectionScope.CurrentUser);
  var r=new JavaScriptSerializer().Deserialize<Correction482>(Encoding.UTF8.GetString(clear));
  if(r==null||!Correction482.Kinds.Contains(r.Kind)||!Correction482.Categories.Contains(r.Category)||(r.Field!=0&&r.Field!=1)||String.IsNullOrEmpty(r.Before))throw new FormatException();
  return r;
 }
 public Dictionary<string,Correction482> Load(out int skipped){
  var rows=new Dictionary<string,Correction482>();skipped=0;
  if(Directory.Exists(folder))foreach(var path in Directory.GetFiles(folder,"*.rcm")){
   try{rows.Add(path,Read(path));}catch{skipped++;}
  }
  return rows;
 }
 // A strict projection. No serialized log rows, free text, offsets, names or per-event timestamps.
 public static string Summary(IEnumerable<Correction482> entries,DateTime end){
  DateTime since=end.Date.AddDays(-6);
  var rows=entries.Where(x=>x.Time>=since&&x.Time<end.Date.AddDays(1)).ToList();
  return new JavaScriptSerializer().Serialize(new{
   schema="RadCheck-Feedback-4.8.2",from=since.ToString("yyyy-MM-dd"),through=end.Date.ToString("yyyy-MM-dd"),
   total=rows.Count,paired=rows.Count(x=>x.After!=null),confirmed=rows.Count(x=>x.Confirmed),
   daily=Enumerable.Range(0,7).Select(i=>new{date=since.AddDays(i).ToString("yyyy-MM-dd"),count=rows.Count(x=>x.Time.Date==since.AddDays(i))}).ToArray(),
   feedback=Correction482.Kinds.Select(k=>new{kind=k,count=rows.Count(x=>x.Kind==k)}).ToArray(),
   categories=Correction482.Categories.Select(c=>new{category=c,findings=rows.Count(x=>x.Category==c&&x.Field==0),
    impression=rows.Count(x=>x.Category==c&&x.Field==1),missed=rows.Count(x=>x.Category==c&&x.Kind=="漏检"),
    falsePositive=rows.Count(x=>x.Category==c&&x.Kind=="误报"),confirmed=rows.Count(x=>x.Category==c&&x.Confirmed)}).ToArray()
  });
 }
}
