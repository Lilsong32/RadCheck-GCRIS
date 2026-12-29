using System;
using System.IO;
using System.Drawing;
using System.Linq;
using System.Windows.Forms;
using System.Collections.Generic;

sealed partial class ReviewWindow:Form {
 readonly Color ink=Color.FromArgb(24,53,71),teal=Color.FromArgb(0,110,101);
 readonly Label summary=new Label(),status=new Label();
 readonly ComboBox rows=new ComboBox(),options=new ComboBox();
 readonly TabControl tabs=new TabControl();
 readonly TextBox[] texts=new TextBox[6];
 readonly TextBox diff=new TextBox();
 readonly CheckBox certify=new CheckBox();
 readonly Button teach=new Button();
 readonly Button exact=new Button();
 readonly List<ReviewPair> batch=new List<ReviewPair>();
 ReviewPair current;
 bool demo,loading;
 string[] keys=new string[0];
 T Place<T>(Control parent,T c,int x,int y,int w,int h)where T:Control{
  c.SetBounds(x,y,w,h);parent.Controls.Add(c);return c;
 }
 Label Caption(Control parent,string s,int x,int y,int w){
  return Place(parent,new Label{Text=s,TextAlign=ContentAlignment.MiddleLeft},x,y,w,29);
 }
 void ActionButton(Button b,string s,int x,int y,int w,Action fn){
  Place(this,b,x,y,w,36);b.Text=s;b.FlatStyle=FlatStyle.Flat;b.FlatAppearance.BorderSize=0;
  b.BackColor=teal;b.ForeColor=Color.White;
  b.EnabledChanged+=delegate{b.BackColor=b.Enabled?teal:Color.FromArgb(224,232,233);};
  b.Click+=delegate{try{fn();}catch{status.Text="操作未完成，请检查文件、账号权限或导入格式。";}};
 }
 void Source(int col,TabPage page,string title){
  int x=12+col*343,i=col*2;
  Caption(page,title,x,8,326).ForeColor=teal;
  for(int k=0;k<2;k++){
   int j=i+k;Caption(page,k==0?"影像学表现":"影像学诊断",x,k==0?38:239,325);
   texts[j]=Place(page,new TextBox{Multiline=true,ScrollBars=ScrollBars.Vertical,MaxLength=12001,BorderStyle=BorderStyle.FixedSingle},x,k==0?69:269,326,k==0?167:118);
   texts[j].TextChanged+=delegate{
    if(loading)return;
    if(batch.Count>0){rows.SelectedIndex=-1;batch.Clear();rows.Items.Clear();summary.Text="已编辑，当前内容按手工录入核对。";}
    InvalidateReview();
   };
  }
 }
 void InvalidateReview(){
  ResetWording();
  certify.Checked=false;certify.Enabled=false;current=null;options.Items.Clear();teach.Enabled=false;exact.Enabled=false;diff.Clear();
  status.Text=demo?"合成示例仅供体验，不能加入记忆。":"只在本机核对。请确认原稿和终稿的来源与完整性。";
 }
 void ClearAll(){
  loading=true;try{
   batch.Clear();rows.Items.Clear();demo=false;fromTrail=false;
   foreach(var c in texts)c.Clear();
   tabs.SelectedIndex=0;summary.Text="可手工填入已核实的两版文字，或按随包 CSV 模板导入。模板栏可留空。\r\n两栏停笔留稿不代表签发成功。切勿按相邻时间猜测配对。";
   InvalidateReview();
  }finally{loading=false;}
 }
 void Fill(ReviewPair p){
  loading=true;try{
   string[] v={p.Original.A,p.Original.B,p.Final.A,p.Final.B,p.Template==null?"":p.Template.A,p.Template==null?"":p.Template.B};
   for(int i=0;i<6;i++)texts[i].Text=v[i];
   InvalidateReview();tabs.SelectedIndex=0;
  }finally{loading=false;}
 }
 void Example(){
  ClearAll();demo=true;summary.Text="合成示例　·　两栏修改，含科室模板同句。点击「查看差异」试用。";
  Fill(new ReviewPair(new[]{"双肺未见明显异常。右肺上叶见小结节，边界清晰。","左肺结节。建议复查。","右肺上叶见小结节，边界清楚。","右肺结节。建议随访。","双肺未见明显异常。","胸部未见明显异常。"}));
 }
 void Import(){
  using(var dlg=new OpenFileDialog{Filter="双版本 CSV（UTF-8）|*.csv",AddExtension=false,RestoreDirectory=true}){
   if(dlg.ShowDialog(this)!=DialogResult.OK)return;
   ClearAll();
   try{
    using(var stream=File.OpenRead(dlg.FileName))LoadBatch(ReviewBatch.Import(stream));
   }catch{status.Text="导入未完成。请按模板保存 UTF-8 CSV，每批最多 500 行、8 MB。";}
  }
 }
 internal void LoadBatch(ReviewBatch b){
  ClearAll();summary.Text=b.Summary();batch.AddRange(b.Pairs);
  for(int i=0;i<batch.Count;i++)rows.Items.Add((i+1)+"　"+(batch[i].OrderOnly?"仅调整句序":batch[i].Kind));
  if(batch.Count>0)rows.SelectedIndex=0;else status.Text="没有可核对的记录。请检查两侧分组键、审核轮次、状态和两栏内容。";
 }
 void SelectLocal(int index){
  // A date is a navigation aid only. Do not infer the partner or the signature.
  using(var f=new Form{Text="选择"+(index==0?"提交原稿":"已审核终稿")+"的本地副本",StartPosition=FormStartPosition.CenterParent,ClientSize=new Size(700,475),Font=Font,MinimumSize=new Size(700,475)}){
   var date=Place(f,new DateTimePicker{Format=DateTimePickerFormat.Short},15,12,180,32);
   var load=Place(f,new Button{Text="列出当日留稿"},205,10,145,35);
   var info=Caption(f,"只选经原系统核实的副本。",364,12,325);
   var list=Place(f,new ListBox(),15,55,175,348);
   var show=Place(f,new TextBox{ReadOnly=true,Multiline=true,ScrollBars=ScrollBars.Vertical},204,55,480,348);
   var ok=Place(f,new Button{Text="使用所选副本",Enabled=false},520,417,164,40);
   var paths=new string[0];string[] pick=null;
   Action reset=()=>{pick=null;show.Clear();ok.Enabled=false;list.Items.Clear();};
   date.ValueChanged+=delegate{reset();};
   load.Click+=delegate{
    reset();
    try{
    paths=ReportVault.Current.Files().Where(p=>File.GetCreationTime(p).Date==date.Value.Date).OrderBy(p=>File.GetCreationTime(p)).ToArray();
     foreach(string p in paths)list.Items.Add((list.Items.Count+1)+"　"+File.GetCreationTime(p).ToString("HH:mm:ss"));
     info.Text=paths.Length+" 条。时间仅供查找，请核实原文。";
    }catch{info.Text="本地库不可用。";}
   };
   list.SelectedIndexChanged+=delegate{
    pick=null;show.Clear();ok.Enabled=false;
    if(list.SelectedIndex<0)return;
    try{
     var v=ReportVault.Current.Read(paths[list.SelectedIndex]);
     show.Text=Trail.Lines(v[0]+"\n\n"+v[1]);pick=v;ok.Enabled=true;
    }catch{info.Text="读取失败，请确认当前 Windows 账号。";}
   };
   ok.Click+=delegate{if(pick!=null)f.DialogResult=DialogResult.OK;};
   if(f.ShowDialog(this)==DialogResult.OK&&pick!=null){
    if(demo||batch.Count>0)ClearAll();
    texts[index].Text=pick[0];texts[index+1].Text=pick[1];tabs.SelectedIndex=0;InvalidateReview();
   }
  }
 }
 void Compare(){
  InvalidateReview();
  try{current=new ReviewPair(texts.Select(c=>c.Text).ToArray());}
  catch(FormatException){status.Text="两版均需填写所见及诊断。模板需两栏齐全或全空。请排除身份信息、富文本和过长内容。";tabs.SelectedIndex=0;return;}
  diff.Text=current.Report();tabs.SelectedIndex=1;
  if(!current.ChangedA&&!current.ChangedB){status.Text="未发现文字改动，不生成纠错记忆。";return;}
  if(current.OrderOnly){status.Text="整句顺序发生变化，请核对上下文。本次不生成纠错提醒。";return;}
  var map=current.ReminderOptions();
  keys=map.Keys.ToArray();foreach(var key in keys)options.Items.Add(map[key]);
  UpdateEnabled();
  status.Text=demo?"合成示例不可加入记忆。":map.Count==0?"未匹配到纠错类别。润色可跳过，确需在两栏原文重现时提醒，可手动选择精确提醒。":"请选择提醒类别，或手动选择只匹配原稿的精确提醒。";
 }
 void Exact(){
  if(!exact.Enabled||current==null)return;
  var item=Patterns.Options(current.Original,current.Final).Single(k=>k.Key.StartsWith("精确"));
  int i=Array.IndexOf(keys,item.Key);
  if(i<0){keys=keys.Concat(new[]{item.Key}).ToArray();i=options.Items.Add(item.Value);}
  options.SelectedIndex=i;certify.Checked=false;
  status.Text="两栏原稿再次出现时才会提示。请确认本次确为纠错，再勾选并保存。";
 }
 void UpdateEnabled(){
  exact.Enabled=!demo&&current!=null&&!current.OrderOnly&&(current.ChangedA||current.ChangedB)&&tabs.SelectedIndex==1;
  certify.Enabled=exact.Enabled&&options.SelectedIndex>=0;
  teach.Enabled=certify.Enabled&&certify.Checked;
 }
 void Teach(){
  if(!teach.Enabled||current==null)return;
  string key=keys[options.SelectedIndex];
  if(MessageBox.Show(this,key+"\n\n"+(key.StartsWith("精确")?"仅在原稿两栏再次出现时提示。":"以后同类差异也会提示，请确认这是可复用的纠错。")+
    "\n只保存提醒类别或指纹，不学习病例具体数值，不写回报告。是否加入？","确认纠错",MessageBoxButtons.YesNo,MessageBoxIcon.Question,MessageBoxDefaultButton.Button2)!=DialogResult.Yes)return;
  status.Text=LessonStore.Current.Remember(current.Original,current.Final,key)?"已记住，可在原「纠错记忆」中撤销。":"该项已存在。";
  certify.Checked=false;
 }
 public ReviewWindow(){
  Text="RadCheck 4.8.2　|　审核学习";AutoScaleMode=AutoScaleMode.None;AutoScroll=true;StartPosition=FormStartPosition.CenterScreen;
  var area=Screen.PrimaryScreen.WorkingArea;ClientSize=new Size(Math.Min(1090,area.Width-35),Math.Min(755,area.Height-65));
  Font=new Font("Microsoft YaHei UI",10);ForeColor=ink;BackColor=Color.FromArgb(239,246,246);
  var title=Caption(this,"审核学习　/　原稿、终稿与科室模板",20,9,610);
  title.Font=new Font(Font.FontFamily,14,FontStyle.Bold);
  Caption(this,"仅本地比对　·　不自动写入记忆或报告",747,10,325).ForeColor=teal;
  ActionButton(new Button(),"导入双版本 CSV",20,52,152,Import);
  ActionButton(new Button(),"选原稿副本",182,52,121,()=>SelectLocal(0));
  ActionButton(new Button(),"选终稿副本",313,52,121,()=>SelectLocal(2));
  ActionButton(new Button(),"合成示例",444,52,102,Example);
  ActionButton(new Button(),"清空",556,52,83,ClearAll);
  Place(this,rows,655,56,213,32);rows.DropDownStyle=ComboBoxStyle.DropDownList;
  rows.SelectedIndexChanged+=delegate{if(rows.SelectedIndex>=0)Fill(batch[rows.SelectedIndex]);};
  ActionButton(new Button(),"查看差异",883,52,180,Compare);
  Place(this,summary,22,96,1040,53);
  Place(this,tabs,18,148,1050,432);
  var input=new TabPage("   对照原文   "){BackColor=Color.White};
  var output=new TabPage("   逐段差异   "){BackColor=Color.White};
  tabs.TabPages.Add(input);tabs.TabPages.Add(output);
  InitWording();
  Source(0,input,"01　修改前 · 请核实原稿");Source(1,input,"02　修改后 · 请核实终稿");Source(2,input,"03　同版科室模板（可选）");
  diff.Dock=DockStyle.Fill;diff.Multiline=true;diff.ReadOnly=true;diff.ScrollBars=ScrollBars.Vertical;diff.BackColor=Color.White;output.Controls.Add(diff);
  Place(this,certify,22,591,1030,30);certify.Text="我已核实两稿属于同一报告、同一审核轮次，终稿由我审核成功，且所选改动属于纠错。";
  Place(this,options,22,636,645,35);options.DropDownStyle=ComboBoxStyle.DropDownList;
  ActionButton(exact,"手动选精确提醒",679,631,184,Exact);
  ActionButton(teach,"记住这项提醒",877,631,186,Teach);
  Place(this,status,23,680,1040,56);status.ForeColor=teal;
  certify.CheckedChanged+=delegate{UpdateEnabled();};
  options.SelectedIndexChanged+=delegate{certify.Checked=false;UpdateEnabled();};
  tabs.SelectedIndexChanged+=delegate{
   UpdateEnabled();
   bool style=tabs.SelectedTab==language;
   certify.Visible=options.Visible=teach.Visible=exact.Visible=!style;
   status.Top=style?588:680;
   if(style)RenderWording();
   else if(!loading)status.Text=demo?"合成示例不会写入个人记忆。":fromTrail?"两次停笔未必对应提交和签发版本，请先核实。":"用词统计与纠错记忆独立。请先核实两版的归属和状态。";
  };
  ClearAll();
 }
}
