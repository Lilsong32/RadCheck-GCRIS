using System;
using System.Windows.Forms;
using System.Drawing;
using System.IO;
using System.Linq;
static class Preview472{
 static void Render(Control c,string name){
  using(var b=new Bitmap(c.Width,c.Height)){
   c.DrawToBitmap(b,new Rectangle(0,0,c.Width,c.Height));b.Save(Path.Combine(AppDomain.CurrentDomain.BaseDirectory,name+".png"));
  }
 }
 internal static void Run(){
  Application.EnableVisualStyles();
  var pair=new[]{"腰椎生理曲度存在，椎体高度尚可。\r\nL4/5 椎间盘向后突出，硬膜囊前缘受压。\r\n余椎间盘未见明显突出。","L2/3 椎间盘突出。"};
  using(var form=new Desk(pair,true)){
   form.ShowInTaskbar=false;form.Opacity=0;form.Show();Application.DoEvents();
   var tabs=form.Controls.OfType<Panel>().SelectMany(p=>p.Controls.OfType<Panel>()).SelectMany(p=>p.Controls.OfType<TabControl>()).Single();
   if(tabs.TabCount!=10||tabs.SelectedIndex!=0)throw new Exception("initial tab");
   Render(form,"助手预览");
   foreach(var nav in form.Controls.OfType<Panel>().SelectMany(p=>p.Controls.OfType<Rail472>()).ToArray()){
    nav.PerformClick();Application.DoEvents();if(tabs.SelectedIndex!=nav.IconId||!nav.Active)throw new Exception("navigation");
   }
   tabs.SelectedIndex=0;form.Size=form.MinimumSize;Application.DoEvents();Render(form,"小屏预览");
   form.Close();
  }
  using(var toast=new ReadNotice472()){
   int i=0;
   foreach(string s in new[]{"质控未完成 · E01 缺少同目录 node.exe，请完整解压院内包。请人工核对。","请核对 1 项\n诊断写有 L2/3 椎间盘突出，所见仅匹配到 L4/5，节段不同，请核对。","识别 2 条结构化描述 · 个人词对 8 组，未触发质控项，仍需人工复核。"}){
    toast.Size=new Size(418,toast.Prepare(s,i!=2,pair,"已存在，未重复记录",418));
    Render(toast,"浮窗"+(++i));
   }
  }
  Console.WriteLine("Preview and navigation passed");
 }
}