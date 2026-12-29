using System;
using System.IO;
using System.Linq;
using System.Text;
using System.Collections.Generic;
using System.Threading;
using System.Web.Script.Serialization;
using System.Security.Cryptography;
using System.Runtime.InteropServices;

sealed class Profile44 {
 public class Stats {
  public int Schema{get;set;}
  public Dictionary<string,int> Totals{get;set;}
  public List<string> Seen{get;set;}
  public Dictionary<string,int> Last{get;set;}
  public int Added{get;set;}
  public Stats(){Schema=1;Seen=new List<string>();Last=new Dictionary<string,int>();Totals=new Dictionary<string,int>();}
 }
 public static readonly Profile44 Current=new Profile44(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"RadCheck","Learn44","wording.dat"));
 readonly string file;
 public Profile44(string path){file=path;}
 const int Limit=50000;
 static JavaScriptSerializer Json(){return new JavaScriptSerializer{MaxJsonLength=4000000};}
 static bool Fingerprint(string s){return s!=null&&s.Length==44&&Convert.FromBase64String(s).Length==32;}
 static void Validate(Stats p){
  if(p==null||p.Schema!=1||p.Seen==null||p.Totals==null||p.Last==null||p.Added<0||p.Added>p.Seen.Count||
   p.Seen.Count>Limit||p.Seen.Any(k=>!Fingerprint(k))||p.Seen.Distinct().Count()!=p.Seen.Count||
   p.Totals.Any(t=>!Style44.Valid(t.Key)||t.Value<=0||t.Value>p.Seen.Count)||
   p.Last.Any(t=>!p.Totals.ContainsKey(t.Key)||t.Value<=0||t.Value>p.Added||t.Value>p.Totals[t.Key]))throw new InvalidDataException();
 }
 Stats Read(){
  byte[] raw;
  try{raw=File.ReadAllBytes(file);}catch(FileNotFoundException){return new Stats();}catch(DirectoryNotFoundException){return new Stats();}
  var s=Json().Deserialize<Stats>(Encoding.UTF8.GetString(ProtectedData.Unprotect(raw,null,DataProtectionScope.CurrentUser)));
  Validate(s);return s;
 }
 void Save(Stats p){
  Validate(p);
  var b=ProtectedData.Protect(Encoding.UTF8.GetBytes(Json().Serialize(p)),null,DataProtectionScope.CurrentUser);
  Directory.CreateDirectory(Path.GetDirectoryName(file));
  string tmp=file+"."+Guid.NewGuid().ToString("N")+".tmp";
  try{
   File.WriteAllBytes(tmp,b);
   if(File.Exists(file))File.Replace(tmp,file,null);else File.Move(tmp,file);
  }finally{if(File.Exists(tmp))File.Delete(tmp);}
 }
 T Locked<T>(Func<Stats,T> action){
  using(var m=new Mutex(false,@"Local\RadCheck_Wording44")){
   try{if(!m.WaitOne(2000))throw new IOException();}catch(AbandonedMutexException){}
   try{return action(Read());}finally{m.ReleaseMutex();}
  }
 }
 public Stats Snapshot(){return Locked(p=>p);}
 public int Add(Dictionary<string,string[]> batch){
  return Locked(p=>{
   var known=new HashSet<string>(p.Seen);
   var fresh=batch.Where(t=>!known.Contains(t.Key)&&t.Value.Length>0).ToArray();
   if(fresh.Length==0)return 0;
   if(fresh.Length>500||p.Seen.Count+fresh.Length>Limit)throw new InvalidDataException();
   p.Last=Style44.Count(fresh.Select(t=>t.Value));p.Added=fresh.Length;
   p.Seen.AddRange(fresh.Select(t=>t.Key));
   foreach(var e in p.Last){int n;p.Totals.TryGetValue(e.Key,out n);p.Totals[e.Key]=n+e.Value;}
   Save(p);return p.Added;
  });
 }
 public bool Undo(Stats preview){
  return Locked(p=>{
   if(p.Added==0||p.Added!=preview.Added||!p.Seen.SequenceEqual(preview.Seen))return false;
   foreach(var e in p.Last)if((p.Totals[e.Key]-=e.Value)==0)p.Totals.Remove(e.Key);
   p.Seen.RemoveRange(p.Seen.Count-p.Added,p.Added);p.Last.Clear();p.Added=0;Save(p);return true;
  });
 }
}

// Avoid optional analyses when the workstation is already short of memory.
// This check never changes system settings or stops an existing application.
static class Memory44 {
 [StructLayout(LayoutKind.Sequential)]
 struct Status {public uint size,load;public ulong total,available,limit,commitFree,virtualTotal,virtualFree,extended;}
 [DllImport("kernel32.dll")]static extern bool GlobalMemoryStatusEx(ref Status v);
 public static bool CanAnalyze(long mb){return mb>=1024;}
 public static long Available(){
  var info=new Status();info.size=(uint)Marshal.SizeOf(info);
  return GlobalMemoryStatusEx(ref info)?(long)(info.available/1048576):-1;
 }
}
