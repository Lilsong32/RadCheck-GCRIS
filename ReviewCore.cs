using System;
using System.IO;
using System.Text;
using System.Linq;
using System.Diagnostics;
using System.Collections.Generic;
using System.Web.Script.Serialization;
using System.Security.Cryptography;

static class ReviewCore {
 static readonly string runtime=Path.Combine(AppDomain.CurrentDomain.BaseDirectory,"node.exe");
 static readonly Lazy<bool> trusted=new Lazy<bool>(delegate{
  using(var f=File.OpenRead(runtime))using(var h=SHA256.Create())
   return BitConverter.ToString(h.ComputeHash(f)).Replace("-","")=="B3094D0B49F9AD602262A9921551737BB97637C05DD357A06AE98188D7290AA3";
 });
 public class Result {public string[] messages{get;set;}public string[] skip{get;set;}public int count{get;set;}}
 static Result Run(string a,string b){
  if(a.Length+b.Length>40000||!trusted.Value)throw new InvalidOperationException();
  return Execute<Result>(new[]{a,b},false);
 }
 public static T Execute<T>(object inputData,bool learn){
  if(!trusted.Value)throw new InvalidOperationException();
  var json=new JavaScriptSerializer{MaxJsonLength=64000000};
  var opt=new ProcessStartInfo(runtime,"--permission --no-warnings -"){
   UseShellExecute=false,CreateNoWindow=true,RedirectStandardInput=true,RedirectStandardOutput=true,
   RedirectStandardError=true,StandardOutputEncoding=Encoding.UTF8};
  foreach(var k in opt.EnvironmentVariables.Keys.Cast<string>().ToArray())
   if(k.StartsWith("NODE",StringComparison.OrdinalIgnoreCase))opt.EnvironmentVariables.Remove(k);
  using(var p=Process.Start(opt)){
   var output=new StringBuilder();
   p.OutputDataReceived+=(o,e)=>{if(e.Data!=null)output.Append(e.Data);};
   p.BeginOutputReadLine();p.BeginErrorReadLine();
   try{
    using(var stdin=p.StandardInput.BaseStream){
     using(var js=typeof(ReviewCore).Assembly.GetManifestResourceStream("Core.js"))js.CopyTo(stdin);
     if(learn)using(var lang=typeof(ReviewCore).Assembly.GetManifestResourceStream("language.js"))lang.CopyTo(stdin);
     // Base64 keeps all input separate from JavaScript syntax and out of command lines.
     var input=Convert.ToBase64String(Encoding.UTF8.GetBytes(json.Serialize(inputData)));
     var end=Encoding.ASCII.GetBytes("\n"+(learn?"learnLocal":"runLocal")+"('"+input+"');\n");
     stdin.Write(end,0,end.Length);
    }
    if(!p.WaitForExit(learn?60000:3500))throw new TimeoutException();
    p.WaitForExit();
    if(p.ExitCode!=0)throw new InvalidOperationException();
    return json.Deserialize<T>(output.ToString());
   }finally{if(!p.HasExited)p.Kill();}
  }
 }
 public static List<string> Check(LocalRules rules,string a,string b,out string status){
  var issues=new List<string>();status="";
  try{
   var result=Run(a,b);
   issues.AddRange(result.messages);
   status="识别 "+result.count+" 条结构化描述";
   if(result.skip.Length>0)status+="，部分未配对（"+result.skip[0]+"）";
  }catch{issues.Add("核心未完成，请检查同目录 node.exe、报告长度或运行权限");}
  try{
   int n;var local=rules.Check(a,b,out n);
   status+=" · 个人词对 "+n+" 组";
   foreach(dynamic h in local){
    string x=h.reportFindings,y=h.reportConclusions;
    if((x.StartsWith("左")&&y.StartsWith("右")||x.StartsWith("右")&&y.StartsWith("左"))&&x.Substring(1)==y.Substring(1)&&issues.Any(t=>t.Contains(x.Substring(1))&&t.Contains("侧别")))continue;
    issues.Add(x+" → "+y);
   }
  }catch{issues.Add("个人词库未完成，请检查词库格式");}
  return issues;
 }
}
