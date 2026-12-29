using System;
using System.IO;
using System.Text;
using System.Security.Cryptography;
using System.Web.Script.Serialization;
using System.Windows.Forms;
using System.Collections.Generic;
using System.Diagnostics;
using System.Linq;

class Stats {
 static readonly JavaScriptSerializer json=new JavaScriptSerializer {MaxJsonLength=2000000};
 static string Aggregate(string dir,out int read,out int failed) {
  read=failed=0;
  var runtime=Path.Combine(AppDomain.CurrentDomain.BaseDirectory,"node.exe");
  using(var f=File.OpenRead(runtime))using(var h=SHA256.Create())
   if(BitConverter.ToString(h.ComputeHash(f)).Replace("-","")!="B3094D0B49F9AD602262A9921551737BB97637C05DD357A06AE98188D7290AA3")throw new InvalidDataException();
  if(!Directory.Exists(dir))return null;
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
     foreach(var name in new[]{"Core.js","language.js","technical.js","regions.js","stats.js"}){
      using(var js=typeof(Stats).Assembly.GetManifestResourceStream(name))js.CopyTo(stdin);
      stdin.WriteByte(10);
     }
     foreach(var path in Directory.EnumerateFiles(dir,"*.rcp")){
      string data;
      try{
       if(new FileInfo(path).Length>1000000)throw new InvalidDataException();
       var clear=ProtectedData.Unprotect(File.ReadAllBytes(path),null,DataProtectionScope.CurrentUser);
       var pair=json.Deserialize<string[]>(Encoding.UTF8.GetString(clear));
       if(pair==null||pair.Length!=3||(pair[2]!="0"&&pair[2]!="1")||string.IsNullOrWhiteSpace(pair[0])||string.IsNullOrWhiteSpace(pair[1]))throw new InvalidDataException();
       data=Convert.ToBase64String(clear);
      }catch{failed++;continue;}
      var bytes=Encoding.ASCII.GetBytes("takePair('"+data+"');\n");
      stdin.Write(bytes,0,bytes.Length);read++;
     }
     var end=Encoding.ASCII.GetBytes("printSummary("+failed+");\n");
     stdin.Write(end,0,end.Length);
    }
    if(!p.WaitForExit(120000))throw new TimeoutException();
    p.WaitForExit();
    if(p.ExitCode!=0)throw new InvalidDataException();
    if(read==0)return null;
    var text=output.ToString();
    var result=json.Deserialize<Dictionary<string,object>>(text);
    if((string)result["schema"]!="RadCheck-Language-1"||(int)result["records"]<1)throw new InvalidDataException();
    return text;
   }finally{if(!p.HasExited)p.Kill();}
  }
 }
 static int SelfTest(){
  string dir=Path.Combine(Path.GetTempPath(),"RC-Stats-"+Guid.NewGuid().ToString("N"));
  Directory.CreateDirectory(dir);
  int n=0;
  foreach(string s in new[]{"左肺","右肺","双肺","左肺"}){
   var text=json.Serialize(new[]{s+"结节，边界清楚。SYNTHETIC_ABC_987654。T2WI 5mm L4/5。","建议随访。",n%2==0?"0":"1"});
   File.WriteAllBytes(Path.Combine(dir,(n++)+".rcp"),ProtectedData.Protect(Encoding.UTF8.GetBytes(text),null,DataProtectionScope.CurrentUser));
  }
  File.WriteAllText(Path.Combine(dir,"bad.rcp"),"not valid");
  int read,failed;
  string summary=Aggregate(dir,out read,out failed);
  if(!summary.Contains("\"regionVersion\":1")||!summary.Contains("胸部")||!summary.Contains("[\"T2WI\",3]")||!summary.Contains("[\"L4/5\",3]")||!summary.Contains("[\"mm\",3]")||read!=4||failed!=1||summary.Contains("SYNTHETIC")||summary.Contains("987654")||summary.Contains("结节，")||summary.Contains("左肺")||!summary.Contains("边界清楚")||!summary.Contains("\"records\":3")||!summary.Contains("\"forms\":3"))throw new Exception("stats test");
  foreach(var f in Directory.GetFiles(dir,"*.rcp"))File.Delete(f);
  Directory.Delete(dir);
  return 0;
 }
 [STAThread] static int Main(string[] args){
  if(args.Length>0)return args[0]=="--self-test"?SelfTest():1;
  const string title="RadCheck · GCRIS 用语统计 4.8.1";
  try{
   var root=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"RadCheck");
   if(MessageBox.Show("统计当前用户的全部本地留稿（含草稿），只输出汇总数字和高频用语。原稿保持不变。请确认允许进行本地统计。",title,MessageBoxButtons.OKCancel)!=DialogResult.OK)return 0;
   int read,failed;
   string summary=Aggregate(Path.Combine(root,"GCRIS-Pairs"),out read,out failed);
   if(summary==null){MessageBox.Show("没有可读取的留稿。请核对 Windows 账号及本地报告库。读取失败 "+failed+" 份。未生成新文件。",title);return 1;}
   var dir=Directory.CreateDirectory(Path.Combine(root,"Language"));
   var dest=Path.Combine(dir.FullName,"GCRIS-Stats-4.8.1-"+DateTime.Now.ToString("yyyyMMdd-HHmmss")+".json");
   using(var f=new FileStream(dest,FileMode.CreateNew,FileAccess.Write)){
    var b=Encoding.UTF8.GetBytes(summary);f.Write(b,0,b.Length);
   }
   if(MessageBox.Show("已读取 "+read+" 份，跳过 "+failed+" 份。累计统计已保存到\n"+dest+"\n\n请核对内容，按单位规定使用。打开文件夹并选中这份统计吗？",title,MessageBoxButtons.YesNo)==DialogResult.Yes)
    Process.Start(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Windows),"explorer.exe"),"/select,\""+dest+"\"");
   return 0;
  }catch{MessageBox.Show("统计未完成。请完整解压，保留同目录配套 node.exe，并检查当前用户是否有读写权限。",title);return 1;}
 }
}
