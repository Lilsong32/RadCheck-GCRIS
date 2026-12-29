using System;
using System.IO;
using System.Text;
using System.Text.RegularExpressions;
using System.Windows.Forms;
using System.Security.Cryptography;
using System.Linq;
using System.Web.Script.Serialization;
class ReportVault{
 readonly string folder;
 public ReportVault(string path){folder=path;}
 public static readonly ReportVault Current=new ReportVault(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"RadCheck","GCRIS-Pairs"));
 // Read on each accepted snapshot so --desk and the tray share one user preference.
 public bool Capture {
  get{
   try{return File.ReadAllText(Path.Combine(folder,"capture.setting")).Trim()=="on";}
   catch(FileNotFoundException){return true;}
   catch(DirectoryNotFoundException){return true;}
   catch(IOException){return false;}
   catch(UnauthorizedAccessException){return false;}
  }
  set{
   Directory.CreateDirectory(folder);
   string target=Path.Combine(folder,"capture.setting");
   string tmp=target+"."+Guid.NewGuid().ToString("N")+".tmp";
   try{
    File.WriteAllText(tmp,value?"on":"off");
    if(File.Exists(target))File.Replace(tmp,target,null);else File.Move(tmp,target);
   }finally{if(File.Exists(tmp))File.Delete(tmp);}
  }
 }
 public static string Filter(string input){
  if(String.IsNullOrWhiteSpace(input)||input.Length>12000)throw new FormatException();
  string t=input.Trim().Replace("\r\n","\n");
  t=Regex.Replace(t,@"(?:患者姓名|姓名|患者编号|病人编号|身份证号?|住院号|门诊号|登记号|检查号|申请单号|社保号|联系电话|电话|手机号|家庭住址|住址|地址|床号|出生日期|报告医[师生]|审核医[师生])\s*[:：]?\s*[^，,；;。\n]{1,90}","〔隐去〕");
  t=Regex.Replace(t,@"https?://\S+|[\w.+-]+@[\w.-]+\.[a-z]+|(?:19|20)\d{2}[-./年]\d{1,2}[-./月]\d{1,2}日?|\d{6,}[Xx]?|[a-zA-Z0-9_-]{16,}","〔隐去〕");
  if(!Regex.IsMatch(t.Replace("〔隐去〕",""),@"[\u3400-\u9fffA-Za-z]"))throw new FormatException();
  return t;
 }
 public string[] Files(){return Directory.Exists(folder)?Directory.GetFiles(folder,"*.rcp").OrderByDescending(p=>File.GetLastWriteTimeUtc(p)).ToArray():new string[0];}
 public string Counts(DateTime today){
  int total=0,day=0;
  var dir=new DirectoryInfo(folder);
  if(dir.Exists)foreach(var file in dir.EnumerateFiles("*.rcp")){
   if(!String.Equals(file.Extension,".rcp",StringComparison.OrdinalIgnoreCase))continue;
   total++;
   if(file.CreationTime.Date==today.Date)day++;
  }
  return "今日新建 "+day+" 条　·　库内共 "+total+" 条";
 }
 public string[] Read(string path){
  return new JavaScriptSerializer().Deserialize<string[]>(Encoding.UTF8.GetString(ProtectedData.Unprotect(File.ReadAllBytes(path),null,DataProtectionScope.CurrentUser)));
 }
 public string Save(string a,string b,bool review){
  a=Filter(a);b=Filter(b);
  if(!review&&Regex.IsMatch(a+b,@"姓名|患者|住址|先生|女士|医院|(?:\d[ -]*){7,}"))return "疑似含身份信息，未记录";
  Directory.CreateDirectory(folder);
  string id;
  var json=new JavaScriptSerializer();
  using(var sha=SHA256.Create())id=BitConverter.ToString(sha.ComputeHash(Encoding.UTF8.GetBytes(json.Serialize(new[]{a,b})))).Replace("-","");
  var path=Path.Combine(folder,id+".rcp");
  if(File.Exists(path)){
   var old=Read(path);
   if(old[0]!=a||old[1]!=b)throw new IOException();
   if(!review||old[2]=="1")return "已存在，未重复记录";
  }
  var data=Encoding.UTF8.GetBytes(json.Serialize(new[]{a,b,review?"1":"0"}));
  var tmp=Path.Combine(folder,Guid.NewGuid().ToString("N")+".tmp");
  try{
   File.WriteAllBytes(tmp,ProtectedData.Protect(data,null,DataProtectionScope.CurrentUser));
   if(File.Exists(path))File.Replace(tmp,path,null);else File.Move(tmp,path);
  }finally{if(File.Exists(tmp))File.Delete(tmp);}
  return review?"已复核保存":"两栏文本已存入本地库";
 }
 public string CaptureText(string[] pair){
  if(!Capture)return "文本保存已关闭";
  if(pair==null||pair.Length!=2||String.IsNullOrWhiteSpace(pair[0])||String.IsNullOrWhiteSpace(pair[1]))return "两栏未填全，未保存";
  try{return Save(pair[0],pair[1],false);}
  catch(FormatException){return "过滤后内容无效或过长，未保存";}
  catch{return "文本保存失败，请检查本地库";}
 }
 public string Export(){
  var json=new JavaScriptSerializer{MaxJsonLength=int.MaxValue};
  var rows=Files().Select(Read).Where(v=>v[2]=="1").Select(v=>new{findings=v[0],impression=v[1]}).ToArray();
  return rows.Length==0?null:json.Serialize(new{schema="RadCheck-Pairs-1",rows=rows});
 }
}
partial class Desk{
 void Archive(){
  var store=ReportVault.Current;
  var page=Page("本地报告库",57,52,36,-54,36,-46,55,42);
  var a=Box(false);var b=Box(false);var status=L("可从报告核对页生成副本。请自行删除残余身份信息。");
  var choice=new ComboBox{Width=225,DropDownStyle=ComboBoxStyle.DropDownList};
  string[] paths=new string[0];string source=null;
  Action reload=()=>{
   source=null;a.Clear();b.Clear();choice.Items.Clear();paths=store.Files();
   for(int i=0;i<paths.Length;i++)choice.Items.Add("记录 "+(i+1)+" / "+paths.Length);
  };
  choice.SelectedIndexChanged+=delegate{
   int i=choice.SelectedIndex;if(i<0)return;
   a.Clear();b.Clear();source=null;
   try{var row=store.Read(paths[i]);a.Text=row[0].Replace("\n","\r\n");b.Text=row[1].Replace("\n","\r\n");source=paths[i];status.Text=row[2]=="1"?"已复核":"待复核 · 自动留存文本，可能尚未提交";}catch{status.Text="读取失败，请确认 Windows 账号及文件。";}
  };
  var capture=new CheckBox{Text="停笔稳定或手动核对时保存两栏文本，用于语言统计（默认开）",AutoSize=true,Checked=store.Capture};
  capture.Click+=delegate{
   if(capture.Checked&&MessageBox.Show("仅在获准的个人 Windows 账号中启用。过滤可能漏掉个人信息，自动留存文本可能包含未提交内容。继续？","GCRIS 报告库",MessageBoxButtons.YesNo)!=DialogResult.Yes){capture.Checked=false;return;}
   try{store.Capture=capture.Checked;status.Text=capture.Checked?"两栏文本保存已开启":"两栏文本保存已关闭";}
   catch{capture.Checked=store.Capture;MessageBox.Show("设置未保存，请检查当前用户目录权限。当前留稿"+(capture.Checked?"开启":"关闭"));}
  };
  Place(page,L("仅本机保存所见和诊断副本。修改不回写 GCRIS。切换记录或离开此页将丢弃未保存编辑。"),Bar(B("预览本稿",()=>{
    reload();try{string f=ReportVault.Filter(x.Text),d=ReportVault.Filter(y.Text);a.Text=f.Replace("\n","\r\n");b.Text=d.Replace("\n","\r\n");status.Text="请检查并删除身份信息后保存。";}catch(FormatException){status.Text="请先在报告核对页填好两栏，每栏最多 12000 字。";}
   }),choice,B("删除所选",()=>{
    if(source!=null&&MessageBox.Show("删除所选的本地副本？","报告库",MessageBoxButtons.YesNo)==DialogResult.Yes){File.Delete(source);reload();status.Text="已删除。";}
   })),L("影像所见"),a,L("影像诊断"),b,
   Bar(B("复核并保存",()=>{
    string f,d;
    try{f=ReportVault.Filter(a.Text);d=ReportVault.Filter(b.Text);}catch(FormatException){status.Text="两栏均需有正文，每栏最多 12000 字。";return;}
    if(f!=a.Text.Replace("\r\n","\n")||d!=b.Text.Replace("\r\n","\n")){a.Text=f.Replace("\n","\r\n");b.Text=d.Replace("\n","\r\n");status.Text="已再次过滤，请核对后保存。";return;}
    if(MessageBox.Show("确认两栏配对正确、无身份信息并允许保存？编辑已有记录会以新内容替换该条。","本地复核",MessageBoxButtons.YesNo)!=DialogResult.Yes)return;
    string msg=store.Save(f,d,true);
    if(source!=null){var old=store.Read(source);if(old[0]!=f||old[1]!=d)File.Delete(source);}
    reload();status.Text=msg;
   }),B("导出已复核",()=>{
    var json=store.Export();if(json==null){status.Text="暂无已复核文本。";return;}
    using(var dlg=new SaveFileDialog{FileName="RadCheck-GCRIS-Pairs.json",Filter="未加密的配对文本，仅存至获准目录|*.json"}){
     if(dlg.ShowDialog()==DialogResult.OK){File.WriteAllText(dlg.FileName,json,new UTF8Encoding(false));status.Text="已导出明文 JSON，请勿外传。";}
    }
   }),capture),status);
  tabs.SelectedIndexChanged+=delegate{if(tabs.SelectedTab==page.Parent){try{capture.Checked=store.Capture;reload();status.Text="本机共有 "+paths.Length+" 条。请在保存前核对两栏及身份信息。";}catch{status.Text="报告库暂不可用。";}}else{a.Clear();b.Clear();source=null;}};
 }
}
