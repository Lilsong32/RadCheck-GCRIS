using System;
using System.IO;
class VaultCheck{
 static void Main(){try{Test();}catch(Exception e){Console.WriteLine(e.GetType().FullName);Console.WriteLine(e.Message);Console.WriteLine(e.StackTrace);Environment.ExitCode=1;}} static void Test(){
  var path=Path.Combine(Path.GetTempPath(),"RC-test-"+Guid.NewGuid().ToString("N"));var v=new ReportVault(path);
  string a="姓名：虚构示例，L2/3椎间盘突出。",b="L2/3椎间盘突出";
  v.Save(a,b,false);if(v.Files().Length!=1||v.Export()!=null)throw new Exception("draft");
  v.Save(a,b,true);v.Save(a,b,false);
  var t=v.Export();if(v.Files().Length!=1||!t.Contains("L2/3")||t.Contains("虚构示例")||!t.Contains("RadCheck-Pairs-1"))throw new Exception("review");
  File.Delete(v.Files()[0]);Directory.Delete(path);Console.WriteLine("vault OK");
 }
}

