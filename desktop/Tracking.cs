using System;
using System.Windows.Forms;
using System.Diagnostics;
partial class RadCheck {
 readonly ReportSession tracking=new ReportSession();
 readonly ToolStripMenuItem viewTrail=new ToolStripMenuItem("修改轨迹与纠错记忆");
 void ConfigureTracking(){
  var menu=tray.ContextMenuStrip.Items;
  menu.Add("个人语言知识库 · 导入或查看",null,delegate{using(var v=new Knowledge42())v.ShowDialog();});
  menu.Add(new ToolStripSeparator());
  menu.Add("跟踪本次报告（从下次读取开始）",null,delegate{
   if(tracking.History.Last!=null&&MessageBox.Show("重新跟踪将清空上一份轨迹。继续吗？","跟踪本次报告",MessageBoxButtons.YesNo)!=DialogResult.Yes)return;
   epoch++;gate.Reset();previous=new IntPtr(-1);
   tracking.Arm(clock.ElapsedMilliseconds);ShowTracking();
   tray.ShowBalloonTip(3500,"跟踪已开启","请先点击原报告等待读取，再修改。换患者前从托盘查看或清空。10 分钟自动清空。",ToolTipIcon.Info);
  });
  menu.Add(viewTrail);viewTrail.Click+=delegate{
   tracking.Expire(clock.ElapsedMilliseconds);tracking.End();ShowTracking();
   using(var view=new TrailWindow(tracking.History))view.ShowDialog();
   tracking.Reset();ShowTracking();
  };
  menu.Add("结束并清空本次轨迹",null,delegate{tracking.Reset();ShowTracking();});
  menu.Add(new ToolStripSeparator());
 }
 void ShowTracking(){
  viewTrail.Text=tracking.Active?"查看轨迹并结束跟踪 · "+tracking.History.Items.Count+" 稿":"修改轨迹与纠错记忆";
 }
 string OnTracked(IntPtr w,string[] pair){
  if(!tracking.Active)return "";
  string msg=tracking.Record(w,pair,clock.ElapsedMilliseconds);
  ShowTracking();return msg==""?"":" · "+msg;
 }
}
