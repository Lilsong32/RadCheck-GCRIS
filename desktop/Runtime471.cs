using System;
using System.IO;
using System.Threading;
using System.Security.Cryptography;
using System.ComponentModel;
using System.Diagnostics;
using System.Linq;
using System.Windows.Forms;

sealed class CoreFailure:Exception {
 internal readonly bool Retry;
 internal CoreFailure(string text,bool retry=false):base(text){Retry=retry;}
 internal static CoreFailure Describe(Exception e){
  if(e is CoreFailure)return (CoreFailure)e;
  if(e is TimeoutException)return new CoreFailure("E05 规则运行超时",true);
  var win=e as Win32Exception;
  if(e is FileNotFoundException||e is DirectoryNotFoundException||win!=null&&win.NativeErrorCode==2)
   return new CoreFailure("E01 缺少同目录 node.exe，请完整解压院内包");
  if(e is UnauthorizedAccessException||win!=null&&(win.NativeErrorCode==5||win.NativeErrorCode==1260||win.NativeErrorCode==577))
   return new CoreFailure("E03 读取或启动被拒绝，请联系信息科");
  if(win!=null)return new CoreFailure("E04 无法启动 node.exe，系统码 "+win.NativeErrorCode);
  if(e is IOException)return new CoreFailure("E06 读取或通信中断",true);
  return new CoreFailure("E09 运行异常，请执行托盘核心自检");
 }
}
static partial class ReviewCore {
 static readonly object fileLock=new object();
 // Only cache a successful check. Keep that exact file read-locked until exit.
 static FileStream verified;
 static void VerifyRuntime(){
  lock(fileLock){
   if(verified!=null)return;
   var f=File.Open(runtime,FileMode.Open,FileAccess.Read,FileShare.Read);
   try{
    using(var h=SHA256.Create())
     if(BitConverter.ToString(h.ComputeHash(f)).Replace("-","")!="B3094D0B49F9AD602262A9921551737BB97637C05DD357A06AE98188D7290AA3")
      throw new CoreFailure("E02 node.exe 与配套版本不符，请完整解压院内包");
    verified=f;
   }finally{if(verified==null)f.Dispose();}
  }
 }
 static void Validate(Result r){
  if(r==null||r.messages==null||r.skip==null||r.messages.Any(String.IsNullOrWhiteSpace))
   throw new CoreFailure("E08 核心返回不完整");
 }
 internal static string Diagnostic(){
  var t=Stopwatch.StartNew();
  try{
   var r=Execute<Result>(new object[]{"左距骨内侧穹隆下T2WI高信号。","左距骨外侧穹隆水肿。",null,true},false);
   Validate(r);
   if(r.topics==null||!r.topics.Contains("距骨方位")||r.messages.Length==0)return "E11 合成样例未通过";
   return "通过 · 合成样例 "+t.ElapsedMilliseconds+" 毫秒";
  }catch(Exception e){return CoreFailure.Describe(e).Message;}
 }
 internal static string FormatNotice(System.Collections.Generic.List<string> issues,string status,string personal,CoreFailure fault,out bool warn){
  warn=fault!=null||issues.Count!=0;
  var head=fault==null?"":"质控未完成 · "+fault.Message;
  if(issues.Count==0)return (fault==null?status+"，未触发质控项，仍需人工复核。":head+"。请人工核对。")+personal;
  var msg=(fault==null?"":head+"\n")+"请核对 "+issues.Count+" 项";
  foreach(var issue in issues.Take(fault==null?5:3))msg+="\n"+issue;
  if(issues.Count>(fault==null?5:3))msg+="\n点击助手查看其余提示";
  return msg+personal;
 }
}
partial class RadCheck {
 readonly ToolStripMenuItem coreState=new ToolStripMenuItem("规则核心 · 尚未运行"){Enabled=false};
 readonly ToolStripMenuItem testCore=new ToolStripMenuItem("核心自检（仅虚构样例）");
 int completed471,failed471,readErrors471,changed471;
 string StateSummary471(){
  return "\n本次启动 · 自动核对完成 "+completed471+" 次，未完成 "+failed471+" 次"+
   "\n自动读取未取得两栏 "+readErrors471+" 次，文字或焦点改变后放弃 "+changed471+" 次"+
   "\n读取超时 "+timeouts+" 次。计数包含重试，不代表报告数。";
 }
 void ConfigureCore(){
  tray.ContextMenuStrip.Items.Add(coreState);
  tray.ContextMenuStrip.Items.Add(testCore);
  testCore.Click+=delegate{
   testCore.Enabled=false;
   ThreadPool.QueueUserWorkItem(delegate{
    var summary=ReviewCore.Diagnostic();
    try{BeginInvoke(new Action(()=>{
     testCore.Enabled=true;
     MessageBox.Show("核心自检 · "+summary+StateSummary471()+"\n仅检查配套程序及内置规则，不读取报告，也不验证 GCRIS 抓取。\n最近读取与规则状态请见托盘菜单。","RadCheck 4.8.2");
    }));}catch(InvalidOperationException){}
   });
  };
 }
 void SetCoreState(CoreFailure fault){
  coreState.Text="最近质控 "+DateTime.Now.ToString("HH:mm:ss")+" · "+(fault==null?"已完成":fault.Message);
 }
}