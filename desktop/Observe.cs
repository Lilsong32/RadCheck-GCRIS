using System;
using System.Linq;
using System.Windows.Forms;
using System.Windows.Automation;
using UCondition=System.Windows.Automation.Condition;

// The readiness probe is independent of the draft vault and of the memory store.
// No marker value, patient ID, or plaintext leaves the worker.
sealed class Frame43 {
 public bool Editor,Fields,KeyHint,StatusHint,ApproveButton;
 public string Digest;
 public static Frame43 Probe(IntPtr w,uint pid){
  var r=new Frame43();
  var root=AutomationElement.FromHandle(w);
  if(root==null||root.Current.ProcessId!=pid)return r;
  var candidates=root.FindAll(TreeScope.Descendants,new PropertyCondition(AutomationElement.AutomationIdProperty,"RptEditorCtrl"));
  var visible=candidates.Cast<AutomationElement>().Where(e=>e.Current.ProcessId==pid&&!e.Current.IsOffscreen).ToArray();
  r.Editor=visible.Length==1;
  var ids=new[]{"_rich2","_rich3","ReportGuid","reportGuid","_reportGuid","txtReportGuid","_txtReportGuid","ReportID","_lblReportStatus","ReportStatus","lblReportStatus","_btnApprove"};
  var filters=ids.Select(s=>(UCondition)new PropertyCondition(AutomationElement.AutomationIdProperty,s)).ToArray();
  var matches=root.FindAll(TreeScope.Descendants,new OrCondition(filters)).Cast<AutomationElement>()
   .Where(e=>e.Current.ProcessId==pid&&!e.Current.IsOffscreen).Select(e=>e.Current.AutomationId).ToArray();
  // A control name is a hint, never a trusted version key or an approval result.
  r.KeyHint=matches.Any(x=>ids.Skip(2).Take(6).Contains(x));
  r.StatusHint=matches.Any(x=>ids.Skip(8).Take(3).Contains(x));
  r.ApproveButton=matches.Contains("_btnApprove");
  if(matches.Count(x=>x=="_rich2")!=1||matches.Count(x=>x=="_rich3")!=1)return r;
  r.Fields=true;
  if(!r.Editor)return r;
  var editor=visible[0];
  var a=editor.FindFirst(TreeScope.Descendants,filters[0]);
  var b=editor.FindFirst(TreeScope.Descendants,filters[1]);
  if(a==null||b==null)return r;
  var pair=new Reader(a,b,(int)pid).Snapshot();
  if(pair.Any(String.IsNullOrWhiteSpace)||pair[0].Length+pair[1].Length>24000)return r;
  r.Digest=Patterns.Fingerprint(pair[0],pair[1]);
  return r;
 }
}
sealed class Readiness43 {
 public int Checks,Stable,Errors,Focused;
 public bool FoundEditor,FoundFields,KeyHint,StatusHint,ApproveButton,BeforeFirstFocus,StableFocused;
 string digest;long since;
 bool counted;
 public void ResetCandidate(){digest=null;counted=false;}
 public void Add(Frame43 f,long now){
  Checks++;
  if(f==null){Errors++;ResetCandidate();return;}
  FoundEditor|=f.Editor;FoundFields|=f.Fields;KeyHint|=f.KeyHint;StatusHint|=f.StatusHint;ApproveButton|=f.ApproveButton;
  if(f.Digest==null){ResetCandidate();return;}
  if(f.Digest!=digest||now-since>5000){digest=f.Digest;since=now;counted=false;return;}
  if(!counted&&now-since>=750){counted=true;Stable++;if(Focused==0)BeforeFirstFocus=true;}
 }
 static string Seen(bool f){return f?"检测到":"未检测到";}
 public string Summary(){
  return "光标在报告框外时探测 "+Checks+" 次，读取异常 "+Errors+" 次。\n编辑器 "+Seen(FoundEditor)+"　·　两栏 "+Seen(FoundFields)+
   "\n框外两次读到一致的非空内容　"+(Stable>0?"是":"尚未观察到")+
   "\n本轮首次观察到编辑焦点前，框外已读到一致内容　"+(BeforeFirstFocus?"是":"尚未观察到")+
   "\n编辑焦点　"+Seen(Focused>0)+"　·　框内稳定读取　"+Seen(StableFocused)+
   "\n\n候选控件（仅按可见控件名称检查）\n报告标识 "+Seen(KeyHint)+"　·　状态 "+Seen(StatusHint)+"　·　审核按钮 "+Seen(ApproveButton)+
   "\n\n检测结果不证明已取得提交稿、版本号或审核结果。未检测到也可能是控件名称不同。";
 }
}
partial class RadCheck {
 Readiness43 observer=new Readiness43();
 long observeUntil;
 readonly ToolStripMenuItem observeButton=new ToolStripMenuItem("检测框外读取能力（20 分钟）");
 bool Observing(){return observeUntil>clock.ElapsedMilliseconds&&automatic.Checked;}
 void StopObserve(){
  observeUntil=0;observer.ResetCandidate();observeButton.Checked=false;
  observeButton.Text="检测框外读取能力（20 分钟）";
 }
 void Configure43(){
  var menu=tray.ContextMenuStrip.Items;
  menu.Add(new ToolStripSeparator());
  menu.Add("审核学习 4.8.2 · 对比原稿、终稿与模板",null,delegate{
   using(var f=new ReviewWindow())f.ShowDialog();
  });
  menu.Add(observeButton);
  observeButton.Click+=delegate{
   if(Observing()){StopObserve();return;}
   if(!automatic.Checked){MessageBox.Show("自动读取已暂停。请先恢复自动读取。");return;}
   if(MessageBox.Show("仅限获准测试环境与虚构报告。检测期间会尝试只读当前前台 GCRIS 的两栏，即使没有点击输入框。检测仅保留统计，20 分钟后自动停止。原有停笔留稿开关独立，测试前可在本地报告库关闭。\n\n现在开始检测？","RadCheck 4.8.2",MessageBoxButtons.YesNo,MessageBoxIcon.Information,MessageBoxDefaultButton.Button2)!=DialogResult.Yes)return;
   observer=new Readiness43();observeUntil=clock.ElapsedMilliseconds+1200000;
   observeButton.Checked=true;observeButton.Text="停止框外读取检测";
  };
  menu.Add("查看读取检测结果",null,delegate{MessageBox.Show((Observing()?"检测进行中":"当前未检测")+"\n\n"+observer.Summary(),"RadCheck · 读取能力");});
 }
}
