using System;
class AutoCheck {
 static void Assert(bool ok){if(!ok)throw new Exception("failed");}
 static void Main(){
  var gate=new IdleGate();
  var p=new[]{"左肺结节","右肺结节"};
  Assert(!gate.Accept(p,0));Assert(!gate.Accept(p,900));
  Assert(gate.Ready(1499)==null && gate.Ready(1500)[1]==p[1]);
  p[1]="左肺结节";
  Assert(!gate.Accept(p,1200));Assert(!gate.Accept(p,2600));Assert(gate.Accept(p,2800));
  Assert(!gate.Accept(p,6000));Assert(gate.LastHandled()[1]==p[1]);
  p[0]="补充";Assert(!gate.Accept(p,6100));Assert(gate.Accept(p,7700));
  gate.Reset();Assert(gate.LastHandled()==null);Assert(!gate.Accept(p,8000));Assert(gate.Accept(p,9600));
  gate.Handled(p);Assert(!gate.Accept(p,12000));
  Assert(gate.Ready(15000)==null);
  var r=new LocalRules(System.IO.Path.Combine(System.IO.Path.GetTempPath(),Guid.NewGuid().ToString()));int n;
  Assert(r.Check("左肺结节","右肺结节",out n).Count==1&&n==1);
  Assert(r.Check("左肺结节","左肺结节",out n).Count==0&&n==1);
  Assert(r.Check("左肺结节及右肺结节","右肺结节",out n).Count==0&&n==0);
  Assert(r.Check("左侧胸腔积液","右胸腔积液",out n).Count==1);
  Assert(r.Check("未见左肾结石","右肾结石",out n).Count==0);
  var merged=LocalRules.Merge("左肾结石,自定义词");
  Assert(!merged.Contains("右肾结石") && LocalRules.Merge(merged)==merged);
  foreach(var pair in LocalRules.Parse(LocalRules.Defaults))
   Assert(r.Check(pair[0],pair[1],out n).Count==1);
  string status;
  var issues=ReviewCore.Check(r,"腰椎形态正常。","L2/3椎间盘突出。",out status);
  Assert(status.Contains("识别") && issues.Exists(x=>x.Contains("L2/3")));
  issues=ReviewCore.Check(r,"腰2-3椎间盘突出。","L2/3椎间盘突出。",out status);
  Assert(issues.Count==0 && status.Contains("识别"));
  issues=ReviewCore.Check(r,"左肺结节。","右肺结节。",out status);
  Assert(issues.Count==1 && issues[0].Contains("侧别"));
  issues=ReviewCore.Check(r,new string('甲',40001),"对照。",out status);
  Assert(issues.Exists(x=>x.Contains("核心未完成")));
  Console.WriteLine("Idle, word pairs and desktop engine checks passed");
 }
}
