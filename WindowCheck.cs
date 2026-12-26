using System;
using System.Windows.Forms;
class WindowCheck {
 [STAThread]static int Main(){
  Application.EnableVisualStyles();
  using(var f=new Desk(null)){
   f.CreateControl();
   var tabs=(TabControl)f.Controls[0];
   if(tabs.TabPages.Count!=10)return 1;
   foreach(TabPage p in tabs.TabPages){tabs.SelectedTab=p;p.CreateControl();if(p.Controls.Count==0)return 2;Console.WriteLine(p.Text);}
   Console.WriteLine("OK");return 0;
  }
 }
}
