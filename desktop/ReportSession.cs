using System;
using System.Windows.Forms;
using System.Diagnostics;
class ReportSession {
 public readonly Trail History=new Trail();
 public bool Active{get;private set;}
 long started;
 IntPtr source;
 public void Reset(){History.Clear();Active=false;source=IntPtr.Zero;}
 public void Arm(long now){Reset();Active=true;started=now;}
 public void End(){Active=false;source=IntPtr.Zero;}
 public bool Expire(long now){
  if((Active||History.Last!=null)&&now-started>=600000){Reset();return true;}return false;
 }
 public string Record(IntPtr window,string[] pair,long now){
  if(Expire(now)||!Active)return "";
  var last=History.Last;
  if(pair==null||pair.Length!=2||window==IntPtr.Zero||(source!=IntPtr.Zero&&source!=window)
     ||(last!=null&&((Trail.Trim(last.A)!=Trail.Trim(pair[0])&&Trail.Trim(last.B)!=Trail.Trim(pair[1]))
     ||!Trail.CloseText(last.A,pair[0])||!Trail.CloseText(last.B,pair[1])))){
   Reset();return "跟踪已清空，报告上下文变化";
  }
  source=window;History.Take(pair[0],pair[1]);
  if(History.Last==null){Reset();return "不符合跟踪条件，已停止";}
  return "跟踪 "+History.Items.Count+" 稿";
 }
}
