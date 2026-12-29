using System;
using System.IO;
using System.Drawing;
using System.Windows.Forms;
using System.Windows.Automation;
using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Collections.Generic;
using System.Threading;
partial class RadCheck:Form {
 [DllImport("user32.dll")]static extern IntPtr GetForegroundWindow();
 [DllImport("user32.dll")]static extern uint GetWindowThreadProcessId(IntPtr w,out uint pid);
 [DllImport("user32.dll")]static extern bool RegisterHotKey(IntPtr h,int id,uint mods,uint key);
 [DllImport("user32.dll")]static extern bool UnregisterHotKey(IntPtr h,int id);
 readonly LocalRules rules=new LocalRules(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"RadCheck","Lab168"));
 readonly NotifyIcon tray=new NotifyIcon();
 readonly ReadNotice472 card=new ReadNotice472();
 readonly System.Windows.Forms.Timer timer=new System.Windows.Forms.Timer{Interval=150};
 IntPtr owner;DateTime until;bool busy;
 AutomationElement first,second;IntPtr bound;
 protected override bool ShowWithoutActivation{get{return true;}}
 protected override CreateParams CreateParams{get{var p=base.CreateParams;p.ExStyle|=0x08000000|0x80;return p;}}
 string[] snapshot;
 void OpenDesk(string[] pair){Clear();using(var d=new Desk(pair))d.ShowDialog();}
 void Clear(){snapshot=null;Hide();timer.Stop();card.Prepare("",false,null,null,412);}
 void Notice(IntPtr w,string s,bool warn,string saved=null){
  if(w!=GetForegroundWindow())return;
  owner=w;until=DateTime.UtcNow.AddSeconds(7);
  var r=Screen.FromHandle(w).WorkingArea;
  int width=Math.Min(418,r.Width-26),height=card.Prepare(s,warn,snapshot,saved,width);
  Bounds=new Rectangle(r.Right-width-16,r.Top+16,width,height);
  using(var shape=Ink472.Rounded(new Rectangle(0,0,width,height),12)){
   var prior=Region;Region=new Region(shape);if(prior!=null)prior.Dispose();
  }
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
 bool[] registered=new bool[10];
 static bool IsClient(uint pid){
  try{using(var p=Process.GetProcessById((int)pid))return String.Equals(p.ProcessName,"Kodak.GCRIS",StringComparison.OrdinalIgnoreCase);}catch{return false;}
 }
 Keys[] shortcuts=Shortcuts.LoadKeys();
 string KeyName(int id){return Shortcuts.NameOf(shortcuts[id]);}
 bool Bind(int id,Keys k){return RegisterHotKey(Handle,id,Shortcuts.Mods(k),(uint)(k&Keys.KeyCode));}
 void Configure(){
  watch.Stop();epoch++;Clear();Arm(false);
  for(int k=6;k<=9;k++)if(registered[k]){UnregisterHotKey(Handle,k);registered[k]=false;}
  try{using(var f=new Shortcuts(shortcuts)){
   f.Available=delegate(Keys key){if(!Bind(50,key))return false;UnregisterHotKey(Handle,50);return true;};
   if(f.ShowDialog()==DialogResult.OK)shortcuts=f.Values;
  }}finally{previous=new IntPtr(-1);Watch();watch.Start();}
 }

 void Arm(bool enable){
  if(armed&&!enable){UnregisterHotKey(Handle,18);armed=false;}
  if(enable&&!armed)armed=Bind(18,shortcuts[18]);
  tray.Text=armed?"GCRIS 4.8.2 | "+KeyName(18)+" 同时检查两栏":registered[8]?"GCRIS 4.8.2 | "+KeyName(8)+" 检查":"GCRIS 4.8.2 | 等待 GCRIS 报告窗口";
 }

 readonly ToolStripMenuItem state=new ToolStripMenuItem("自动质控 · 等待编辑报告"){Enabled=false};
 readonly ToolStripMenuItem automatic=new ToolStripMenuItem("两栏稳定后自动读取并质控"){CheckOnClick=true};
 static readonly string offFile=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"RadCheck","pause-auto.txt");
 readonly ScanGuard guard=new ScanGuard(),manualGuard=new ScanGuard();
 readonly ToolStripMenuItem health=new ToolStripMenuItem("最近读取 · 等待报告"){Enabled=false};
 readonly ToolStripMenuItem archiveCount=new ToolStripMenuItem("本地留稿 · 查看今日和累计条数");
 string lastArchive="本次启动后尚未留稿";
 string RecordDraft(string[] data){
  string status=ReportVault.Current.CaptureText(data);
  lastArchive=DateTime.Now.ToString("HH:mm:ss")+" · "+status;
  archiveCount.Text="本地留稿 · 查看数量 | "+lastArchive;
  return status;
 }
 void ShowArchiveCount(){
  archiveCount.Enabled=false;
  ThreadPool.QueueUserWorkItem(delegate{
   string counts;
   try{counts=ReportVault.Current.Counts(DateTime.Today);}
   catch{counts="无法统计，请检查本地库访问权限。";}
   try{BeginInvoke(new Action(()=>{
    archiveCount.Enabled=true;
    string mode=(!ReportVault.Current.Capture?"文本保存已关闭":automatic.Checked?"自动留稿已开启":"自动读取已暂停，仅手动核对时留稿");
    MessageBox.Show(counts+"\n"+mode+"\n"+lastArchive+
     "\n\n按本机现存加密文件的创建日期统计。相同文本去重，不同修改稿可能分别保存。条数不代表患者数或已审核报告数。"+
     "\n\n仅在获准的个人账号使用。可从空白助手的「本地报告库」关闭文本保存。","GCRIS · 本地留稿");
   }));}catch(InvalidOperationException){}
  });
 }
 int timeouts,readFailures;
 long retryClient;
 int BeginScan(int ms){
  int id=guard.Start(clock.ElapsedMilliseconds,ms);
  if(id==0)state.Text="自动质控 · 多个读取仍未返回，请退出后重启助手";
  return id;
 }
 readonly IdleGate gate=new IdleGate();
 bool inReport,checking,autoNotice,clientActive;long nextProbe,nextRead; readonly Stopwatch clock=Stopwatch.StartNew();
 int queuedKey,queuedEpoch;
 void ResetScan(){
  observer.ResetCandidate();
  gate.Reset();inReport=false;autoNotice=false;nextProbe=nextRead=0;
  if(!automatic.Checked)state.Text="自动质控 · 已暂停";
  else if(state.Text=="自动质控 · 已暂停")state.Text="自动质控 · 等待编辑报告";
 }
 void EnableScan(){
  if(!automatic.Checked)StopObserve();
  tracking.Reset();ShowTracking();
  try{
   if(automatic.Checked){if(File.Exists(offFile))File.Delete(offFile);}
   else{Directory.CreateDirectory(Path.GetDirectoryName(offFile));File.WriteAllText(offFile,"paused");}
  }catch{MessageBox.Show("本次选择仅在当前运行期间生效。");}
  epoch++;previous=new IntPtr(-1);Clear();ResetScan();
 }
 void OnIdle(IntPtr w,uint pid){
  if(!automatic.Checked||busy||checking||probing||!inReport)return;
  if(clock.ElapsedMilliseconds<nextRead)return;
  int ticket=BeginScan(12000);if(ticket==0)return;
  nextRead=clock.ElapsedMilliseconds+(gate.LastHandled()==null?400:650);
  int stamp=epoch;
  string[] ready=gate.Ready(clock.ElapsedMilliseconds);
  bool retrying=gate.Retrying&&ready!=null;
  CoreFailure fault=null;
  int key=bound==w&&first!=null&&second!=null?8:18;
  checking=true;
  ThreadPool.QueueUserWorkItem(delegate{
   string result;bool warn=true;string[] data=null;
   string editor=null;
   string archive="读取环境已变，未留稿";
   try{result=Check(w,key,pid,out warn,out data,out fault,ready,true,pair=>{
    // Only the active UI epoch may commit a stable pair. Never save a deferred
    // last snapshot when the user leaves an editor or changes patient.
    Invoke(new Action(()=>{
     if(stamp!=epoch||!checking||!automatic.Checked||!inReport||w!=GetForegroundWindow()||!gate.Same(pair))throw new InvalidOperationException();
     archive=retrying?"重试核对 · 沿用上次留稿状态":RecordDraft(pair);
     health.Text="最近读取 "+DateTime.Now.ToString("HH:mm:ss")+" · 所见 "+pair[0].Length+" 字 · 诊断 "+pair[1].Length+" 字 · "+archive;
     state.Text="两栏已读取 · 正在核对";
    }));
   },editor:id=>editor=id);}
   catch(FormatException){result="个人词库格式异常";}
   catch(NotSupportedException){result="输入框不支持文本读取";}
   catch{result="读取不稳定或无权限，正在重试";}
   try{BeginInvoke(new Action(()=>{
    if(!guard.Finish(ticket))return;
    checking=false;
    if(queuedKey!=0){
     int next=queuedKey;queuedKey=0;
     if(queuedEpoch==epoch&&w==GetForegroundWindow())Manual(next);
     return;
    }
    if(epoch!=stamp||!automatic.Checked||GetForegroundWindow()!=w){if(ready!=null)changed471++;return;}
    if(data==null){
     if(pending!=null||checkedPair!=null)Drop482();
     if(result.Contains("改变"))changed471++;
     else if(!result.Contains("等待两栏"))readErrors471++;
     if(tracking.Active&&tracking.History.Last!=null){tracking.Reset();ShowTracking();}
     gate.Reset();if(autoNotice||snapshot!=null)Clear();
     readFailures++;
     health.Text="最近读取 "+DateTime.Now.ToString("HH:mm:ss")+" · "+result;
     state.Text="自动质控 · "+result;
     if(readFailures>=3){inReport=false;readFailures=0;nextProbe=clock.ElapsedMilliseconds+450;}
     else nextRead=clock.ElapsedMilliseconds+350;
     return;
    }
    readFailures=0;
    if(!gate.Same(data)){
     if(autoNotice||snapshot!=null)Clear();
     state.Text="自动质控 · 已读两栏，等待文字稳定";
    }
    if(result==""&&gate.Same(data))return;
    if(!gate.Accept(data,clock.ElapsedMilliseconds))return;
    if(Observing())observer.StableFocused=true;
    SetCoreState(fault);
    if(fault==null)completed471++;else failed471++;
    if(fault!=null&&fault.Retry&&gate.RetryOnce(clock.ElapsedMilliseconds))result+="\n文字和焦点不变时自动重试一次";
    Result482(w,data,editor,result);
    bool conflict=warn;
    string count="所见 "+data[0].Length+" 字 · 诊断 "+data[1].Length+" 字";
    string saved=archive+(retrying?"":OnTracked(w,data));
    health.Text="最近读取 "+DateTime.Now.ToString("HH:mm:ss")+" · "+count+" · "+saved;
    count+=" · "+saved;
    string detail=result;
    state.Text="自动质控 · "+count+" · "+(conflict?"请复核提示":detail);
    snapshot=data;autoNotice=true;Notice(w,detail,conflict,saved);
   }));}catch(InvalidOperationException){}
  });
 }
 void Watch(){
  Tick482();
  if(observeUntil!=0&&!Observing())StopObserve();
  if(tracking.Expire(clock.ElapsedMilliseconds))ShowTracking();
  if(manualGuard.Expire(clock.ElapsedMilliseconds)){
   timeouts++;busy=false;epoch++;ResetScan();Clear();
   health.Text="手动读取超时，已恢复自动识别";
   if(clientActive&&previous==GetForegroundWindow())Notice(previous,"手动读取超时，未完成检查。请回到报告框。",true);
  }
  if(guard.Expire(clock.ElapsedMilliseconds)){
   epoch++;checking=probing=false;queuedKey=0;ResetScan();Clear();
   health.Text="读取超时 "+(++timeouts)+" 次 · 忽略旧结果，重新识别";
   nextProbe=clock.ElapsedMilliseconds+400;
  }
  var w=GetForegroundWindow();uint pid;uint tid=GetWindowThreadProcessId(w,out pid);
  var gi=new GuiInfo();gi.size=Marshal.SizeOf(gi);
  IntPtr focus=tid!=0&&GetGUIThreadInfo(tid,ref gi)?gi.focus:IntPtr.Zero;
  if(w==previous&&focus==previousFocus&&!clientActive&&clock.ElapsedMilliseconds>=retryClient){
   retryClient=clock.ElapsedMilliseconds+2000;
   if(w!=IntPtr.Zero&&IsClient(pid))previous=new IntPtr(-1);
  }
  if(w==previous&&focus==previousFocus){
   if(!clientActive)return;
   if(inReport){OnIdle(w,pid);return;}
   if(probing||busy||checking||clock.ElapsedMilliseconds<nextProbe)return;
  }else{
   Drop482();ResetScan();epoch++;previous=w;previousFocus=focus;Clear();Arm(false);
   retryClient=clock.ElapsedMilliseconds+2000;
   clientActive=w!=IntPtr.Zero&&IsClient(pid);
   for(int k=6;k<=9;k++){
    if(!clientActive&&registered[k]){UnregisterHotKey(Handle,k);registered[k]=false;}
    if(clientActive&&!registered[k]){
     registered[k]=Bind(k,shortcuts[k]);
     if(k==9&&!registered[k])Hint(w,KeyName(9)+" 已被占用 · 请到快捷键设置更换标记键",true);
    }
   }
   Arm(false);
   if(!clientActive||probing||busy||checking)return;
   if(automatic.Checked)state.Text="自动质控 · 正在识别当前输入框";
  }
  int ticket=BeginScan(4500);if(ticket==0)return;
  nextProbe=clock.ElapsedMilliseconds+550;
  probing=true;int stamp=epoch;
  var observation=Observing()?observer:null;
  ThreadPool.QueueUserWorkItem(delegate{
   bool ok=false,canBind=false;
   Frame43 frame=null;
   try{
    var e=ReportField(AutomationElement.FocusedElement,pid);
    if(Editable(e,pid)){
     var id=e.Current.AutomationId;
     ok=id=="_rich2"||id=="_rich3";
     canBind=!ok&&bound==w&&first!=null&&second!=null&&(Automation.Compare(first,e)||Automation.Compare(second,e));
    }
    if(!ok&&!canBind&&observation!=null&&w==GetForegroundWindow())frame=Frame43.Probe(w,pid);
   }catch{}
   try{BeginInvoke(new Action(()=>{
    if(!guard.Finish(ticket))return;
    probing=false;if(stamp!=epoch||w!=GetForegroundWindow())return;
    Arm(ok);inReport=ok||canBind;
    if(observation==observer&&Observing()){
     if(inReport){observer.ResetCandidate();observer.Focused++;}
     else observer.Add(frame,clock.ElapsedMilliseconds);
    }
    if(inReport&&automatic.Checked){state.Text="自动质控 · 已识别报告框";OnIdle(w,pid);}
    if(automatic.Checked&&!inReport){
     state.Text="自动质控 · 未识别报告框，可用快捷键绑定两栏";
     health.Text=DateTime.Now.ToString("HH:mm:ss")+" · 未识别焦点，继续重试";
    }
   }));}catch(InvalidOperationException){}
  });
 }
 static AutomationElement ReportField(AutomationElement original,uint pid){
  var e=original;
  for(int i=0;e!=null&&i<16;i++){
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
  AutoScaleMode=AutoScaleMode.None;
  Controls.Add(card);card.Dismiss+=Clear;
  card.Open+=delegate{if(snapshot!=null)OpenDesk(snapshot);else Clear();};
  timer.Tick+=delegate{if(owner!=GetForegroundWindow()||DateTime.UtcNow>=until)Clear();};
  tray.Icon=SystemIcons.Information;tray.Text="GCRIS 4.8.2 | "+KeyName(8)+" 检查当前报告";
  tray.ContextMenuStrip=new ContextMenuStrip();
  Setup482();tray.ContextMenuStrip.Items.Add(Personal46.Menu());
  tray.ContextMenuStrip.Items.Add("误报反馈 4.7",null,delegate{Feedback47.Show();});
  automatic.Checked=!File.Exists(offFile);automatic.Click+=delegate{EnableScan();};
  ResetScan();tray.ContextMenuStrip.Items.Add(automatic);tray.ContextMenuStrip.Items.Add(state);
  tray.ContextMenuStrip.Items.Add(health);ConfigureCore();
  archiveCount.Click+=delegate{ShowArchiveCount();};
  tray.ContextMenuStrip.Items.Add(archiveCount);Configure43();ConfigureTracking();
  tray.ContextMenuStrip.Items.Add("重新识别报告框",null,delegate{
   if(busy)return;
   Forget();ResetScan();epoch++;previous=new IntPtr(-1);Clear();
   health.Text="已清除旧绑定 · 请点击报告输入框";
  });
  tray.ContextMenuStrip.Items.Add(new ToolStripSeparator());
  tray.ContextMenuStrip.Items.Add("打开空白助手（报告请点击读取提示）",null,delegate{OpenDesk(null);});
  tray.ContextMenuStrip.Items.Add("快捷键设置",null,delegate{Configure();});
  tray.DoubleClick+=delegate{Configure();};
  tray.ContextMenuStrip.Items.Add("编辑个人词库",null,delegate{Clear();try{rules.Edit(null);}catch{MessageBox.Show("无法读取个人词库。");}});
  tray.ContextMenuStrip.Items.Add("清除本次字段绑定",null,delegate{epoch++;Forget();Clear();previous=new IntPtr(-1);});
  tray.ContextMenuStrip.Items.Add("使用说明",null,delegate{MessageBox.Show("选中错误文字按 "+KeyName(9)+"，看到已标记后在原栏修改。托盘打开纠错标记中心。\n两栏稳定后显示字数、文本保存状态和核对结果。可在本地报告库关闭文本保存。不会阻止审核。\n在所见或诊断框按 "+KeyName(18)+" 同时检查两栏。若无反应，按 "+KeyName(8)+"。\n若识别失败，依次在所见框按 "+KeyName(6)+"、诊断框按 "+KeyName(7)+"，再按 "+KeyName(8)+"。\n仅对文字作规则核对，不代表完整质控。");});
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
 string Check(IntPtr w,int key,uint pid,out bool warn,out string[] captured,out CoreFailure fault,string[] ready=null,bool probe=false,Action<string[]> stable=null,Action<Selection482> mark=null,Action<string> editor=null){
  captured=null;fault=null;
  warn=true;
  var f=ReportField(AutomationElement.FocusedElement,pid);
  if(!Editable(f,pid))return "请先点击 GCRIS 报告的所见或诊断输入框。";
  var root=AutomationElement.FromHandle(w);
  if(key==18&&(f.Current.AutomationId!="_rich2"&&f.Current.AutomationId!="_rich3"))return "当前焦点不是已识别的报告框。";
  bool standard=f.Current.AutomationId=="_rich2"||f.Current.AutomationId=="_rich3";
  if(key==18||(key==8&&(bound!=w||standard)))root=Scope(f,root,pid);
  System.Windows.Automation.Condition match=new OrCondition(new PropertyCondition(AutomationElement.ControlTypeProperty,ControlType.Document),new PropertyCondition(AutomationElement.ControlTypeProperty,ControlType.Edit));
  if(standard&&key!=6&&key!=7&&!(key==8&&bound==w))
   match=new AndCondition(match,new OrCondition(new PropertyCondition(AutomationElement.AutomationIdProperty,"_rich2"),new PropertyCondition(AutomationElement.AutomationIdProperty,"_rich3")));
  var list=root.FindAll(TreeScope.Descendants,match);
  bool hasFocus=false;foreach(AutomationElement e in list)if(Automation.Compare(e,f)){hasFocus=true;break;}
  if(!hasFocus)return "焦点不在当前窗口，未检查。";
  if(key==6){Forget();first=f;bound=w;warn=false;return "所见已选定。请在诊断框按 "+KeyName(7)+"。";}
  if(key==7){
   if(bound!=w||first==null||Automation.Compare(first,f))return "请先在另一所见框按 "+KeyName(6)+"。";
   second=f;warn=false;return "两栏已绑定。按 "+KeyName(8)+" 检查。";
  }
  var x=Unique(list,"_rich2",pid);var y=Unique(list,"_rich3",pid);
  if(key!=18&&w==bound&&(!standard||x==null||y==null)){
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
  if(mark!=null){
   int column=Automation.Compare(f,x)?0:1;
   var a=Selection482.Read(f,pair,column);
   var b=Selection482.Read(f,reader.Snapshot(),column);
   if(!a.Matches(b)||w!=GetForegroundWindow()||!Automation.Compare(f,ReportField(AutomationElement.FocusedElement,pid)))
    return "文字或焦点已变化 · 未标记";
   mark(a);return "";
  }
  if(probe&&(ready==null||ready[0]!=pair[0]||ready[1]!=pair[1])){
   captured=pair;warn=false;return "";
  }
  if(probe&&stable!=null){
   if(w!=GetForegroundWindow()||!Automation.Compare(f,ReportField(AutomationElement.FocusedElement,pid)))return "焦点已改变，未留稿。";
   stable(pair);
  }
  string status,personal;var issues=ReviewCore.Check(rules,pair[0],pair[1],out status,out personal,out fault);
  var again=reader.Snapshot();
  if(again[0]!=pair[0]||again[1]!=pair[1]||!Automation.Compare(f,ReportField(AutomationElement.FocusedElement,pid)))return "内容或焦点已改变，请重新检查。";
  captured=pair;
  if(editor!=null){try{editor(Selection482.Identity(f));}catch{editor(null);}}
  return ReviewCore.FormatNotice(issues,status,personal,fault,out warn);
 }
 protected override void WndProc(ref Message m){
  if(m.Msg==0x312&&m.WParam.ToInt32()==50)return;if(m.Msg!=0x312){base.WndProc(ref m);return;}
  if(m.WParam.ToInt32()==9){Mark482();return;}
  Manual(m.WParam.ToInt32());
 }
 void Manual(int key){
  if(checking){queuedKey=key;queuedEpoch=epoch;return;}
  if(busy)return;autoNotice=false;Clear();var w=GetForegroundWindow();uint pid;GetWindowThreadProcessId(w,out pid);
  try{using(var proc=Process.GetProcessById((int)pid))if(!String.Equals(proc.ProcessName,"Kodak.GCRIS",StringComparison.OrdinalIgnoreCase)){Notice(w,"请在 GCRIS 报告窗口中使用。",true);return;}}catch{return;}
  bool manualRead=key==8||key==18;
  int manualTicket=manualRead?manualGuard.Start(clock.ElapsedMilliseconds,12000):0;
  if(manualRead&&manualTicket==0){Notice(w,"读取仍未返回，请重启助手。",true);return;}
  int stamp=epoch;busy=true;
  ThreadPool.QueueUserWorkItem(delegate{
   bool warn=true;string result;string[] data=null;
   CoreFailure fault=null;string manualSaved=null;
   string editor=null;
   try{result=Check(w,key,pid,out warn,out data,out fault,editor:id=>editor=id);
   if(data!=null&&Tools.Lung(data[0]+data[1]))result+="\n可核对肺癌分期线索";}
   catch(FormatException e){result=e.Message;}
   catch{result="读取失败，请重新绑定输入框或检查 GCRIS 权限。";}
   try{BeginInvoke(new Action(()=>{if(manualRead&&!manualGuard.Finish(manualTicket))return;busy=false;if(stamp==epoch&&w==GetForegroundWindow()){if(key==7&&second!=null){gate.Reset();inReport=true;}
    if(data==null)Drop482();
    if(data==null&&tracking.Active&&tracking.History.Last!=null){tracking.Reset();ShowTracking();}
    if(data!=null&&(key==8||key==18)){
     SetCoreState(fault);
     Result482(w,data,editor,result);
     string saved=RecordDraft(data)+OnTracked(w,data);
     health.Text="最近手动读取 "+DateTime.Now.ToString("HH:mm:ss")+" · 所见 "+data[0].Length+" 字 · 诊断 "+data[1].Length+" 字 · "+saved;
     manualSaved=saved;
    }
    if(data!=null)gate.Handled(data);snapshot=data;Notice(w,result,warn,manualSaved);}}));}catch(InvalidOperationException){}
  });
 }
 [STAThread]static int Main(string[] args){
  if(args.Length==1&&args[0]=="--self-test"){
   var text=ReviewCore.Diagnostic();
   MessageBox.Show(text+"\n仅测试合成样例，未读取报告。","RadCheck 4.8.2");
   return text.StartsWith("通过")?0:1;
  }
  if(args.Length==1&&args[0]=="--review"){Application.EnableVisualStyles();Application.Run(new ReviewWindow());return 0;}
  if(args.Length==1&&args[0]=="--desk"){Application.EnableVisualStyles();Application.Run(new Desk(null));return 0;}
  Application.EnableVisualStyles();bool unique;
  using(var mutex=new Mutex(true,@"Local\RadCheckPersonal1658",out unique)){
   if(!unique){MessageBox.Show("RadCheck 已在系统托盘运行。");return 0;}
   using(var app=new RadCheck()){
    try{
     app.tray.Visible=true;app.tray.ShowBalloonTip(3000,"RadCheck GCRIS 4.8.2 已启动",(app.automatic.Checked?"文字稳定后显示两栏字数。":"自动质控已暂停。")+(ReportVault.Current.Capture?"两栏文本保存已开启。":"两栏文本保存已关闭。")+"手动检查按 "+app.KeyName(18)+"，选中文字标记按 "+app.KeyName(9)+"。",ToolTipIcon.Info);
     app.Watch();app.watch.Start();Application.Run();
    }finally{
     app.watch.Stop();app.Arm(false);
     for(int k=6;k<=9;k++)if(app.registered[k])UnregisterHotKey(app.Handle,k);
     app.tray.Dispose();
    }
   }
  }return 0;
 }
}
