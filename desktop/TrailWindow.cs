using System;
using System.Linq;
using System.Drawing;
using System.Windows.Forms;
using System.Collections.Generic;
sealed class TrailWindow:Form {
 readonly Trail data;
 readonly ListBox list=new ListBox(),book=new ListBox();
 readonly TextBox preview=new TextBox();
 readonly ComboBox options=new ComboBox();
 readonly Label notice=new Label(),scope=new Label();
 readonly TabControl tabs=new TabControl();
 readonly Button save=new Button();
 readonly Button transfer=new Button();
 readonly CheckBox compare=new CheckBox();
 readonly Color dark=Color.FromArgb(23,53,68),teal=Color.FromArgb(8,108,99);
 string[] keys=new string[0];
 static T At<T>(Control parent,T c,int x,int y,int w,int h)where T:Control{
  c.SetBounds(x,y,w,h);parent.Controls.Add(c);return c;
 }
 void Title(Control p,string t,int x,int y,int w,int h){
  At(p,new Label{Text=t,ForeColor=dark,TextAlign=ContentAlignment.MiddleLeft},x,y,w,h);
 }
 Button Btn(Control p,Button b,string text,int x,int y,int w,Action action){
  At(p,b,x,y,w,38);b.FlatStyle=FlatStyle.Flat;b.FlatAppearance.BorderSize=0;
  b.ForeColor=Color.White;b.BackColor=teal;b.Text=text;
  b.Click+=delegate{try{action();}catch{notice.Text="操作未完成，请检查本机账户和文件权限。原有记录未覆盖。";}};
  return b;
 }
 public TrailWindow(Trail trail){
  data=trail;AutoScaleMode=AutoScaleMode.None;AutoScroll=true;
  Text="RadCheck 4.8.2  ·  修改轨迹与纠错记忆";Font=new Font("Microsoft YaHei UI",10);ForeColor=dark;BackColor=Color.FromArgb(240,246,246);
  StartPosition=FormStartPosition.CenterScreen;FormBorderStyle=FormBorderStyle.FixedDialog;MaximizeBox=false;MinimizeBox=false;
  var area=Screen.PrimaryScreen.WorkingArea;ClientSize=new Size(Math.Min(area.Width-30,934),Math.Min(area.Height-60,632));
  var p=At(this,new Panel(),0,0,914,610);
  At(p,tabs,15,12,887,532);
  var page=new TabPage("  修改轨迹  "){BackColor=Color.White};
  var memory=new TabPage("  纠错记忆  "){BackColor=Color.White};
  tabs.TabPages.Add(page);tabs.TabPages.Add(memory);
  Title(page,"当前报告   ·   选择一稿",16,9,218,32);
  At(page,compare,257,10,340,31);compare.Text="与首稿比较（默认与上一稿比较）";
  At(page,scope,569,10,295,31);scope.TextAlign=ContentAlignment.MiddleRight;scope.ForeColor=teal;
  At(page,list,16,52,216,299);list.BorderStyle=BorderStyle.FixedSingle;list.IntegralHeight=false;list.ItemHeight=27;
  At(page,preview,248,52,612,299);preview.Multiline=true;preview.ReadOnly=true;preview.BackColor=Color.FromArgb(244,249,248);preview.BorderStyle=BorderStyle.FixedSingle;preview.ScrollBars=ScrollBars.Vertical;
  Title(page,"只有确认属于同一份报告的实际纠错，才点「确认记忆」。正常续写、措辞润色可以直接跳过。",16,357,844,35);
  At(page,options,17,400,660,40);options.DropDownStyle=ComboBoxStyle.DropDownList;options.DropDownWidth=770;
  Btn(page,save,"确认记忆",694,394,165,Commit);
  Btn(page,new Button(),"清空本次轨迹",17,448,156,delegate{
   if(MessageBox.Show(this,"只清空此窗口的轨迹？已确认的记忆和报告框内容均保留。","清空轨迹",MessageBoxButtons.YesNo)!=DialogResult.Yes)return;
   data.Clear();Fill();notice.Text="轨迹已清空。";
  });
  Btn(page,transfer,"带入审核学习",189,448,164,delegate{
   var item=list.SelectedItem as Revision;var old=Previous(item);
   if(old==null||item==null)return;
   using(var learn=new ReviewWindow()){learn.LoadTrail(old,item);learn.ShowDialog(this);}
  });
  Title(page,"带入当前对比的两稿。停笔不能证明提交或审核成功。",365,441,496,50);
  Title(memory,"本机已确认的提醒   ·   选中一项可以撤销。精确记忆只显示短编号，无法从这里查看旧报告。",18,9,850,39);
  At(memory,book,18,56,840,327);book.IntegralHeight=false;book.BorderStyle=BorderStyle.FixedSingle;
  Btn(memory,new Button(),"忘记所选",18,398,150,delegate{
   var current=book.SelectedItem as Lesson;if(current==null)return;
   if(MessageBox.Show(this,"撤销这项个人提醒？\n"+current,"忘记所选",MessageBoxButtons.YesNo,MessageBoxIcon.Question,MessageBoxDefaultButton.Button2)==DialogResult.Yes){
    LessonStore.Current.Forget(current);Reload();
   }
  });
  Title(memory,"只提醒，不替换文字，不取消已有质控。不同病灶可能触发同类提醒，请逐一核对。",188,395,677,50);
  Title(memory,"本处仅保存已确认的提醒类别或两栏指纹，使用当前 Windows 账户保护，与原报告库分开。",18,446,840,42);
  At(p,notice,17,550,726,55);notice.TextAlign=ContentAlignment.MiddleLeft;notice.ForeColor=teal;
  var close=Btn(p,new Button(),"返回报告",758,557,140,Close);CancelButton=close;
  list.SelectedIndexChanged+=delegate{Render();};compare.CheckedChanged+=delegate{Render();};
  options.SelectedIndexChanged+=delegate{save.Enabled=options.SelectedIndex>=0;};
  tabs.SelectedIndexChanged+=delegate{if(tabs.SelectedIndex==1)Reload();else Render();};
  Fill();
 }
 void Fill(){
  list.Items.Clear();foreach(var x in data.Items)list.Items.Insert(0,x);
  if(list.Items.Count>0)list.SelectedIndex=0;else Render();
 }
 Revision Previous(Revision x){var i=data.Items.IndexOf(x);return i<1?null:data.Items[compare.Checked?0:i-1];}
 void Render(){
  var x=list.SelectedItem as Revision;transfer.Enabled=save.Enabled=false;options.Items.Clear();preview.Clear();scope.Text="";notice.Text=data.Status;
  if(x==null){preview.Text="两栏填好后停笔约 2 秒，或主动核对，记下首稿。修改后再停笔，就可以在这里看差异。";return;}
  var old=Previous(x);
  if(old==null){
   scope.Text="首稿";preview.Text="影像所见\r\n"+Trail.Lines(x.A)+"\r\n\r\n诊断意见\r\n"+Trail.Lines(x.B);
   notice.Text="首稿用于比较。请回到报告，修改后再打开此页。";return;
  }
  scope.Text="第 "+old.Index+" 稿   →   第 "+x.Index+" 稿";
  preview.Text="影像所见\r\n"+Trail.Diff(old.A,x.A)+"\r\n\r\n诊断意见\r\n"+Trail.Diff(old.B,x.B);
  if(Trail.Trim(x.A)==Trail.Trim(old.A)&&Trail.Trim(x.B)==Trail.Trim(old.B)){notice.Text="两稿内容相同，没有新的纠错。";return;}
  ReviewPair pair;
  try{pair=new ReviewPair(new[]{old.A,old.B,x.A,x.B,"",""});}
  catch(FormatException){notice.Text="文字含疑似身份信息、格式标记或不完整，未带入审核学习。";return;}
  transfer.Enabled=true;
  if(pair.OrderOnly){preview.Text=pair.Report();notice.Text="只调整句序，不加入纠错记忆。";return;}
  var map=Patterns.Options(old,x);keys=map.Keys.ToArray();
  foreach(string k in keys)options.Items.Add(map[k]);
  options.SelectedIndex=-1;
  notice.Text=map.Count>1?"已找到此前出现、修改后消失的差异，请核实原因。":"没有明确的同类模式。可选择只记住修改前的两栏指纹。";
 }
 void Commit(){
  var item=list.SelectedItem as Revision;var old=Previous(item);var key=keys[options.SelectedIndex];
  string impact=key.StartsWith("精确")?"仅当修改前的两栏文字再次出现时提醒（忽略空白）。":"以后其他报告出现同类差异也会提醒。";
  if(MessageBox.Show(this,"确认两稿属于同一份报告，且本次修改是纠错？\n\n"+key+"\n"+impact+"\n不会自动写回报告。","确认记忆",MessageBoxButtons.YesNo,MessageBoxIcon.Question,MessageBoxDefaultButton.Button2)!=DialogResult.Yes)return;
  notice.Text=LessonStore.Current.Remember(old,item,key)?"已记住。下次核对时生效，可在「纠错记忆」中撤销。":"已有同一项记忆，不重复添加。";
 }
 void Reload(){
  book.Items.Clear();
  try{foreach(var item in LessonStore.Current.List().AsEnumerable().Reverse())book.Items.Add(item);notice.Text="已确认 "+book.Items.Count+" 项。";}
  catch{notice.Text="记忆库暂不可读，未覆盖原记录。";}
 }
}
