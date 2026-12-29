using System;
using System.IO;
using System.Text;
using System.Linq;
using System.Diagnostics;
using System.Collections.Generic;
using System.Web.Script.Serialization;
using System.Security.Cryptography;

static partial class ReviewCore {
 static readonly string runtime=Path.Combine(AppDomain.CurrentDomain.BaseDirectory,"node.exe");
 public class Result {public string[] topics{get;set;}public string[] messages{get;set;}public string[] skip{get;set;}public string[] personal{get;set;}public int count{get;set;}}
 static Result Run(string a,string b){
  if(a.Length+b.Length>40000)throw new CoreFailure("E10 两栏合计超过 40000 字符");
  return Execute<Result>(new object[]{a,b,Personal46.Read(),true},false);
 }
 public static T Execute<T>(object inputData,bool learn){
  VerifyRuntime();
  var json=new JavaScriptSerializer{MaxJsonLength=64000000};
  var opt=new ProcessStartInfo(runtime,"--permission --no-warnings -"){
   UseShellExecute=false,CreateNoWindow=true,RedirectStandardInput=true,RedirectStandardOutput=true,
   RedirectStandardError=true,StandardOutputEncoding=Encoding.UTF8};
  foreach(var k in opt.EnvironmentVariables.Keys.Cast<string>().ToArray())
   if(k.StartsWith("NODE",StringComparison.OrdinalIgnoreCase))opt.EnvironmentVariables.Remove(k);
  var input=Convert.ToBase64String(Encoding.UTF8.GetBytes(json.Serialize(inputData)));
  var end=Encoding.ASCII.GetBytes("\n"+(learn?"learnLocal":"runLocal")+"('"+input+"');\n");
  using(var p=Process.Start(opt)){
   var output=new StringBuilder();
   p.OutputDataReceived+=(o,e)=>{if(e.Data!=null)output.Append(e.Data);};
   p.BeginOutputReadLine();p.BeginErrorReadLine();
   try{
    // Bound pipe writes too. A stalled child can otherwise block before WaitForExit.
    var writer=System.Threading.Tasks.Task.Factory.StartNew(delegate{
     try{
      using(var stdin=p.StandardInput.BaseStream){
       using(var js=typeof(ReviewCore).Assembly.GetManifestResourceStream("Core.js"))js.CopyTo(stdin);
       if(learn)using(var lang=typeof(ReviewCore).Assembly.GetManifestResourceStream("language.js"))lang.CopyTo(stdin);
       stdin.Write(end,0,end.Length);
      }
      return true;
     }catch{return false;}
    });
    if(!p.WaitForExit(learn?60000:6000))throw new TimeoutException();
    p.WaitForExit();
    if(p.ExitCode!=0)throw new CoreFailure("E07 规则进程退出，系统码 "+p.ExitCode);
    if(!writer.Wait(500)||!writer.Result)throw new IOException();
    try{
     var answer=json.Deserialize<T>(output.ToString());
     if(Object.ReferenceEquals(answer,null))throw new FormatException();
     return answer;
    }catch{throw new CoreFailure("E08 核心结果无法解析");}
   }finally{try{if(!p.HasExited)p.Kill();}catch(InvalidOperationException){}}
  }
 }
 public static List<string> Check(LocalRules rules,string a,string b,out string status){
  string personal;
  var result=Check(rules,a,b,out status,out personal);
  status+=personal;
  return result;
 }
 public static List<string> Check(LocalRules rules,string a,string b,out string status,out string personal){
  CoreFailure fault;
  return Check(rules,a,b,out status,out personal,out fault);
 }
 public static List<string> Check(LocalRules rules,string a,string b,out string status,out string personal,out CoreFailure fault){
  fault=null;personal="";
  var issues=new List<string>();status="";
  try{
   var result=Run(a,b);Validate(result);
   issues.AddRange(Feedback47.Mark(result));
   if(result.personal!=null && result.personal.Length>0)personal="\n"+String.Join("\n",result.personal);
   status="识别 "+result.count+" 条结构化描述";
   if(result.skip.Length>0)status+="，部分未配对（"+result.skip[0]+"）";
  }catch(Exception e){fault=CoreFailure.Describe(e);status="质控未完成 · "+fault.Message;}
  try{
   int n;var local=rules.Check(a,b,out n);
   status+=" · 个人词对 "+n+" 组";
   foreach(dynamic h in local){
    string x=h.reportFindings,y=h.reportConclusions;
    if(x.Substring(1)==y.Substring(1)&&issues.Any(t=>t.Contains(x.Substring(1))&&t.Contains("侧别")))continue;
    issues.Add(x+" → "+y);
   }
  }catch{if(fault==null)fault=new CoreFailure("E12 个人词库核对未完成");status+=" · 个人词库未完成";}
  try{issues.AddRange(LessonStore.Current.Recall(a,b));}catch{if(fault==null)fault=new CoreFailure("E13 纠错记忆不可用");status+=" · 纠错记忆不可用";}
  return issues;
 }
}
