using System;
using System.Collections.Generic;
using System.Windows.Forms;
using System.Linq;
using System.IO;
using System.Threading;
using System.Text;
using System.Security.Cryptography;
using System.Web.Script.Serialization;
public class PhraseRank {
 public string word {get;set;}
 public int count {get;set;}
 public override string ToString(){return word+"    ·    "+count+" 组";}
}
public class PersonalProfile {
 public PhraseRank[] findings {get;set;}
 public PhraseRank[] impression {get;set;}
 public int records {get;set;}
 public int forms {get;set;}
 public static PhraseRank[] Rank(PhraseRank[] list,string prefix,string field,Dictionary<string,int> selected){
  return list.Where(p=>p.word.StartsWith(prefix,StringComparison.Ordinal))
   .OrderByDescending(p=>p.count+Math.Min(20,selected.ContainsKey(field+p.word)?selected[field+p.word]*2:0))
   .ThenByDescending(p=>p.word.Length).Take(40).ToArray();
 }
}
partial class Desk{
 void StyleMemory(){
  var page=Page("用语记忆",50,53,-100,58);
  var field=new ComboBox{Width=120,DropDownStyle=ComboBoxStyle.DropDownList};
  field.Items.AddRange(new[]{"影像所见","诊断意见"});field.SelectedIndex=0;
  var query=new TextBox{Width=210};
  var choices=new ListBox{Dock=DockStyle.Fill,IntegralHeight=false};
  var state=L("打开此页时，自动从本地保存的文本统计用语。");
  var file=Path.Combine(dir,"language-choices.dat");
  var selected=new Dictionary<string,int>();
  var codec=new JavaScriptSerializer();
  bool canSave=true;
  try{
   if(File.Exists(file))selected=codec.Deserialize<Dictionary<string,int>>(Encoding.UTF8.GetString(ProtectedData.Unprotect(File.ReadAllBytes(file),null,DataProtectionScope.CurrentUser)))??selected;
  }catch{canSave=false;}
  PersonalProfile profile=null;
  Personal42 imported=null;
  Action refresh=()=>{
   choices.Items.Clear();
   if(profile==null)return;
   var hits=PersonalProfile.Rank(field.SelectedIndex==0?profile.findings:profile.impression,query.Text.Trim(),field.SelectedIndex.ToString(),selected);
   choices.Items.AddRange(hits);
   if(hits.Length>0)choices.SelectedIndex=0;
  };
  bool working=false;
  Action learn=()=>{
   if(working)return;
   working=true;profile=null;choices.Items.Clear();state.Text="正在本地统计近期文本…";
   ThreadPool.QueueUserWorkItem(delegate{
    PersonalProfile next=null;int failed=0;string knowledge="";
    try{imported=Personal42.Load();if(imported!=null)knowledge=" · 知识包 "+imported.Forms+" 组";}catch{imported=null;knowledge=" · 知识包不可读";}
    try{
     var vault=ReportVault.Current;
     var data=new List<string[]>();
     foreach(var path in vault.Files().Take(1000)){
      try{var row=vault.Read(path);data.Add(new[]{row[0],row[1]});}catch{failed++;}
     }
     next=data.Count==0?new PersonalProfile{findings=new PhraseRank[0],impression=new PhraseRank[0]}:ReviewCore.Execute<PersonalProfile>(data,true);
    }catch{}
    if(imported!=null){
     if(next==null){next=new PersonalProfile();knowledge+=" · 本地统计未完成";}
     Func<PhraseRank[],Dictionary<string,int>,PhraseRank[]> merge=(original,learned)=>{
      var pool=learned.Where(k=>k.Key.Length>=3&&!System.Text.RegularExpressions.Regex.IsMatch(k.Key,"未|无|不|否|疑|考虑|可能|除外|病史|既往|术后")).Select(k=>new PhraseRank{word=k.Key,count=k.Value});
      return (original??new PhraseRank[0]).Concat(pool).GroupBy(k=>k.word).Select(g=>g.OrderByDescending(k=>k.count).First()).ToArray();
     };
     next.findings=merge(next.findings,imported.Findings);next.impression=merge(next.impression,imported.Impression);
    }
    try{BeginInvoke(new Action(()=>{
     working=false;profile=next;refresh();
     state.Text=next==null?"统计未完成，请检查运行组件。":"近期 "+next.records+" 份 · "+next.forms+" 组 · 所见 "+next.findings.Length+" 项 · 诊断 "+next.impression.Length+" 项 · 未读 "+failed+" 份"+knowledge+(canSave?"":" · 选词记录不可用");
    }));}catch(InvalidOperationException){}
   });
  };
  Action copy=()=>{
   var p=choices.SelectedItem as PhraseRank;if(p==null)return;
   Clipboard.SetText(p.word);
   var key=field.SelectedIndex.ToString()+p.word;
   selected[key]=Math.Min(10,1+(selected.ContainsKey(key)?selected[key]:0));
   state.Text="已复制 "+p.word+"，请按当前检查核对后使用。";
   if(canSave){
    try{
     Directory.CreateDirectory(dir);
     File.WriteAllBytes(file,ProtectedData.Protect(Encoding.UTF8.GetBytes(codec.Serialize(selected)),null,DataProtectionScope.CurrentUser));
    }catch{state.Text="已复制，本次偏好未保存。";}
   }else state.Text="已复制，本次偏好未保存。";
   refresh();
  };
  query.TextChanged+=delegate{refresh();};field.SelectedIndexChanged+=delegate{refresh();};
  Place(page,Bar(field,L("开头"),query,B("复制选中词",copy),B("刷新统计",learn),B("个人知识库",()=>{using(var v=new Knowledge42())v.ShowDialog(this);learn();})),state,choices,
   L("近期最多 1000 份含草稿。知识包与本机相同用语取较大组数。仅复制，不自动写入。"));
  tabs.SelectedIndexChanged+=delegate{if(tabs.SelectedTab==page.Parent)learn();};
 }
}
