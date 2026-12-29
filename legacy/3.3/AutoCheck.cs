using System;
class AutoCheck {
 static void Assert(bool ok){if(!ok)throw new Exception("failed");}
 static void Main(){
  var guard=new ScanGuard();
  int old=guard.Start(0,4000);
  Assert(!guard.Expire(3999)&&guard.Expire(4000));
  int fresh=guard.Start(4001,4000);
  Assert(fresh!=0&&!guard.Finish(old)&&guard.Finish(fresh));
  var guard2=new ScanGuard();
  for(int i=0;i<3;i++){Assert(guard2.Start(i,1)!=0);Assert(guard2.Expire(i+1));}
  Assert(guard2.Start(4,1)==0&&!guard2.Finish(1)&&guard2.Start(5,1)!=0);
  var gate=new IdleGate();
  var p=new[]{"左肺结节","右肺结节"};
  Assert(!gate.Accept(p,0));Assert(!gate.Accept(p,900));
  p[1]="左肺结节";
  Assert(!gate.Accept(p,1200));Assert(!gate.Accept(p,2600));Assert(gate.Ready(2600)==null&&gate.Ready(2800)[1]==p[1]);Assert(gate.Accept(p,2800));
  Assert(gate.Ready(6000)==null);Assert(!gate.Accept(p,6000));Assert(gate.LastHandled()[1]==p[1]);
  p[0]="补充";Assert(!gate.Accept(p,6100));Assert(gate.Accept(p,7700));
  gate.Reset();Assert(gate.LastHandled()==null);Assert(!gate.Accept(p,8000));Assert(gate.Accept(p,9600));
  gate.Handled(p);Assert(!gate.Accept(p,12000));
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
  var reviewed=new[]{"左肺微小结节","右肺微小结节","1"};
  var draft=new[]{"右肺微小结节","其他","0"};
  Assert(LocalRules.Learn("",new[]{reviewed,reviewed,draft})=="");
  Assert(LocalRules.Learn("",new[]{reviewed,reviewed,reviewed})=="左肺微小结节,右肺微小结节");
  var demo=new System.Collections.Generic.List<string[]>();
  for(int i=0;i<7;i++)demo.Add(new[]{(i<4?"边界尚清":"边界清楚")+"，"+new[]{"左肺","右肺","肝内","右肾","左肺","右肺","肝内"}[i]+"结节","建议随访"});
  demo.Add(demo[0]);
  var memory=ReviewCore.Execute<PersonalProfile>(demo,true);
  Assert(memory.records==7&&memory.impression[0].word=="建议随访");
  var votes=new System.Collections.Generic.Dictionary<string,int>();
  Assert(PersonalProfile.Rank(memory.findings,"边界","0",votes)[0].word=="边界尚清");
  votes["0边界清楚"]=1;
  Assert(PersonalProfile.Rank(memory.findings,"边界","0",votes)[0].word=="边界清楚");
  Assert(PersonalProfile.Rank(memory.impression,"边界","1",votes).Length==0);
  string status;
  Assert(ReviewCore.Check(r,"未见胸腔积液及气胸","左侧气胸",out status).Exists(x=>x.Contains("否定")));
  Assert(ReviewCore.Check(r,"未见明显异常","左肺上叶腺癌",out status).Exists(x=>x.Contains("完整")));
  var alerts=ReviewCore.Check(r,"L3/4、L4/5椎间盘突出","L2/3、L3/4、L4/5椎间盘突出",out status);
  Console.WriteLine(String.Join(" | ",alerts));
  Assert(alerts.Count==1&&alerts[0].Contains("L2/3"));
  Assert(ReviewCore.Check(r,"左肺结节","右肺结节",out status).Count==1);
  Assert(ReviewCore.Check(r,"左肺结节约1.2cm","左肺结节12mm",out status).Count==0);
  var issues=ReviewCore.Check(r,"腰椎形态正常。","L2/3椎间盘突出。",out status);
  Assert(status.Contains("识别") && issues.Exists(x=>x.Contains("L2/3")));
  issues=ReviewCore.Check(r,"腰2-3椎间盘突出。","L2/3椎间盘突出。",out status);
  Assert(issues.Count==0 && status.Contains("识别"));
  issues=ReviewCore.Check(r,new string('甲',40001),"对照。",out status);
  Assert(issues.Exists(x=>x.Contains("核心未完成")));
  Console.WriteLine("Idle, word pairs, memory and desktop engine checks passed");
 }
}
