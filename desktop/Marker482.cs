using System;
using System.Drawing;
using System.Windows.Forms;
using System.Threading;
using System.Runtime.InteropServices;

// Separate non-activating hint so feedback never replaces a QC notice or takes focus.
sealed class Hint482:Form {
 readonly Label text=new Label{Dock=DockStyle.Fill,TextAlign=ContentAlignment.MiddleCenter,ForeColor=Color.White};
 readonly System.Windows.Forms.Timer timer=new System.Windows.Forms.Timer{Interval=3200};
 protected override bool ShowWithoutActivation{get{return true;}}
 protected override CreateParams CreateParams{get{var p=base.CreateParams;p.ExStyle|=0x08000000|0x80|0x20;return p;}}
 internal Hint482(){
  FormBorderStyle=FormBorderStyle.None;ShowInTaskbar=false;TopMost=true;StartPosition=FormStartPosition.Manual;
  Font=new Font("Microsoft YaHei UI",10);Controls.Add(text);timer.Tick+=delegate{timer.Stop();Hide();};
 }
 internal void Flash(IntPtr hwnd,string message,bool error){
  timer.Stop();var r=Screen.FromHandle(hwnd).WorkingArea;
  Bounds=new Rectangle(r.Right-416,r.Bottom-82,400,64);
  text.Text=message;BackColor=error?Color.FromArgb(146,70,13):Ink472.Teal;
  Show();timer.Start();
 }
 protected override void Dispose(bool disposing){if(disposing)timer.Dispose();base.Dispose(disposing);}
}
partial class RadCheck {
 readonly ToolStripMenuItem markMenu=new ToolStripMenuItem("纠错标记中心");
 readonly ToolStripMenuItem markState=new ToolStripMenuItem("选中文字后按快捷键标记"){Enabled=false};
 readonly Hint482 hint482=new Hint482();
 readonly ScanGuard marking=new ScanGuard();
 Pending482 pending;
 string[] checkedPair;
 string check482;
 int checkEpoch;
 bool markingNow;
 void Setup482(){
  markMenu.Click+=delegate{
   Drop482();epoch++;Clear();
   try{using(var center=new Center482(CorrectionStore482.Current))center.ShowDialog();}
   catch{MessageBox.Show("无法打开本机标记，请检查目录权限。");}
  };
  tray.ContextMenuStrip.Items.Add(markMenu);tray.ContextMenuStrip.Items.Add(markState);
  tray.ContextMenuStrip.Opening+=delegate{
   markMenu.Text="纠错标记中心  ·  "+KeyName(9);
  };
  Application.ApplicationExit+=delegate{hint482.Dispose();};
 }
 void Hint(IntPtr w,string msg,bool error){
  markState.Text=msg;
  if(w!=IntPtr.Zero&&w==GetForegroundWindow())hint482.Flash(w,msg,error);
 }
 void Drop482(){
  pending=null;checkedPair=null;check482=null;hint482.Hide();
 }
 void Tick482(){
  if(marking.Expire(clock.ElapsedMilliseconds)){
   markingNow=false;
   if(clientActive)Hint(previous,"选区读取超时 · 未标记，请重试",true);
  }
  if(pending!=null&&(!pending.Valid(epoch,clock.ElapsedMilliseconds)||!ReportVault.Current.Capture)){
   pending=null;markState.Text="已保留原标记 · 未配对";
  }
 }
 bool Focus482(IntPtr w,uint pid,IntPtr expected){
  uint p;uint tid=GetWindowThreadProcessId(w,out p);
  var info=new GuiInfo();info.size=Marshal.SizeOf(info);
  return tid!=0&&pid==p&&w==GetForegroundWindow()&&GetGUIThreadInfo(tid,ref info)&&info.focus==expected;
 }
 void Mark482(){
  IntPtr w=GetForegroundWindow();uint pid;GetWindowThreadProcessId(w,out pid);
  if(!clientActive||!IsClient(pid)||w!=previous)return;
  if(!Focus482(w,pid,previousFocus)){Hint(w,"焦点尚未稳定 · 请保持选区并重试",true);return;}
  if(!ReportVault.Current.Capture){Hint(w,"本地文本保存已关闭 · 未标记",true);return;}
  if(markingNow||busy){Hint(w,"正在读取 · 请稍后重新标记",true);return;}
  int ticket=marking.Start(clock.ElapsedMilliseconds,3500);
  if(ticket==0){Hint(w,"选区读取未返回 · 请重启助手",true);return;}
  int stamp=epoch;var focus=previousFocus;long start482=clock.ElapsedMilliseconds;
  markingNow=true;
  // No queue behind a running core. A queued hotkey could read a different selection.
  ThreadPool.QueueUserWorkItem(delegate{
   Selection482 item=null;string error="选区或焦点已变化 · 未标记，请重新选择";
   try{
    bool warn;string[] data;CoreFailure fault;
    string info=Check(w,8,pid,out warn,out data,out fault,mark:s=>item=s);
    if(item==null&&info!="")error=info;
   }catch(FormatException){error="请在报告中选中 1 至 200 字，再按标记键";}
    catch(NotSupportedException){error="此输入框无法可靠读取选区 · 未标记";}
    catch{}
   try{BeginInvoke(new Action(()=>{
    if(!marking.Finish(ticket))return;
    markingNow=false;
    if(epoch!=stamp||!Focus482(w,pid,focus))return;
    if(clock.ElapsedMilliseconds-start482>=3500){Hint(w,"读取超时 · 未标记，请重试",true);return;}
    if(item==null){Hint(w,error,true);return;}
    if(!ReportVault.Current.Capture){Hint(w,"文本保存已关闭 · 未标记",true);return;}
    if(pending!=null&&pending.Valid(stamp,clock.ElapsedMilliseconds)&&pending.Same(item.Pair)&&
       pending.Row.Field==item.Field&&pending.Row.Offset==item.Start&&pending.Row.Before==item.Text){
     Hint(w,"此处已经标记 · 未重复记录",false);return;
    }
    try{
     string status=checkedPair!=null&&checkEpoch==stamp&&checkedPair[0]==item.Pair[0]&&checkedPair[1]==item.Pair[1]?
      check482:"标记时暂无匹配的核对结果";
     var row=Correction482.Create(item.Pair[item.Field],item.Field,item.Start,item.Text,status);
     string path=CorrectionStore482.Current.Add(row);
     pending=new Pending482(row,item.Pair,item.Editor,stamp,clock.ElapsedMilliseconds,path);
     Hint(w,"已标记"+(item.Field==0?"所见":"诊断")+" "+item.Text.Length+" 字 · "+
      (automatic.Checked?"可继续修改":"修改后请在原栏手动核对"),false);
    }catch{Hint(w,"标记未保存 · 请检查本机目录和账号权限",true);}
   }));}catch(InvalidOperationException){}
  });
 }
 void Result482(IntPtr w,string[] data,string editor,string result){
  checkedPair=data;checkEpoch=epoch;
  check482=result.Length>320?result.Substring(0,320)+"…":result;
  var p=pending;
  if(p==null||p.Same(data))return;
  pending=null;
  if(!ReportVault.Current.Capture)return;
  string updated=p.Candidate(data,editor,epoch,clock.ElapsedMilliseconds);
  if(updated==null){Hint(w,"多处变化或上下文不足 · 仅保留原标记",true);return;}
  try{
   p.Row.After=updated;
   CorrectionStore482.Current.Save(p.Path,p.Row);
   Hint(w,"已记录修改候选 · 可在纠错标记中心确认",false);
  }catch{Hint(w,"修改候选保存失败 · 请查看原标记",true);}
 }
}
