using System;
using System.IO;
using System.Linq;
using System.Windows.Forms;
using System.Drawing;
using System.Web.Script.Serialization;

static class Feedback47 {
 internal static readonly string[] Labels={"距骨方位","掌跖骨编号","肋骨编号","侧别","节段","尺寸单位","标点","重复强化","模板占位","两栏匹配"};
 static readonly string file=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"RadCheck","Feedback47.json");
 internal static string[] Parse(string s){
  if(s.Length>1024)throw new FormatException();
  var items=new JavaScriptSerializer().Deserialize<string[]>(s);
  if(items==null||items.Length!=Labels.Intersect(items).Count())throw new FormatException();
  return items;
 }
 static string[] Load(string name){
  if(!File.Exists(name))return new string[0];
  if(new FileInfo(name).Length>4096)throw new FormatException();
  return Parse(File.ReadAllText(name));
 }
 internal static string Decorate(string msg,string label,string[] flags){
  return Labels.Contains(label)&&flags.Contains(label)?msg+" 〔"+label+"类曾报误报〕":msg;
 }
 public static string[] Mark(ReviewCore.Result r){
  try{
   var flags=Load(file);
   if(r.topics!=null&&r.topics.Length==r.messages.Length)
    return r.messages.Select((msg,i)=>Decorate(msg,r.topics[i],flags)).ToArray();
  }catch{}
  return r.messages;
 }
 internal static void Save(string name,string[] labels){
  var json=new JavaScriptSerializer().Serialize(labels);
  Parse(json);
  Directory.CreateDirectory(Path.GetDirectoryName(name));
  var tmp=name+"."+Guid.NewGuid().ToString("N");
  try{
   File.WriteAllText(tmp,json);
   if(File.Exists(name))File.Replace(tmp,name,null);else File.Move(tmp,name);
  }finally{if(File.Exists(tmp))File.Delete(tmp);}
 }
 public static void Show(){
  using(var form=new Form{Text="误报反馈 · 4.7",Font=new Font("Microsoft YaHei UI",10),ClientSize=new Size(460,440),StartPosition=FormStartPosition.CenterScreen,MinimizeBox=false,MaximizeBox=false,FormBorderStyle=FormBorderStyle.FixedDialog}){
   var intro=new Label{Dock=DockStyle.Top,Height=92,Padding=new Padding(14),Text="勾选遇到过误报的类别，再次核对时标注该类历史反馈。取消勾选即可撤销。所有警告照常显示。\n只在本机保存选中的类别，不保存报告文字。"};
   var list=new CheckedListBox{Dock=DockStyle.Fill,CheckOnClick=true,IntegralHeight=false};
   string[] saved;
   try{saved=Load(file);}catch{MessageBox.Show("无法读取原反馈，保存后将替换原有设置。");saved=new string[0];}
   foreach(var name in Labels)list.Items.Add(name,saved.Contains(name));
   var footer=new FlowLayoutPanel{Dock=DockStyle.Bottom,Height=58,Padding=new Padding(8)};
   var save=new Button{Text="保存反馈",AutoSize=true};
   save.Click+=delegate{try{Save(file,list.CheckedItems.Cast<string>().ToArray());form.Close();}catch{MessageBox.Show("保存失败，请检查文件权限。");}};
   var clear=new Button{Text="全部取消",AutoSize=true};
   clear.Click+=delegate{for(int i=0;i<list.Items.Count;i++)list.SetItemChecked(i,false);};
   footer.Controls.Add(save);footer.Controls.Add(clear);
   form.Controls.Add(list);form.Controls.Add(footer);form.Controls.Add(intro);
   form.ShowDialog();
  }
 }
 internal static void Test(){
  var tmp=Path.Combine(Path.GetTempPath(),Guid.NewGuid().ToString("N")+".json");
  try{
   Save(tmp,new[]{"侧别"});
   if(!Decorate("原文","侧别",Load(tmp)).StartsWith("原文 〔")||Decorate("原文","标点",Load(tmp))!="原文")throw new Exception("Feedback decoration");
   Save(tmp,new string[0]);if(Load(tmp).Length!=0)throw new Exception("Feedback undo");
   try{Save(tmp,new[]{"禁止写入任意文本"});throw new Exception("Not restricted");}catch(FormatException){}
   if(Load(tmp).Length!=0)throw new Exception("Invalid change");
  }finally{if(File.Exists(tmp))File.Delete(tmp);}
  Console.WriteLine("Feedback47 persistence, labels, undo and rejection passed");
 }
}
