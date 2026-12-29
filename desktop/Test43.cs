using System;
using System.IO;
using System.Text;
using System.Linq;
using System.Windows.Forms;
class Test43 {
 static int n;
 static void Assert(bool ok,string s){if(!ok)throw new Exception(s);n++;}
 static ReviewBatch Parse(params string[] rows){
  return ReviewBatch.Import(new MemoryStream(Encoding.UTF8.GetBytes(ReviewBatch.Header+"\r\n"+String.Join("\r\n",rows))));
 }
 [STAThread]static void Main(string[] args){
  if(args.Length==1&&args[0]=="--fixture482"){try{Fixture482.Run();}catch(Exception e){Console.WriteLine(e);Environment.ExitCode=1;}return;}
  if(args.Length==1&&args[0]=="--preview472"){Preview472.Run();return;}
  if(args.Length==1&&args[0]=="--ui"){
   Application.EnableVisualStyles();
   using(var f=new ReviewWindow()){
    f.StartPosition=FormStartPosition.Manual;f.Location=new System.Drawing.Point(-4500,-4500);
    f.ShowInTaskbar=false;f.Show();Application.DoEvents();
    Action<string> click=name=>{f.Controls.OfType<Button>().Single(b=>b.Text==name).PerformClick();Application.DoEvents();};
    click("合成示例");
    using(var pic=new System.Drawing.Bitmap(f.ClientSize.Width,f.ClientSize.Height)){
     f.DrawToBitmap(pic,f.ClientRectangle);
     pic.Save(Path.Combine(AppDomain.CurrentDomain.BaseDirectory,"界面预览.png"));
    }
    click("查看差异");
    Assert(!f.Controls.OfType<Button>().Single(b=>b.Text=="记住这项提醒").Enabled,"demo protection");
    Assert(f.Controls.OfType<TabControl>().Single().SelectedIndex==1,"diff tab");
    Test44.UI(f);
    click("清空");Assert(f.Controls.OfType<TabControl>().Single().SelectedIndex==0,"clear");
    string row="S1,S1,A,A,1,2,已提交,已审核,是,左肺结节,右肺结节,左肺结节,左肺结节,,";
    f.LoadBatch(Parse(row,row.Replace("S1","S2").Replace("肺","肾")));
    click("查看差异");
    var combos=f.Controls.OfType<ComboBox>().OrderBy(x=>x.Top).ToArray();
    var teach=f.Controls.OfType<Button>().Single(b=>b.Text=="记住这项提醒");
    var consent=f.Controls.OfType<CheckBox>().Single();
    combos[1].SelectedIndex=0;consent.Checked=true;
    Assert(teach.Enabled,"user can authorize");
    combos[0].SelectedIndex=1;
    Assert(!teach.Enabled&&!consent.Checked&&combos[1].Items.Count==0,"switch clears state");
    Assert(f.Controls.OfType<TabControl>().Single().TabPages[1].Controls.OfType<TextBox>().Single().Text=="","old diff cleared");
    click("查看差异");
    var output=f.Controls.OfType<TabControl>().Single().TabPages[1].Controls.OfType<TextBox>().Single();
    Assert(output.Text.Contains("肾")&&!output.Text.Contains("肺"),"different report");
    string plain="S3,S3,A,A,1,2,已提交,已审核,是,甲。乙。,甲。,甲乙。,甲。,,";
    string order="S4,S4,A,A,1,2,已提交,已审核,是,甲。乙。,甲。,乙。甲。,甲。,,";
    f.LoadBatch(Parse(plain,order));click("查看差异");
    Assert(combos[1].Items.Count==0&&!consent.Enabled&&!teach.Enabled,"no automatic exact option");
    click("手动选精确提醒");consent.Checked=true;
    Assert(teach.Enabled&&combos[1].SelectedIndex==0,"explicit exact");
    combos[0].SelectedIndex=1;click("查看差异");click("手动选精确提醒");
    Assert(!teach.Enabled&&!consent.Enabled&&combos[1].Items.Count==0&&output.Text.Contains("仅调整句序"),"reordered disabled");
    f.Close();
   }
   Console.WriteLine("UI OK");return;
  }
  Test482.Run();Test44.Run();Feedback47.Test();
  var line="R1,R1,A,A,v1,v2,已提交,已审核,是,甲。乙。丙。,原文,甲。更改。丙。,终稿,乙。,模板";
  foreach(string file in new[]{"RC009","RC010","RC011"}){
   string json=File.ReadAllText(Path.Combine("..","tests",file+".json"),Encoding.UTF8);
   var rows432=new System.Web.Script.Serialization.JavaScriptSerializer().Deserialize<System.Collections.Generic.Dictionary<string,string>[]>(json);
   int positive=0;
   foreach(var item in rows432){
    string a=item["findings"],good=item.ContainsKey("same")?item["same"]:item["diagnosis"];
    var active=Patterns.Detect(a,good);
    Assert(!active.Keys.Any(k=>k.StartsWith(file=="RC009"?"节段":"侧别")),file+" spurious memory "+item["id"]);
    if(!item.ContainsKey("conflict"))continue;
    var original=new Revision(a,item["conflict"],1);var final=new Revision(a,good,2);
    var opts=Patterns.Options(original,final);
    Assert(opts.Keys.Any(k=>k.StartsWith(file=="RC009"?"节段":"侧别")),file+" missed "+item["id"]);
    positive++;
   }
   Assert(positive==8,file+" coverage");
  }
  Assert(!Patterns.Detect("动脉期左肾下极见强化灶。","静脉期右肾下极强化灶。").Any(),"different phases");
  Assert(!Patterns.Detect("右肾下极见强化灶。","左肾上极强化灶。").Any(),"different poles");
  Assert(!Patterns.Detect("甲状腺右叶后方见甲状旁腺结节。","甲状腺左叶结节。").Any(),"adjacent structure");
  Assert(!Patterns.Detect("双侧甲状腺均见结节。","甲状腺左叶结节。").Any(),"ambiguous");
  Func<string,string,string,string,ReviewPair> pair=(a,b,c,d)=>new ReviewPair(new[]{a,b,c,d,"",""});
  Assert(pair("甲。乙。甲。","丁","甲。甲。乙。","丁").OrderOnly,"repeated lines");
  Assert(!pair("甲。甲。乙。","丁","甲。乙。乙。","丁").OrderOnly,"different multiplicity");
  Assert(!pair("甲。乙。","丁","乙。","丁").OrderOnly,"real deletion");
  Assert(!pair("甲。乙。","丁","乙。丙。甲。","丁").OrderOnly,"real insertion");
  Assert(!pair("左。右。","丁","右。右。","丁").OrderOnly,"side");
  var mixed=pair("甲。乙。","丙。","乙。甲。","丁。");
  Assert(!mixed.OrderOnly&&mixed.Report().Contains("仅调整句序")&&mixed.Report().Contains("改动"),"mixed columns");
  Assert(!pair("甲。乙。","丙。","丙。乙。","甲。").OrderOnly,"no cross column");
  Assert(pair("甲。乙。","丁。","乙。甲。","丁。").ReminderOptions().Count==0,"no learning reorder");
  var p=Parse(line).Pairs.Single();
  Assert(p.ChangedA&&p.ChangedB&&p.Report().Contains("与模板同句")&&!p.Report().Contains("丙。"),"anchors");
  Assert(Parse(line.Replace("已审核","取消")).Unverified==1,"cancel");
  Assert(Parse(line.Replace("R1,R1","R1,R2")).Unverified==1,"other report");
  Assert(Parse(line.Replace("A,A","A,B")).Unverified==1,"round");
  Assert(Parse(line.Replace("v1,v2","v1,v1")).Unverified==1,"version");
  Assert(Parse(line.Replace("是,","否,")).Unverified==1,"other reviewer");
  Assert(Parse(line,line).Conflict==2,"duplicate");
  Assert(Parse(line,line.Replace("已审核","退回")).Pairs.Count==0,"ambiguous");
  Assert(Parse(line.Replace("终稿,","姓名：示例,")).Invalid==1,"sensitive");
  Assert(Parse(line.Replace("甲。乙。丙。","")).Invalid==1,"missing");
  Assert(Parse(line.Replace("甲。乙。丙。","\"甲，乙\n丙\"")).Pairs.Count==1,"multiline");
  var same=Parse(line.Replace("终稿","原文").Replace("更改","乙")).Pairs.Single();
  Assert(!same.ChangedA&&!same.ChangedB,"unchanged");
  Assert(Parse(line.Replace("乙。,模板",",")).Pairs.Single().Template==null,"template optional");
  var probe=new Readiness43();
  var frame=new Frame43{Digest="x",Fields=true};
  probe.Add(frame,0);probe.Add(frame,400);Assert(probe.Stable==0,"unstable");
  probe.ResetCandidate();probe.Add(frame,1000);Assert(probe.Stable==0,"window");
  probe.Add(new Frame43{Digest="y"},2000);Assert(probe.Stable==0,"new report");
  probe.Add(new Frame43{Digest="y"},3100);Assert(probe.Stable==1&&probe.BeforeFirstFocus,"stable");
  var later=new Readiness43{Focused=1};
  later.Add(frame,0);later.Add(frame,980);Assert(later.Stable==1&&!later.BeforeFirstFocus,"editing happened first");
  probe.Add(null,3200);Assert(probe.Errors==1,"read failure");
  var old=new Revision("左肺结节","右肺结节",1);var end=new Revision("左肺结节","左肺结节",2);
  var key=Patterns.Options(old,end).Keys.Single(s=>s.StartsWith("精确"));
  string dir=Path.Combine(Path.GetTempPath(),"rc43-"+Guid.NewGuid().ToString("N"));
  var db=new LessonStore(Path.Combine(dir,"test.bin"));
  Assert(db.List().Count==0&&db.Remember(old,end,key),"lesson");
  Assert(!db.Remember(old,end,key)&&db.Recall(old.A,old.B).Length==1&&db.Recall(end.A,end.B).Length==0,"recall once");
  db.Forget(db.List().Single());Assert(db.List().Count==0,"undo");
  File.Delete(Path.Combine(dir,"test.bin"));Directory.Delete(dir);
  var idle471=new IdleGate();
  var pair471=new[]{"模拟所见","模拟诊断"};
  Assert(!idle471.Accept(pair471,0)&&idle471.Ready(1199)==null,"stable wait");
  Assert(idle471.Ready(1200)!=null&&idle471.Accept(pair471,1200),"stable read");
  Assert(idle471.RetryOnce(1300)&&idle471.Ready(2899)==null&&idle471.Ready(2900)!=null,"backoff");
  Assert(idle471.Accept(pair471,2900)&&!idle471.RetryOnce(3000)&&idle471.Ready(9500)==null,"one retry");
  idle471.Handled(pair471);idle471.RetryOnce(0);
  Assert(!idle471.Accept(new[]{"模拟新稿","模拟诊断"},1900)&&!idle471.Retrying&&idle471.Ready(1900)==null,"cancel changed");
  idle471.Reset();Assert(idle471.Ready(6000)==null,"cancel on focus loss");
  var late=new ScanGuard();int prev471=late.Start(0,12000);
  Assert(late.Expire(12000),"watchdog");
  int next471=late.Start(12001,12000);
  Assert(!late.Finish(prev471)&&late.Finish(next471),"reject stale callback");
  var fault471=CoreFailure.Describe(new TimeoutException());bool warn471;
  var issues471=new System.Collections.Generic.List<string>();
  string notice471=ReviewCore.FormatNotice(issues471,"","",fault471,out warn471);
  Assert(warn471&&fault471.Retry&&notice471.Contains("E05")&&!notice471.Contains("请核对")&&!notice471.Contains("未触发"),"failure is not a finding");
  issues471.Add("模拟提醒");
  Assert(ReviewCore.FormatNotice(issues471,"","",fault471,out warn471).Contains("请核对 1 项"),"independent local findings");
  Assert(CoreFailure.Describe(new UnauthorizedAccessException()).Message.Contains("E03"),"permissions");
  Assert(!CoreFailure.Describe(new FileNotFoundException()).Retry,"no permanent retry");
  Console.WriteLine("PASS "+n+" checks");
 }
}
