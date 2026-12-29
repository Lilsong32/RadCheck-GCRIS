using System;
using System.IO;
using System.Linq;
using System.Windows.Forms;
using System.Text;
using System.Web.Script.Serialization;
class Test482 {
 static int count;
 static void Must(bool pass,string name){if(!pass)throw new Exception("482 "+name);count++;}
 public static void Run(){
  var old=Shortcuts.Defaults();
  old[18]=Keys.Control|Keys.Alt|Keys.M;
  var keys=Shortcuts.Parse(Shortcuts.Ids.Take(4).Select(k=>((int)old[k]).ToString()).ToArray());
  Must(keys[18]==old[18]&&keys[9]!=keys[18]&&Shortcuts.Valid(keys[9]),"legacy");
  Must(Shortcuts.Parse(Shortcuts.Ids.Select(k=>((int)keys[k]).ToString()).ToArray())[9]==keys[9],"reload");
  string[] pair={"这是虚构所见甲。","L4/5正常，L4/5另有描述。"};
  int at=pair[1].LastIndexOf("L4/5",StringComparison.Ordinal);
  var row=Correction482.Create(pair[1],1,at,"L4/5","合成核对消息");
  Must(row.Category=="节段"&&row.Left.EndsWith("，"),"position");
  var s=new Selection482(pair,1,"editor",at,"L4/5");
  Must(!s.Matches(new Selection482(pair,1,"editor",0,"L4/5")),"duplicate selection");
  var item=new Pending482(row,pair,"editor",3,20,"unused");
  var edited=new[]{pair[0],"L4/5正常，L2/3另有描述。"};
  Must(item.Candidate(edited,"editor",3,3000)=="L2/3","replace");
  Must(item.Candidate(new[]{pair[0],"L4/5正常，另有描述。"},"editor",3,3000)=="","delete");
  Must(item.Candidate(new[]{pair[0],"L2/3正常，L4/5另有描述。"},"editor",3,3000)==null,"wrong occurrence");
  Must(item.Candidate(new[]{"不同报告",edited[1]},"editor",3,3000)==null,"other column");
  Must(item.Candidate(edited,"editor2",3,3000)==null,"other editor");
  Must(item.Candidate(edited,"editor",4,3000)==null,"focus changed");
  Must(item.Candidate(edited,"editor",3,60020)==null,"expired");
  Must(item.Candidate(pair,"editor",3,20)==null,"unchanged");
  Must(item.Candidate(new[]{pair[0],edited[1]+"其他。"},"editor",3,4000)==null,"multiple edits");
  foreach(string bad in new[]{""," ",new string('甲',201),"不匹配"}){
   bool caught=false;try{Correction482.Create(pair[1],1,at,bad,"");}catch(FormatException){caught=true;}
   Must(caught,"bad selection");
  }
  string dir=Path.Combine(Path.GetTempPath(),"rc-mark-test-"+Guid.NewGuid().ToString("N"));
  var store=new CorrectionStore482(dir);
  string file=store.Add(row);
  try{
   Must(!Encoding.UTF8.GetString(File.ReadAllBytes(file)).Contains("L4/5"),"plaintext");
   var saved=store.Read(file);Must(saved.Offset==at&&saved.After==null&&saved.Before=="L4/5","encrypted");
   row.After="L2/3";row.Confirmed=true;row.Kind="漏检";store.Save(file,row);int skipped;
   Must(store.Load(out skipped)[file].After==row.After&&skipped==0,"paired");
   var end=DateTime.Today;
   string json=CorrectionStore482.Summary(new[]{row,new Correction482{Time=end.AddDays(-7)},new Correction482{Time=end.AddDays(1)}},end);
   dynamic o=new JavaScriptSerializer().Deserialize<dynamic>(json);
   Must(o["total"]==1&&o["paired"]==1&&o["confirmed"]==1&&o["daily"].Length==7,"week");
   Must(o["feedback"][1]["count"]==1&&o["categories"][2]["missed"]==1,"feedback type");
   Must(Selection482.FromRichIndex("甲\r\n乙",2)==3,"paragraph offset");
   Must(!new[]{"L2/3","L4/5","描述","合成核对消息",dir,"Before","Offset","After"}.Any(t=>json.Contains(t)),"aggregate only");
   File.WriteAllText(file,"broken");Must(store.Load(out skipped).Count==0&&skipped==1,"corrupt");
  }finally{File.Delete(file);Directory.Delete(dir);}
  Console.WriteLine("4.8.2 correction marker: "+count+" checks passed.");
 }
}
