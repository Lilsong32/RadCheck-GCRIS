using System;
using System.Drawing;
using System.Windows.Forms;
using System.IO;
using System.Threading;
using System.Windows.Automation;
using System.Linq;
class Fixture482{
 static void Render(Form form,string name){
  form.ShowInTaskbar=false;form.Opacity=0;form.Show();Application.DoEvents();
  using(var img=new Bitmap(form.Width,form.Height)){
   form.DrawToBitmap(img,new Rectangle(Point.Empty,img.Size));img.Save(name+".png");
  }
  form.Close();
 }
 internal static void Run(){
  Application.EnableVisualStyles();
  var dir=Path.Combine(Path.GetTempPath(),"rc-ui-"+Guid.NewGuid().ToString("N"));
  var store=new CorrectionStore482(dir);
  var row=Correction482.Create("L4/5椎间盘向后突出。",1,0,"L4/5","请核对 1 项\n诊断写有 L4/5，所见仅匹配到 L2/3，节段不同，请核对。");
  row.After="L2/3";var file=store.Add(row);
  try{
   using(var center=new Center482(store)){
    center.Text+="  ·  虚构示例";Render(center,"标记中心预览");
   }
   using(var config=new Shortcuts(Shortcuts.Defaults()))Render(config,"快捷键预览");
  }finally{File.Delete(file);Directory.Delete(dir);}
  using(var form=new Form{ShowInTaskbar=false,Opacity=0}){
   var a=new RichTextBox{Text="虚构所见。",Dock=DockStyle.Top};
   var b=new RichTextBox{Text="L4/5正常。\n另见L4/5椎间盘突出。",Dock=DockStyle.Bottom,HideSelection=false};
   form.Controls.Add(a);form.Controls.Add(b);form.Show();Application.DoEvents();
   b.Select(b.Text.LastIndexOf("L4/5",StringComparison.Ordinal),4);Application.DoEvents();
   var h=a.Handle;var k=b.Handle;
   Exception fault=null;Selection482 captured=null;
   var t=new Thread(delegate(){
    try{
     var x=AutomationElement.FromHandle(h);var y=AutomationElement.FromHandle(k);
     var reader=new Reader(x,y,System.Diagnostics.Process.GetCurrentProcess().Id);
     var pair=reader.Snapshot();var sel=Selection482.Read(y,pair,1);
     if(sel.Text!="L4/5"||sel.Start!=pair[1].LastIndexOf("L4/5",StringComparison.Ordinal)||
        !sel.Matches(Selection482.Read(y,reader.Snapshot(),1)))throw new Exception("wrong span");
     captured=sel;
     Console.WriteLine("Windows RichTextBox selection, second occurrence on next line: passed");
    }catch(Exception ex){fault=ex;}
   });
   t.IsBackground=true;t.SetApartmentState(ApartmentState.MTA);t.Start();
   var clock=System.Diagnostics.Stopwatch.StartNew();
   while(!t.Join(10)){Application.DoEvents();if(clock.ElapsedMilliseconds>8000)throw new TimeoutException();}
   if(fault!=null)throw fault;
   if(b.SelectedText!="L4/5")throw new Exception("selection changed");
   b.SelectedText="L2/3";
   if(!b.Text.StartsWith("L4/5正常。")||!b.Text.Contains("另见L2/3"))throw new Exception("fixture edit");
   var saved=Correction482.Create(captured.Pair[1],1,captured.Start,captured.Text,"");
   var pending=new Pending482(saved,captured.Pair,captured.Editor,3,0,"");
   var follow=new Thread(delegate(){
    try{
     var x=AutomationElement.FromHandle(h);var y=AutomationElement.FromHandle(k);
     var reader=new Reader(x,y,System.Diagnostics.Process.GetCurrentProcess().Id);
     if(pending.Candidate(reader.Snapshot(),Selection482.Identity(y),3,1200)!="L2/3")throw new Exception("replacement pairing");
    }catch(Exception ex){fault=ex;}
   });
   follow.IsBackground=true;follow.SetApartmentState(ApartmentState.MTA);follow.Start();
   while(!follow.Join(10)){Application.DoEvents();if(clock.ElapsedMilliseconds>10000)throw new TimeoutException();}
   if(fault!=null)throw fault;
   Console.WriteLine("Re-read candidate on original rich text editor: passed");
   form.Close();
  }
 }
}
