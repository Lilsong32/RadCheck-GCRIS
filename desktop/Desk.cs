using System;
using System.IO;
using System.Text;
using System.Text.RegularExpressions;
using System.Windows.Forms;
using System.Drawing;
using System.Linq;
using Microsoft.VisualBasic.FileIO;
partial class Desk:Form{
 readonly TabControl tabs=new TabControl{Dock=DockStyle.Fill};
 readonly TextBox x=Box(false),y=Box(false),result=Box(true),stage=Box(true),old=Box(false),diff=Box(true);
 static readonly string dir=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"RadCheck");
 static TextBox Box(bool read){return new TextBox{Multiline=true,ReadOnly=read,ScrollBars=ScrollBars.Vertical,Dock=DockStyle.Fill,BackColor=read?Color.FromArgb(241,247,248):Color.White,MaxLength=200000};}
 static Label L(string t){return new Label{Text=t,AutoSize=true,Margin=new Padding(4,9,5,3),ForeColor=Color.FromArgb(20,78,85)};}
 static Button B(string t,Action fn){
  var b=new Button{Text=t,AutoSize=true,Height=35,FlatStyle=FlatStyle.Flat,BackColor=Color.FromArgb(17,97,104),ForeColor=Color.White,Padding=new Padding(6,2,6,2)};
  b.FlatAppearance.BorderSize=0;b.Click+=delegate{try{fn();}catch(Exception){MessageBox.Show("操作未完成，请检查文件权限、输入内容或剪贴板。");}};return b;
 }
 static FlowLayoutPanel Bar(params Control[] controls){var bar=new FlowLayoutPanel{Dock=DockStyle.Fill,AutoScroll=true};bar.Controls.AddRange(controls);return bar;}
 TableLayoutPanel Page(string title,params int[] heights){
  var tab=new TabPage(title){BackColor=Color.White,Padding=new Padding(18)};
  tabs.TabPages.Add(tab);var layout=new TableLayoutPanel{Dock=DockStyle.Fill,ColumnCount=1,RowCount=heights.Length};
  foreach(int h in heights)layout.RowStyles.Add(new RowStyle(h>0?SizeType.Absolute:SizeType.Percent,Math.Abs(h)));
  tab.Controls.Add(layout);return layout;
 }
 static void Place(TableLayoutPanel p,params Control[] controls){for(int i=0;i<controls.Length;i++)p.Controls.Add(controls[i],0,i);}
 readonly ComboBox choices=new ComboBox{Width=260,DropDownStyle=ComboBoxStyle.DropDownList};
 readonly Label band=L("");
 void RefreshAll(){
  choices.Items.Clear();band.Text="";
  foreach(Match m in Tools.Size.Matches(x.Text+"\n"+y.Text))if(!choices.Items.Contains(m.Value))choices.Items.Add(m.Value);
  result.Text=String.IsNullOrWhiteSpace(x.Text)&&String.IsNullOrWhiteSpace(y.Text)?"请在左侧填写所见和诊断。停笔后将自动核对两栏。":Tools.Review(x.Text,y.Text);stage.Text=Tools.Evidence(x.Text,y.Text);
  diff.Text=Tools.Diff(old.Text,x.Text);
 }
 public Desk(string[] pair):this(pair,false){}
 internal Desk(string[] pair,bool preview){
  SuspendLayout();
  Text="RadCheck GCRIS 4.8.2  ·  个人影像助手";StartPosition=FormStartPosition.CenterScreen;
  AutoScaleMode=AutoScaleMode.None;
  Font=Ink472.F(14);var screen=Screen.FromPoint(Cursor.Position).WorkingArea;
  MinimumSize=new Size(Math.Min(screen.Width,980),Math.Min(screen.Height,675));
  ClientSize=new Size(Math.Min(1160,screen.Width-36),Math.Min(746,screen.Height-74));
  ReportPage472();
  var lung=Page("肺癌分期线索",64,52,42,-100);
  choices.SelectedIndexChanged+=delegate{band.Text="";};
  Place(lung,L("仅用于初诊非小细胞肺癌单发实性原发灶。请确认是原发灶尺寸，排除淋巴结、既往及转移灶测量。\r\n仅按最大径换算，不含侵犯等升期条件，不输出完整分期。依据 NCI PDQ 肺癌 T 分类表。"),Bar(choices,B("确认原发灶尺寸并换算",()=>{band.Text=choices.SelectedIndex<0?"请先选择测量值。":Tools.SizeBand(choices.Text);})),band,stage);
  Place(Page("前后对照",36,-42,38,-58),L("粘贴同一患者的前次所见，与「报告核对」中的本次所见逐句对比"),old,L("按句号、分号和换行拆分。文字变化不能直接解释为病情变化。"),diff);
  Calculator();
  if(!preview){Library(false);Library(true);Pathology();History();Archive();StyleMemory();}
  else foreach(string t in new[]{"个人短语","病例索引","病理回查","历史检查","本地报告库","用语记忆"})Page(t,-100);
  BuildFrame472(pair!=null);
  ResumeLayout(true);
  if(pair!=null){x.Text=pair[0];y.Text=pair[1];}
  Shown+=delegate{x.Select(0,0);y.Select(0,0);};
  if(preview){
   result.Text="所见与诊断的节段不同。\r\n\r\n所见    L4/5 椎间盘突出\r\n诊断    L2/3 椎间盘突出\r\n\r\n请返回原报告核对节段。";return;
  }
  var timer=new Timer{Interval=450};timer.Tick+=delegate{timer.Stop();RefreshAll();};
  EventHandler changed=delegate{result.Clear();stage.Clear();diff.Clear();choices.Items.Clear();band.Text="";timer.Stop();timer.Start();};
  x.TextChanged+=changed;y.TextChanged+=changed;old.TextChanged+=changed;
  FormClosed+=delegate{timer.Dispose();};RefreshAll();
 }
 void Calculator(){
  var mode=new ComboBox{DropDownStyle=ComboBoxStyle.DropDownList,Width=265};
  mode.Items.AddRange(new object[]{"数值变化率","数值比值","椭球体积","体积倍增时间"});
  var a=new TextBox();var b=new TextBox();var c=new TextBox();var info=L("");var output=L("");
  mode.SelectedIndexChanged+=delegate{
   c.Enabled=mode.SelectedIndex>=2;
   info.Text=new[]{"A 前次值，B 本次值。变化率 = (B − A) / A","A 参考值，B 待比较值。比值 = B / A","A、B、C 分别为三个正交全径（mm）。体积 = πABC / 6","A 前次体积，B 本次体积，C 间隔天数。体积需同单位，不能填直径。"}[mode.SelectedIndex];
   a.Clear();b.Clear();c.Clear();output.Text="";
  };mode.SelectedIndex=0;
  foreach(var box in new[]{a,b,c})box.TextChanged+=delegate{output.Text="";};
  var sizes=Box(true);
  Action extract=delegate{sizes.Text=String.Join("    ",Tools.Size.Matches(x.Text+"\n"+y.Text).Cast<Match>().Select(m=>m.Value).ToArray());};
  tabs.SelectedIndexChanged+=delegate{if(tabs.SelectedIndex==3)extract();};
  Place(Page("测量计算",50,60,50,55,65,36,-100),Bar(mode),info,Bar(L("A"),a,L("B"),b,L("C"),c),Bar(B("计算",()=>{
   double av,bv,cv=0;
   if(!Double.TryParse(a.Text,out av)||!Double.TryParse(b.Text,out bv)||(c.Enabled&&!Double.TryParse(c.Text,out cv))){output.Text="请填写有效数值。";return;}
   output.Text=Tools.Calc(mode.SelectedIndex,av,bv,cv);
  })),output,L("本次报告中的尺寸原文，需人工确认对应病灶及单位"),sizes);
 }
 void Library(bool cases){
  string file=Path.Combine(dir,cases?"case-tags.txt":"phrases.txt");
  var q=new TextBox{Width=240};var entries=new ListBox{Dock=DockStyle.Fill,HorizontalScrollbar=true};
  var input=new TextBox{Width=440,MaxLength=cases?80:450};var all=new System.Collections.Generic.List<string>();
  if(File.Exists(file))try{all.AddRange(File.ReadAllLines(file));}catch{MessageBox.Show("个人资料读取失败，已暂停此页编辑。");return;}
  Action refresh=delegate{entries.Items.Clear();foreach(var line in all)if(line.IndexOf(q.Text,StringComparison.OrdinalIgnoreCase)>=0)entries.Items.Add(line);};
  Action save=delegate{Directory.CreateDirectory(dir);File.WriteAllLines(file,all.ToArray(),Encoding.UTF8);refresh();};
  q.TextChanged+=delegate{refresh();};refresh();
  var actions=Bar(B("删除选中",()=>{if(entries.SelectedItem!=null&&MessageBox.Show("删除选中项？","RadCheck",MessageBoxButtons.YesNo)==DialogResult.Yes){all.Remove(entries.SelectedItem.ToString());save();}}));
  if(!cases)actions.Controls.Add(B("插入所见草稿",()=>{if(entries.SelectedItem!=null){x.SelectedText=entries.SelectedItem.ToString();tabs.SelectedIndex=0;}}));
  Place(Page(cases?"病例索引":"个人短语",60,50,-100,55,50),L(cases?"仅保存自编代号和标签，如 A07 肺结节 待随访。请勿输入患者身份信息。":"输入可复用的个人短语，按关键词查找并插入本地所见草稿。请勿保存患者信息。"),Bar(L("搜索"),q),entries,Bar(input,B("添加到本机",()=>{
   string v=input.Text.Trim();if(v==""||all.Contains(v))return;
   if(cases&&(!Regex.IsMatch(v,@"^[A-Za-z][A-Za-z0-9_-]{1,15}\s+\S")||Regex.IsMatch(v,@"\d{6}"))){MessageBox.Show("请填写自编英文代号、空格和标签，避免长数字。");return;}
   all.Add(v);save();input.Clear();q.Clear();
  })),actions);
 }
 void History(){
  const string home="https://www.imagingunion.com/iunet/login/main";
  var list=new ListBox{Dock=DockStyle.Fill,HorizontalScrollbar=true};
  var title=new TextBox{Width=320};
  var link=new TextBox{Dock=DockStyle.Fill};
  var report=Box(false);
  var records=new System.Collections.Generic.List<string[]>();
  Action reset=()=>{list.ClearSelected();title.Clear();link.Clear();report.Clear();};
  list.SelectedIndexChanged+=delegate{
   if(list.SelectedIndex<0)return;
   var r=records[list.SelectedIndex];title.Text=r[0];link.Text=r[1];report.Text=r[2];
  };
  var check=new CheckBox{AutoSize=true,Text="已核对姓名及患者编号或出生日期、检查日期",Margin=new Padding(5,10,0,0)};
  EventHandler invalidate=delegate{check.Checked=false;};
  title.TextChanged+=invalidate;link.TextChanged+=invalidate;report.TextChanged+=invalidate;list.SelectedIndexChanged+=invalidate;
  x.TextChanged+=invalidate;y.TextChanged+=invalidate;
  Func<bool> verified=()=>{
   if(check.Checked)return true;
   MessageBox.Show("请先核对身份和检查日期，避免同名误配。");return false;
  };
  Func<bool> valid=()=>{
   Uri u;
   if(Uri.TryCreate(link.Text.Trim(),UriKind.Absolute,out u)&&u.Scheme=="https"&&u.IsDefaultPort&&u.Host=="www.imagingunion.com"&&u.UserInfo=="")return true;
   MessageBox.Show("仅支持 www.imagingunion.com 的 HTTPS 链接。其他情况请从影联网内阅片。");return false;
  };
  Place(Page("历史检查",48,42,-40,48,35,36,-60,45,55),
   Bar(B("打开影联网",()=>System.Diagnostics.Process.Start(home)),L("在网页按姓名或编号查询，手动添加检查。仅本窗口保留。")),
   L("仅限同一患者。切换患者请关闭工作区重开。选择记录将载入已添加的内容。"),
   list,Bar(L("日期 / 医院 / 部位"),title,B("新建",reset),B("清空列表",()=>{if(MessageBox.Show("清除列表和编辑框？前后对照页保持不变。","历史检查",MessageBoxButtons.YesNo)==DialogResult.Yes){reset();records.Clear();list.Items.Clear();}})),
   L("影联网阅片网址（可选，仅填平台允许复用的链接，勿填登录凭据）"),link,
   report,Bar(check,L("上框粘贴前次影像所见")),
   Bar(B("添加到列表",()=>{
    if(String.IsNullOrWhiteSpace(title.Text)){MessageBox.Show("请填写检查日期和部位。");return;}
    if(!verified()||(link.TextLength>0&&!valid()))return;
    records.Add(new[]{title.Text,link.Text,report.Text});list.Items.Add(title.Text);reset();
   }),B("浏览器阅片",()=>{if(verified()&&valid())System.Diagnostics.Process.Start(new Uri(link.Text.Trim()).AbsoluteUri);}),
   B("送至前后对照",()=>{
    if(!verified()||String.IsNullOrWhiteSpace(report.Text))return;
    if(old.TextLength>0&&MessageBox.Show("替换对照页的前次所见？","历史检查",MessageBoxButtons.YesNo)!=DialogResult.Yes)return;
    old.Text=report.Text;tabs.SelectedIndex=2;
   })));
 }
 void Pathology(){
  string file=Path.GetFullPath(Path.Combine(Application.StartupPath,@"..\..\资料\全量病理_去重清单.csv"));
  var input=new TextBox{Width=200};var output=Box(true);
  var type=new ComboBox{Width=110,DropDownStyle=ComboBoxStyle.DropDownList};type.Items.AddRange(new object[]{"病理号","登记号"});type.SelectedIndex=0;
  input.TextChanged+=delegate{output.Clear();};type.SelectedIndexChanged+=delegate{output.Clear();};
  tabs.SelectedIndexChanged+=delegate{if(tabs.SelectedIndex!=6){input.Clear();output.Clear();}};
  Place(Page("病理回查",55,60,-100),L("仅限获授权的本地清单。按完整编号查询，请另行核对患者身份和检查日期。"),Bar(type,input,B("精确查找",()=>{
   output.Clear();if(input.Text.Trim()=="")return;
   if(!File.Exists(file)){MessageBox.Show("请先选择本地病理清单 CSV。");return;}
   using(var csv=new TextFieldParser(file,Encoding.UTF8,true)){
    csv.SetDelimiters(",");csv.HasFieldsEnclosedInQuotes=true;
    var cols=csv.ReadFields();int id=Array.IndexOf(cols,type.Text),date=Array.IndexOf(cols,"报告日期"),dx=Array.IndexOf(cols,"诊断");
    if(Math.Min(id,Math.Min(date,dx))<0)throw new InvalidDataException();
    var lines=new StringBuilder();int count=0;
    while(!csv.EndOfData){var row=csv.ReadFields();if(row.Length!=cols.Length)throw new InvalidDataException();
     if(row[id].Trim()==input.Text.Trim()){count++;if(count<=20)lines.AppendLine(row[date]+"    "+row[dx]).AppendLine();}}
    output.Text="匹配 "+count+" 条，最多显示 20 条。\r\n"+lines;
   }
  }),B("选择清单",()=>{using(var d=new OpenFileDialog{Filter="病理清单|*.csv"})if(d.ShowDialog()==DialogResult.OK){file=d.FileName;output.Clear();}})),output);
 }
}
