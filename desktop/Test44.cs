using System;
using System.IO;
using System.Linq;
using System.Text;
using System.Collections.Generic;
using System.Windows.Forms;
using System.Security.Cryptography;
static class Test44 {
 static int n;
 static void Check(bool condition,string name){if(!condition)throw new Exception("4.4 "+name);n++;}
 static ReviewPair Make(string a,string b){
  return new ReviewPair(new[]{a,"右肺结节。",b,"右肺结节。","",""});
 }
 public static void Run(){
  var one=Make("右肺结节，边界清晰。","右肺结节，边界清楚。");
  var second=Make("左肺见结节，边界清楚。","左肺见结节，边界清晰。");
  var changes=Style44.Changes(one);
  Check(changes.SequenceEqual(new[]{"所见|边界清晰|边界清楚"}),"term");
  Check(Style44.Changes(second).Single()=="所见|边界清楚|边界清晰","reverse");
  var both=new ReviewPair(new[]{"右肺结节，边界清晰。","建议复查。","右肺结节，边界清楚。","建议随访。","",""});
  Check(Style44.Changes(both).Contains("诊断|建议复查|建议随访"),"diagnosis");
  Check(!Style44.Changes(Make("左肺结节，边界清晰。","右肺结节，边界清楚。")).Any(),"other site");
  Check(!Style44.Changes(Make("右肺见结节。","右肺未见结节。")).Any(),"denial");
  Check(!Style44.Changes(Make("右肺见结节。左肺见结节。","左肺见结节。右肺见结节。")).Any(),"order");
  Check(!Style44.Changes(Make("右肺见结节。右肺见结节。","右肺可见结节。")).Any(),"ambiguous");
  Check(!Style44.Changes(Make("结节6mm，边界清晰。","结节7mm，边界清楚。")).Any(),"number");
  Check(!Style44.Changes(Make("右肺见结节，边界清晰。","右肺可见结节，边界清楚。")).Any(),"two shifts");
  Check(!Style44.Changes(new ReviewPair(new[]{"右肺见结节。","建议复查。","右肺可见结节。","建议随访。","右肺可见结节。","建议随访。"})).Any(),"template");
  Check(Style44.Changes(Make("左肺见结节。右肺见结节。","左肺可见结节。右肺可见结节。")).Length==1,"same direction once");
  Check(!Memory44.CanAnalyze(384)&&!Memory44.CanAnalyze(-1)&&Memory44.CanAnalyze(5000),"resource gate");
  var d=Path.Combine(Path.GetTempPath(),"rc44-"+Guid.NewGuid().ToString("N"));
  string path=Path.Combine(d,"test.bin");
  try{
   var db=new Profile44(path);
   var group=Style44.Analyze(new[]{one,both,one});
   Check(group.Count==2&&db.Add(group)==2,"dedup import");
   Check(db.Add(group)==0,"same batch");
   var snap=db.Snapshot();
   Check(snap.Totals[changes[0]]==2&&snap.Totals.Count==2,"pair counts");
   var raw=Encoding.UTF8.GetString(ProtectedData.Unprotect(File.ReadAllBytes(path),null,DataProtectionScope.CurrentUser));
   Check(!raw.Contains("右肺")&&!raw.Contains("结节"),"no sentence");
   Check(db.Add(Style44.Analyze(new[]{second,one}))==1,"increment");
   Check(!db.Undo(snap),"prevent stale undo");
   Check(db.Undo(db.Snapshot())&&db.Snapshot().Seen.Count==2&&!db.Undo(db.Snapshot()),"undo once");
   File.WriteAllBytes(path,new byte[]{1,2,3});
   bool blocked=false;try{db.Add(group);}catch(CryptographicException){blocked=true;}
   Check(blocked&&File.ReadAllBytes(path).Length==3,"preserve unreadable file");
   Console.WriteLine("Wording + profile checks: "+n);
  }finally{if(File.Exists(path))File.Delete(path);if(Directory.Exists(d))Directory.Delete(d);}
 }
 public static void UI(ReviewWindow window){
  var tabs=window.Controls.OfType<TabControl>().Single();
  tabs.SelectedIndex=2;Application.DoEvents();
  var page=tabs.SelectedTab;
  Check(page.Controls.OfType<ListView>().Single().Items.Count==2,"demo counts");
  Check(page.Controls.OfType<Button>().All(x=>!x.Enabled),"demo write guard");
  using(var pic=new System.Drawing.Bitmap(window.ClientSize.Width,window.ClientSize.Height)){
   window.DrawToBitmap(pic,window.ClientRectangle);pic.Save(Path.Combine(AppDomain.CurrentDomain.BaseDirectory,"用词变化.png"));
  }
  tabs.SelectedIndex=1;
  window.LoadTrail(new Revision("左肺上叶见结节。","右肺结节。",1),new Revision("左肺上叶见结节。","左肺结节。",3));
  var diff=tabs.TabPages[1].Controls.OfType<TextBox>().Single();
  Check(tabs.SelectedIndex==1&&diff.Text.Contains("左肺")&&diff.Text.Contains("右肺"),"trail transfer");
  Check(!window.Controls.OfType<Button>().Single(x=>x.Text=="记住这项提醒").Enabled,"no auto commit");
  Check(page.Controls.OfType<ListView>().Single().Items.Count==0,"stale changes cleared");
  var trail=new Trail();trail.Take("左肺见结节。","左肺结节。");trail.Take("左肺可见结节。","左肺结节。");
  using(var form=new TrailWindow(trail)){
   var view=form.Controls.OfType<Panel>().Single().Controls.OfType<TabControl>().Single().TabPages[0];
   var button=view.Controls.OfType<Button>().Single(b=>b.Text=="带入审核学习");
   var save=view.Controls.OfType<Button>().Single(b=>b.Text=="确认记忆");
   Check(button.Enabled&&!save.Enabled,"no default correction");
   view.Controls.OfType<ListBox>().Single().SelectedIndex=1;
   Check(!button.Enabled&&!save.Enabled,"first draft guard");
  }
 }
}
