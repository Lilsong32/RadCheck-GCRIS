using System;
class Verify{
 static int n;
 static void Check(bool b){if(!b)throw new Exception("case "+n);n++;}
 static void Main(){
 string[] samples={"10mm","11mm","20mm","21mm","30mm","31mm","40mm","41mm","50mm","51mm","70mm","71mm","2.8×3.6cm"};
 string[] bands={"T1a","T1b","T1b","T1c","T1c","T2a","T2a","T2b","T2b","T3","T3","T4","T2a"};
 for(int i=0;i<samples.Length;i++)Check(Tools.SizeBand(samples[i]).EndsWith(bands[i]));
 Check(Tools.Evidence("肺癌术后。未见淋巴结转移。","").Contains("未见淋巴结转移"));
 Check(Tools.Evidence("肺癌术后。","").Contains("治疗或复发"));
 Check(Tools.Diff("甲。乙。","丙。乙。").IndexOf("乙")<0);
 Check(Tools.Calc(3,2,4,30).Contains("30"));
 Check(Tools.Calc(0,10,8,0).Contains("-20"));
 Check(Tools.Clean("测试   。")=="测试。");
 Console.WriteLine("PASS "+n);
 }}
