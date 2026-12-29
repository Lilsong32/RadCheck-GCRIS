using System;
using System.IO;
using System.Collections.Generic;
using System.Drawing;
using System.Windows.Forms;
using System.Linq;
using System.Text;
using System.Text.RegularExpressions;
using System.Web.Script.Serialization;
using System.Security.Cryptography;

sealed class Personal42 {
 public static string PathName=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"RadCheck","Learn42","profile.dat");
 public readonly int Forms;
 public readonly Dictionary<string,int> Findings=new Dictionary<string,int>(),Impression=new Dictionary<string,int>();
 public readonly List<KeyValuePair<string,int>> Pairs=new List<KeyValuePair<string,int>>();
 static readonly HashSet<string> words=DictionaryWords();
 static HashSet<string> DictionaryWords(){
  using(var s=new StreamReader(typeof(Personal42).Assembly.GetManifestResourceStream("terms.txt"),Encoding.UTF8))
   return new HashSet<string>(s.ReadToEnd().Split(new[]{'\r','\n'},StringSplitOptions.RemoveEmptyEntries));
 }
 static void Need(bool ok){if(!ok)throw new InvalidDataException();}
 static bool Allowed(string text){
  if(text==null||!Regex.IsMatch(text,@"\A[\u3400-\u9fff]{2,14}\z"))return false;
  if(words.Contains(text))return true;
  var at=new HashSet<int>{0};
  for(int i=0;i<4;i++){
   var next=new HashSet<int>();
   foreach(int j in at)for(int k=j+1;k<=text.Length;k++)if(words.Contains(text.Substring(j,k-j)))next.Add(k);
   if(next.Contains(text.Length))return true;
   at=next;
  }
  return false;
 }
 static int Number(object x,int low,int high){Need(x is int&&(int)x>=low&&(int)x<=high);return (int)x;}
 string[] ParseWords(object items,Dictionary<string,int> target){
  var a=items as object[];Need(a!=null&&a.Length<=1200);
  var list=new List<string>();
  foreach(var x in a){
   var pair=x as object[];Need(pair!=null&&pair.Length==2);
   var text=pair[0] as string;Need(Allowed(text)&&!target.ContainsKey(text));
   target.Add(text,Number(pair[1],5,Forms));list.Add(text);
  }
  return list.ToArray();
 }
 readonly byte[] content;
 public Personal42(byte[] raw){
  Need(raw.Length<=1000000);content=(byte[])raw.Clone();
  string json=new UTF8Encoding(false,true).GetString(content).TrimStart('\uFEFF');
  Need(!json.Contains("_")&&!json.Contains("\\"));
  var data=new JavaScriptSerializer{RecursionLimit=10}.DeserializeObject(json) as Dictionary<string,object>;
  Need(data!=null&&data.Count==5&&data["schema"] as string=="RadCheck-Knowledge-4.2");
  Forms=Number(data["forms"],5,2000000);
  var x=ParseWords(data["findings"],Findings);var y=ParseWords(data["impression"],Impression);
  var links=data["links"] as object[];Need(x.Length+y.Length>0&&links!=null&&links.Length<=300);
  var used=new HashSet<string>();
  foreach(var p in links){
   var arr=p as object[];Need(arr!=null&&arr.Length==3);
   string f=x[Number(arr[0],0,x.Length-1)],d=y[Number(arr[1],0,y.Length-1)],key=f+"    ·    "+d;
   Need(used.Add(key));Pairs.Add(new KeyValuePair<string,int>(key,Number(arr[2],5,Math.Min(Findings[f],Impression[d]))));
  }
 }
 public static Personal42 Import(string file){
  Need(new FileInfo(file).Length<=1000000);
  return new Personal42(File.ReadAllBytes(file));
 }
 public static Personal42 Load(){
  if(!File.Exists(PathName))return null;
  Need(new FileInfo(PathName).Length<=1100000);
  return new Personal42(ProtectedData.Unprotect(File.ReadAllBytes(PathName),null,DataProtectionScope.CurrentUser));
 }
 public void Install(){
  Directory.CreateDirectory(Path.GetDirectoryName(PathName));string temp=PathName+Guid.NewGuid().ToString("N")+".tmp";
  try{
   File.WriteAllBytes(temp,ProtectedData.Protect(content,null,DataProtectionScope.CurrentUser));
   if(File.Exists(PathName))File.Replace(temp,PathName,null);else File.Move(temp,PathName);
  }finally{if(File.Exists(temp))File.Delete(temp);}
 }
 public static void Remove(){File.Delete(PathName);}
 public override string ToString(){return Forms+" 组文本　  所见 "+Findings.Count+" 项　  诊断 "+Impression.Count+" 项　  共现 "+Pairs.Count+" 项";}
 public IEnumerable<KeyValuePair<string,int>> View(int i,string q){
  IEnumerable<KeyValuePair<string,int>> rows=i==0?Findings.AsEnumerable():i==1?Impression.AsEnumerable():Pairs.AsEnumerable();
  return rows.Where(p=>p.Key.Contains(q.Trim())).OrderByDescending(p=>p.Value);
 }
}
sealed class Knowledge42:Form {
 readonly ListBox list=new ListBox();
 readonly Label state=new Label();
 readonly TextBox query=new TextBox();
 readonly ComboBox section=new ComboBox();
 readonly Button copy=new Button();
 Personal42 current;
 readonly Color teal=Color.FromArgb(7,110,100);
 readonly List<string> names=new List<string>();
 void Put(Control c,int x,int y,int width,int height){c.SetBounds(x,y,width,height);Controls.Add(c);}
 void Btn(Button b,string txt,int x,int y,int width,Action action){
  Put(b,x,y,width,38);b.Text=txt;b.FlatStyle=FlatStyle.Flat;b.FlatAppearance.BorderSize=0;b.BackColor=teal;b.ForeColor=Color.White;
  b.Click+=delegate{try{action();}catch{state.Text="操作未完成。请确认使用 4.2 知识包及本机账户权限。";}};
 }
 public Knowledge42(){
  Text="RadCheck 4.2   ·   个人语言知识库";StartPosition=FormStartPosition.CenterScreen;Font=new Font("Microsoft YaHei UI",10);ForeColor=Color.FromArgb(23,53,68);
  BackColor=Color.FromArgb(240,246,246);AutoScroll=true;FormBorderStyle=FormBorderStyle.FixedDialog;MaximizeBox=false;
  var area=Screen.PrimaryScreen.WorkingArea;ClientSize=new Size(Math.Min(824,area.Width-30),Math.Min(576,area.Height-60));
  Put(state,22,18,608,47);state.ForeColor=teal;
  Btn(new Button(),"导入知识包",651,15,150,Import);
  Put(section,23,77,190,34);section.DropDownStyle=ComboBoxStyle.DropDownList;
  section.Items.AddRange(new[]{"影像所见","诊断意见","同份报告共现"});section.SelectedIndex=0;
  Put(new Label{Text="筛选词语"},232,80,78,28);Put(query,311,77,316,33);
  Btn(new Button(),"移除本机知识包",651,70,150,Remove);
  Put(list,22,123,779,339);list.IntegralHeight=false;list.BorderStyle=BorderStyle.FixedSingle;
  Put(new Label{Text="共现只表示出现在同一份报告中，可能涉及不同病灶。请回看当前原文。"},22,481,606,35);
  Put(new Label{Text="本机账户保存。按组计数，不自动改写，不作为临床判断依据。"},22,523,747,32);
  Btn(copy,"复制选中词",651,474,150,delegate{if(section.SelectedIndex!=2&&list.SelectedIndex>=0){Clipboard.SetText(names[list.SelectedIndex]);state.Text="已复制选中短语，请按本次报告核对后使用。";}});
  query.TextChanged+=delegate{Render();};section.SelectedIndexChanged+=delegate{Render();};
  list.SelectedIndexChanged+=delegate{copy.Enabled=list.SelectedIndex>=0&&section.SelectedIndex!=2;};
  try{current=Personal42.Load();Render();}catch{state.Text="本机知识包暂不可读，请重新导入。";}
 }
 void Render(){
  state.Text=current==null?"请先在学习中心生成知识包，再导入 RadCheck-Knowledge-4.2.json。":current.ToString();
  list.Items.Clear();copy.Enabled=false;names.Clear();
  if(current==null)return;
  list.BeginUpdate();
  foreach(var p in current.View(section.SelectedIndex,query.Text)){names.Add(p.Key);list.Items.Add(p.Key+"      "+p.Value+" 组");}
  list.EndUpdate();
  if(list.Items.Count>0)list.SelectedIndex=0;
 }
 void Import(){
  using(var f=new OpenFileDialog{Filter="RadCheck 4.2 知识包|*.json",Multiselect=false}){
   if(f.ShowDialog(this)!=DialogResult.OK)return;
   var p=Personal42.Import(f.FileName);
   if(MessageBox.Show(this,p+"\r\n导入并替换当前账户的旧包？不改变已有报告库和纠错记忆。","确认导入",MessageBoxButtons.YesNo,MessageBoxIcon.Question,MessageBoxDefaultButton.Button2)!=DialogResult.Yes)return;
   p.Install();current=p;query.Clear();Render();
  }
 }
 void Remove(){
  if(MessageBox.Show(this,"是否移除当前 Windows 账户下家庭版和 GCRIS 共用的知识包？原始文件不受影响。","移除知识包",MessageBoxButtons.YesNo,MessageBoxIcon.Question,MessageBoxDefaultButton.Button2)==DialogResult.Yes){
   Personal42.Remove();current=null;query.Clear();Render();
  }
 }
}
