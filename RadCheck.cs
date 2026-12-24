using System;
using System.IO;
using System.Drawing;
using System.Windows.Forms;
using System.Windows.Automation;
using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Collections.Generic;
using System.Threading;
class RadCheck:Form {
 [DllImport("user32.dll")]static extern IntPtr GetForegroundWindow();
 [DllImport("user32.dll")]static extern uint GetWindowThreadProcessId(IntPtr w,out uint pid);
 [DllImport("user32.dll")]static extern bool RegisterHotKey(IntPtr h,int id,uint mods,uint key);
 [DllImport("user32.dll")]static extern bool UnregisterHotKey(IntPtr h,int id);
 readonly LocalRules rules=new LocalRules(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"RadCheck","Lab168"));
 readonly NotifyIcon tray=new NotifyIcon();
 readonly Label label=new Label{Dock=DockStyle.Fill,TextAlign=ContentAlignment.MiddleLeft,Padding=new Padding(16,5,16,5),UseMnemonic=false};
 readonly System.Windows.Forms.Timer timer=new System.Windows.Forms.Timer{Interval=150};
 IntPtr owner;DateTime until;bool busy;
 AutomationElement first,second;IntPtr bound;
 protected override bool ShowWithoutActivation{get{return true;}}
 protected override CreateParams CreateParams{get{var p=base.CreateParams;p.ExStyle|=0x08000000|0x80;return p;}}
 string[] snapshot;
 void OpenDesk(string[] pair){Clear();using(var d=new Desk(pair))d.ShowDialog();}
 void Clear(){snapshot=null;Hide();label.Text="";timer.Stop();}
 void Notice(IntPtr w,string s,bool warn){
  if(w!=GetForegroundWindow())return;
  owner=w;until=DateTime.UtcNow.AddSeconds(7);label.Text=s+(snapshot==null?"":"\n点击打开助手");
  BackColor=warn?Color.FromArgb(137,53,14):Color.FromArgb(17,69,83);
  var r=Screen.FromHandle(w).WorkingArea;
  Bounds=new Rectangle(r.Right-445,r.Top+24,420,Math.Min(360,75+25*(s.Split('\n').Length-1)));
  Show();timer.Start();
 }
 void Forget(){first=null;second=null;bound=IntPtr.Zero;}
 [StructLayout(LayoutKind.Sequential)]struct GuiInfo{
  public int size,flags; public IntPtr active,focus,capture,menu,move,caret; public int l,t,r,b;
 }
 [DllImport("user32.dll")]static extern bool GetGUIThreadInfo(uint id,ref GuiInfo info);
 readonly System.Windows.Forms.Timer watch=new System.Windows.Forms.Timer{Interval=150};
 IntPtr previous,previousFocus;
 bool armed,probing;int epoch;
 bool[] registered=new bool[9];
 static bool IsClient(uint pid){
  try{using(var p=Process.GetProcessById((int)pid))return String.Equals(p.ProcessName,"Kodak.GCRIS",StringComparison.OrdinalIgnoreCase);}catch{return false;}
 }
 Keys[] shortcuts=Shortcuts.LoadKeys();
 string KeyName(int id){return Shortcuts.NameOf(shortcuts[id]);}
 bool Bind(int id,Keys k){return RegisterHotKey(Handle,id,Shortcuts.Mods(k),(uint)(k&Keys.KeyCode));}
 void Configure(){
  watch.Stop();epoch++;Clear();Arm(false);
  for(int k=6;k<=8;k++)if(registered[k]){UnregisterHotKey(Handle,k);registered[k]=false;}
  try{using(var f=new Shortcuts(shortcuts)){
   f.Available=delegate(Keys key){if(!Bind(50,key))return false;UnregisterHotKey(Handle,50);return true;};
   if(f.ShowDialog()==DialogResult.OK)shortcuts=f.Values;
  }}finally{previous=new IntPtr(-1);Watch();watch.Start();}
 }

 void Arm(bool enable){
  if(armed&&!enable){UnregisterHotKey(Handle,18);armed=false;}
  if(enable&&!armed)armed=Bind(18,shortcuts[18]);
  tray.Text=armed?"GCRIS 2.4 | "+KeyName(18)+" 同时检查两栏":registered[8]?"GCRIS 2.4 | "+KeyName(8)+" 检查":"GCRIS 2.4 | 等待 GCRIS 报告窗口";
 }

 readonly ToolStripMenuItem state=new ToolStripMenuItem("自动质控 · 等待编辑报告"){Enabled=false};
 readonly ToolStripMenuItem automatic=new ToolStripMenuItem("两栏稳定后自动读取并质控"){CheckOnClick=true};
 static readonly string offFile=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"RadCheck","pause-auto.txt");
 readonly IdleGate gate=new IdleGate();
 bool inReport,checking,autoNotice,clientActive;long nextProbe,nextRead; readonly Stopwatch clock=Stopwatch.StartNew();
 int queuedKey,queuedEpoch;
 void ResetScan(){
  gate.Reset();inReport=false;autoNotice=false;nextProbe=nextRead=0;
  if(!automatic.Checked)state.Text="自动质控 · 已暂停";
  else if(state.Text=="自动质控 · 已暂停")state.Text="自动质控 · 等待编辑报告";
 }
 void EnableScan(){
  try{
   if(automatic.Checked){if(File.Exists(offFile))File.Delete(offFile);}
   else{Directory.CreateDirectory(Path.GetDirectoryName(offFile));File.WriteAllText(offFile,"paused");}
  }catch{MessageBox.Show("本次选择仅在当前运行期间生效。");}
  epoch++;previous=new IntPtr(-1);Clear();ResetScan();
 }
 void OnIdle(IntPtr w,uint pid){
  if(!automatic.Checked||busy||checking||probing||!inReport)return;
  if(clock.ElapsedMilliseconds<nextRead)return;
  nextRead=clock.ElapsedMilliseconds+800;
  int stamp=epoch;
  string[] previousPair=gate.LastHandled();
  int key=bound==w&&first!=null&&second!=null?8:18;
  checking=true;
  ThreadPool.QueueUserWorkItem(delegate{
   string result;bool warn=true;string[] data=null;
   try{result=Check(w,key,pid,out warn,out data,previousPair);}
   catch(FormatException){result="个人词库格式异常";}
   catch(NotSupportedException){result="输入框不支持文本读取";}
   catch{result="读取不稳定或无权限，正在重试";}
   try{BeginInvoke(new Action(()=>{
    checking=false;
    if(queuedKey!=0){
     int next=queuedKey;queuedKey=0;
     if(queuedEpoch==epoch&&w==GetForegroundWindow())Manual(next);
     return;
    }
    if(epoch!=stamp||!automatic.Checked||GetForegroundWindow()!=w)return;
    if(data==null){
     gate.Reset();if(autoNotice)Clear();
     state.Text="自动质控 · "+result;
     inReport=false;nextProbe=clock.ElapsedMilliseconds+1250;return;
    }
    if(!gate.Same(data)){
     if(autoNotice||snapshot!=null)Clear();
     state.Text="自动质控 · 已读两栏，等待文字稳定";
    }
    if(!gate.Accept(data,clock.ElapsedMilliseconds))return;
    bool conflict=warn&&result.StartsWith("请核对 ",StringComparison.Ordinal);
    string count="所见 "+data[0].Length+" 字 · 诊断 "+data[1].Length+" 字";
    string detail=conflict?result:warn?"未找到可比较的个人词对":"已比较，未见词对冲突";
    state.Text="自动质控 · "+count+" · "+(conflict?"请核对词对":detail);
    snapshot=data;autoNotice=true;Notice(w,count+"\n"+detail,conflict);
   }));}catch(InvalidOperationException){}
  });
 }
 void Watch(){
  var w=GetForegroundWindow();uint pid;uint tid=GetWindowThreadProcessId(w,out pid);
  var gi=new GuiInfo();gi.size=Marshal.SizeOf(gi);
  IntPtr focus=tid!=0&&GetGUIThreadInfo(tid,ref gi)?gi.focus:IntPtr.Zero;
  if(w==previous&&focus==previousFocus){
   if(!clientActive)return;
   if(inReport){OnIdle(w,pid);return;}
   if(probing||busy||checking||clock.ElapsedMilliseconds<nextProbe)return;
  }else{
   ResetScan();epoch++;previous=w;previousFocus=focus;Clear();Arm(false);
   clientActive=w!=IntPtr.Zero&&IsClient(pid);
   for(int k=6;k<=8;k++){
    if(!clientActive&&registered[k]){UnregisterHotKey(Handle,k);registered[k]=false;}
    if(clientActive&&!registered[k])registered[k]=Bind(k,shortcuts[k]);
   }
   Arm(false);
   if(!clientActive||probing||busy||checking)return;
   if(automatic.Checked)state.Text="自动质控 · 正在识别当前输入框";
  }
  nextProbe=clock.ElapsedMilliseconds+1500;
  probing=true;int stamp=epoch;
  ThreadPool.QueueUserWorkItem(delegate{
   bool ok=false,canBind=false;
   try{
    var e=ReportField(AutomationElement.FocusedElement,pid);
    if(Editable(e,pid)){
     var id=e.Current.AutomationId;
     ok=id=="_rich2"||id=="_rich3";
     canBind=bound==w&&first!=null&&second!=null&&(Automation.Compare(first,e)||Automation.Compare(second,e));
    }
   }catch{}
   try{BeginInvoke(new Action(()=>{
    probing=false;if(stamp!=epoch||w!=GetForegroundWindow())return;
    Arm(ok);inReport=ok||canBind;
    if(automatic.Checked&&!inReport)state.Text="自动质控 · 未识别报告框，可用快捷键绑定两栏";
   }));}catch(InvalidOperationException){}
  });
 }
 static AutomationElement ReportField(AutomationElement original,uint pid){
  var e=original;
  for(int i=0;e!=null&&i<6;i++){
   var info=e.Current;
   if(info.ProcessId!=pid||info.IsPassword)return null;
   if((info.AutomationId=="_rich2"||info.AutomationId=="_rich3")&&Editable(e,pid))return e;
   if(info.AutomationId=="RptEditorCtrl"||info.ControlType==ControlType.Window)break;
   e=TreeWalker.RawViewWalker.GetParent(e);
  }
  return original;
 }
 static AutomationElement Scope(AutomationElement f,AutomationElement root,uint pid){
  var e=f;
  for(int i=0;i<25;i++){
   if(Automation.Compare(e,root))return root;
   e=TreeWalker.RawViewWalker.GetParent(e);
   if(e==null||e.Current.ProcessId!=pid)break;
   if(e.Current.AutomationId=="RptEditorCtrl")return e;
  }
  return root;
 }
 RadCheck(){
  watch.Tick+=delegate{Watch();};
  FormBorderStyle=FormBorderStyle.None;ShowInTaskbar=false;TopMost=true;StartPosition=FormStartPosition.Manual;
  Controls.Add(label);Font=new Font("Microsoft YaHei UI",11);ForeColor=Color.White;
  label.Click+=delegate{if(snapshot!=null)OpenDesk(snapshot);else Clear();};
  timer.Tick+=delegate{if(owner!=GetForegroundWindow()||DateTime.UtcNow>=until)Clear();};
  tray.Icon=SystemIcons.Information;tray.Text="GCRIS 2.4 | "+KeyName(8)+" 检查当前报告";
  tray.ContextMenuStrip=new ContextMenuStrip();
  automatic.Checked=!File.Exists(offFile);automatic.Click+=delegate{EnableScan();};
  ResetScan();tray.ContextMenuStrip.Items.Add(automatic);tray.ContextMenuStrip.Items.Add(state);
  tray.ContextMenuStrip.Items.Add(new ToolStripSeparator());
  tray.ContextMenuStrip.Items.Add("打开空白助手（报告请点击读取提示）",null,delegate{OpenDesk(null);});
  tray.ContextMenuStrip.Items.Add("快捷键设置",null,delegate{Configure();});
  tray.DoubleClick+=delegate{Configure();};
  tray.ContextMenuStrip.Items.Add("编辑个人词库",null,delegate{Clear();try{rules.Edit(null);}catch{MessageBox.Show("无法读取个人词库。");}});
  tray.ContextMenuStrip.Items.Add("清除本次字段绑定",null,delegate{epoch++;Forget();Clear();previous=new IntPtr(-1);});
  tray.ContextMenuStrip.Items.Add("使用说明",null,delegate{MessageBox.Show("两栏文字稳定约 2 秒后显示字数和个人词对检查结果。不会阻止审核。\n在所见或诊断框按 "+KeyName(18)+" 同时检查两栏。若无反应，按 "+KeyName(8)+"。\n若识别失败，依次在所见框按 "+KeyName(6)+"、诊断框按 "+KeyName(7)+"，再按 "+KeyName(8)+"。\n只比较个人词库中的成对短语，不代表完整质控。");});
  tray.ContextMenuStrip.Items.Add("退出",null,delegate{Application.ExitThread();});
 }
 static bool Editable(AutomationElement e,uint pid){
  if(e==null)return false;var c=e.Current;
  return c.ProcessId==pid&&!c.IsPassword&&c.IsEnabled&&!c.IsOffscreen&&(c.ControlType==ControlType.Edit||c.ControlType==ControlType.Document);
 }
 static AutomationElement Unique(AutomationElementCollection list,string id,uint pid){
  AutomationElement found=null;
  foreach(AutomationElement e in list)if(e.Current.AutomationId==id&&Editable(e,pid)){
   if(found!=null)return null;found=e;
  }return found;
 }
 string Check(IntPtr w,int key,uint pid,out bool warn,out string[] captured,string[] previousPair=null){
  captured=null;
  warn=true;
  var f=ReportField(AutomationElement.FocusedElement,pid);
  if(!Editable(f,pid))return "请先点击 GCRIS 报告的所见或诊断输入框。";
  var root=AutomationElement.FromHandle(w);
  if(key==18&&(f.Current.AutomationId!="_rich2"&&f.Current.AutomationId!="_rich3"))return "当前焦点不是已识别的报告框。";
  if(key==18||(key==8&&bound!=w))root=Scope(f,root,pid);
  var list=root.FindAll(TreeScope.Descendants,new OrCondition(new PropertyCondition(AutomationElement.ControlTypeProperty,ControlType.Document),new PropertyCondition(AutomationElement.ControlTypeProperty,ControlType.Edit)));
  bool hasFocus=false;foreach(AutomationElement e in list)if(Automation.Compare(e,f)){hasFocus=true;break;}
  if(!hasFocus)return "焦点不在当前窗口，未检查。";
  if(key==6){Forget();first=f;bound=w;warn=false;return "所见已选定。请在诊断框按 "+KeyName(7)+"。";}
  if(key==7){
   if(bound!=w||first==null||Automation.Compare(first,f))return "请先在另一所见框按 "+KeyName(6)+"。";
   second=f;warn=false;return "两栏已绑定。按 "+KeyName(8)+" 检查。";
  }
  var x=Unique(list,"_rich2",pid);var y=Unique(list,"_rich3",pid);
  if(key!=18&&w==bound){
   x=null;y=null;
   foreach(AutomationElement e in list){
    if(first!=null&&Automation.Compare(first,e))x=e;
    if(second!=null&&Automation.Compare(second,e))y=e;
   }
  }
  if(x==null||y==null)return "未识别两栏。所见按 "+KeyName(6)+"，诊断按 "+KeyName(7)+"，然后重新检查。";
  if(!Automation.Compare(f,x)&&!Automation.Compare(f,y))return "请在已识别的报告框内触发检查。";
  if(w!=GetForegroundWindow())return "窗口已切换，未检查。";
  var reader=new Reader(x,y,(int)pid);var pair=reader.Snapshot();
  if(String.IsNullOrWhiteSpace(pair[0])||String.IsNullOrWhiteSpace(pair[1]))return "所见 "+pair[0].Length+" 字 · 诊断 "+pair[1].Length+" 字，等待两栏填写";
  if(previousPair!=null&&pair[0]==previousPair[0]&&pair[1]==previousPair[1]){
   captured=pair;warn=false;return "";
  }
  int compared;var issues=rules.Check(pair[0],pair[1],out compared);
  var again=reader.Snapshot();
  if(again[0]!=pair[0]||again[1]!=pair[1]||!Automation.Compare(f,ReportField(AutomationElement.FocusedElement,pid)))return "内容或焦点已改变，请重新检查。";
  captured=pair;
  if(compared==0)return "未比较。两栏没有可唯一匹配的个人词对。";
  if(issues.Count==0){warn=false;return "仅比较了 "+compared+" 组词，未见字面冲突。";}
  string msg="请核对 "+issues.Count+" 组词对   ·   所见 → 诊断";
  for(int i=0;i<Math.Min(issues.Count,5);i++){
   dynamic hit=issues[i];msg+="\n"+hit.reportFindings+" → "+hit.reportConclusions;
  }
  return msg;
 }
 protected override void WndProc(ref Message m){
  if(m.Msg==0x312&&m.WParam.ToInt32()==50)return;if(m.Msg!=0x312){base.WndProc(ref m);return;}
  Manual(m.WParam.ToInt32());
 }
 void Manual(int key){
  if(checking){queuedKey=key;queuedEpoch=epoch;return;}
  if(busy)return;autoNotice=false;Clear();var w=GetForegroundWindow();uint pid;GetWindowThreadProcessId(w,out pid);
  try{using(var proc=Process.GetProcessById((int)pid))if(!String.Equals(proc.ProcessName,"Kodak.GCRIS",StringComparison.OrdinalIgnoreCase)){Notice(w,"请在 GCRIS 报告窗口中使用。",true);return;}}catch{return;}
  int stamp=epoch;busy=true;
  ThreadPool.QueueUserWorkItem(delegate{
   bool warn=true;string result;string[] data=null;
   try{result=Check(w,key,pid,out warn,out data);
   if(data!=null&&Tools.Lung(data[0]+data[1]))result+="\n可核对肺癌分期线索";}
   catch(FormatException e){result=e.Message;}
   catch{Forget();result="读取失败，请重新绑定输入框或检查 GCRIS 权限。";}
   try{BeginInvoke(new Action(()=>{busy=false;if(stamp==epoch&&w==GetForegroundWindow()){if(key==7&&second!=null){gate.Reset();inReport=true;}
    if(ReportVault.Capture&&data!=null&&(key==8||key==18)){
     try{result+="\n"+ReportVault.Current.Save(data[0],data[1],false);}catch{result+="\n本地保存失败，请手动复核";warn=true;}
    }
    if(data!=null)gate.Handled(data);snapshot=data;Notice(w,result,warn);}}));}catch(InvalidOperationException){}
  });
 }
 [STAThread]static int Main(string[] args){
  if(args.Length==1&&args[0]=="--desk"){Application.EnableVisualStyles();Application.Run(new Desk(null));return 0;}
  Application.EnableVisualStyles();bool unique;
  using(var mutex=new Mutex(true,@"Local\RadCheckPersonal1658",out unique)){
   if(!unique){MessageBox.Show("RadCheck 已在系统托盘运行。");return 0;}
   using(var app=new RadCheck()){
    try{
     app.tray.Visible=true;app.tray.ShowBalloonTip(3000,"RadCheck GCRIS 2.4 已启动",(app.automatic.Checked?"文字稳定后显示两栏字数。":"自动质控已暂停。")+"手动检查按 "+app.KeyName(18)+"，双击托盘图标可修改。",ToolTipIcon.Info);
     app.Watch();app.watch.Start();Application.Run();
    }finally{
     app.watch.Stop();app.Arm(false);
     for(int k=6;k<=8;k++)if(app.registered[k])UnregisterHotKey(app.Handle,k);
     app.tray.Dispose();
    }
   }
  }return 0;
 }
}


