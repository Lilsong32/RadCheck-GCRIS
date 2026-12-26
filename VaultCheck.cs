using System;
using System.IO;
class VaultCheck{
 static void Main(){try{Test();}catch(Exception e){Console.WriteLine(e.GetType().FullName);Console.WriteLine(e.Message);Console.WriteLine(e.StackTrace);Environment.ExitCode=1;}} static void Test(){
  var path=Path.Combine(Path.GetTempPath(),"RC-test-"+Guid.NewGuid().ToString("N"));var v=new ReportVault(path);
  if(!v.Capture)throw new Exception("default");
  v.Capture=false;
  if(new ReportVault(path).Capture)throw new Exception("off");
  v.Capture=true;
  if(!new ReportVault(path).Capture)throw new Exception("on");
  File.Delete(Path.Combine(path,"capture.setting"));
  string a="姓名：虚构示例，L2/3椎间盘突出。",b="L2/3椎间盘突出";
  var gate=new IdleGate();var pair=new[]{a,b};
  if(gate.Accept(pair,0)||gate.Accept(pair,1200)||!gate.Accept(pair,1600))throw new Exception("idle");
  v.Capture=false;v.CaptureText(pair);
  if(v.Files().Length!=0)throw new Exception("disabled");
  v.Capture=true;v.CaptureText(new[]{a,""});
  if(v.Files().Length!=0)throw new Exception("empty");
  v.CaptureText(pair);v.CaptureText(pair);
  var draft=v.Read(v.Files()[0]);
  if(draft[0]!=ReportVault.Filter(a)||draft[1]!=b||draft[2]!="0")throw new Exception("text");
  File.Delete(Path.Combine(path,"capture.setting"));
  if(v.Files().Length!=1||v.Export()!=null)throw new Exception("draft");
  v.Save(a,b,true);v.Save(a,b,false);
  var t=v.Export();if(v.Files().Length!=1||!t.Contains("L2/3")||t.Contains("虚构示例")||!t.Contains("RadCheck-Pairs-1"))throw new Exception("review");
  File.Delete(v.Files()[0]);Directory.Delete(path);Console.WriteLine("vault OK");
 }
}

