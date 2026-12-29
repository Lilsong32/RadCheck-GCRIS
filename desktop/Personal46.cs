using System;
using System.IO;
using System.Linq;
using System.Collections;
using System.Collections.Generic;
using System.Web.Script.Serialization;
using System.Windows.Forms;

static class Personal46 {
 static readonly string file=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"RadCheck","Preferences46.json");
 static readonly string[] ids={"slots","repeat","bone","mm","level","sequence","layout","comparison"};
 static readonly string[] names={"占位项","重复词","骨名缺字","厘米单位","节段格式","序列写法","多部位分段","对照日期"};
 public sealed class Pack {public string schema{get;set;} public string[] enabled{get;set;}}
 public static Pack Parse(string s){
  if(s.Length>4096)throw new FormatException();
  var map=new JavaScriptSerializer().Deserialize<Dictionary<string,object>>(s);
  if(map==null||map.Count!=2||!map.ContainsKey("schema")||!map.ContainsKey("enabled")||
    (map["schema"] as string)!="RadCheck-Memory-4.6"||!(map["enabled"] is ArrayList))throw new FormatException();
  var keys=((ArrayList)map["enabled"]).Cast<string>().ToArray();
  if(keys.Length!=keys.Distinct().Count()||keys.Except(ids).Any())throw new FormatException();
  return new Pack{schema="RadCheck-Memory-4.6",enabled=ids.Intersect(keys).ToArray()};
 }
 public static Pack Read(){
  try{if(File.Exists(file)&&new FileInfo(file).Length<=4096)return Parse(File.ReadAllText(file));}catch{}
  return null;
 }
 static string Summary(Pack p){
  return p==null||p.enabled.Length==0?"未启用":String.Join("、",p.enabled.Select(k=>names[Array.IndexOf(ids,k)]));
 }
 static void Save(Pack p){
  Directory.CreateDirectory(Path.GetDirectoryName(file));
  var temp=file+"."+Guid.NewGuid().ToString("N");
  try{
   File.WriteAllText(temp,new JavaScriptSerializer().Serialize(p));
   if(File.Exists(file))File.Replace(temp,file,null);else File.Move(temp,file);
  }finally{if(File.Exists(temp))File.Delete(temp);}
 }
 public static ToolStripMenuItem Menu(){
  var menu=new ToolStripMenuItem("个人记忆 4.6");
  var info=menu.DropDownItems.Add("未启用");info.Enabled=false;
  menu.DropDownOpening+=delegate{info.Text=Summary(Read());};
  menu.DropDownItems.Add("导入提醒包…",null,delegate{
   using(var dlg=new OpenFileDialog{Title="选择 4.6 提醒包",Filter="提醒包 (*.json)|*.json"}){
    if(dlg.ShowDialog()!=DialogResult.OK)return;
    try{
     if(new FileInfo(dlg.FileName).Length>4096)throw new FormatException();
     var p=Parse(File.ReadAllText(dlg.FileName));
     if(MessageBox.Show("替换当前提醒设置？\n"+Summary(p),"个人记忆",MessageBoxButtons.OKCancel)!=DialogResult.OK)return;
     Save(p);MessageBox.Show("已保存，下次检查生效。");
    }catch{MessageBox.Show("未能导入，请检查提醒包格式和本地写入权限。");}
   }
  });
  menu.DropDownItems.Add("停用并移除提醒设置",null,delegate{
   try{if(File.Exists(file))File.Delete(file);MessageBox.Show("个人记忆 4.6 已停用。");}catch{MessageBox.Show("未能移除设置。");}
  });
  return menu;
 }
}
