using System;
using System.Linq;
using System.Collections.Generic;
using System.Drawing;
using System.Windows.Forms;

sealed partial class ReviewWindow {
 readonly ListView changes=new ListView();
 readonly Label count44=new Label();
 readonly Button accumulate=new Button(),undo44=new Button();
 readonly TabPage language=new TabPage("   用词变化   "){BackColor=Color.White};
 Dictionary<string,string[]> pending;
 Profile44.Stats snapshot;
 bool fromTrail;
 void InitWording(){
  tabs.TabPages.Add(language);
  Place(language,count44,16,7,1000,35);count44.ForeColor=teal;count44.TextAlign=ContentAlignment.MiddleLeft;
  Place(language,changes,16,45,1007,261);
  changes.View=View.Details;changes.FullRowSelect=true;changes.GridLines=false;changes.MultiSelect=false;
  changes.HeaderStyle=ColumnHeaderStyle.Nonclickable;
  foreach(var h in new[]{"栏位","修改前","修改后","本批覆盖","本机累计"})changes.Columns.Add(h);
  int[] widths={105,268,268,153,160};
  for(int i=0;i<widths.Length;i++)changes.Columns[i].Width=widths[i];
  var tip=Place(language,new Label{Text="同栏同句只改一处固定用语时计入，每对稿件同一方向只计一次。\r\n本批和累计可能重叠。用词变化仅用于统计，不产生纠错提醒。",TextAlign=ContentAlignment.MiddleLeft},16,316,675,73);
  tip.ForeColor=ink;
  ActionButton(accumulate,"累积本批",696,329,148,Accumulate);
  ActionButton(undo44,"撤销上批",858,329,164,Undo44);
  language.Controls.Add(accumulate);language.Controls.Add(undo44);
  ResetWording();
 }
 void ResetWording(){
  changes.Items.Clear();pending=null;snapshot=null;
  count44.Text="";accumulate.Enabled=undo44.Enabled=false;
 }
 void RenderWording(){
  ResetWording();
  if(loading||tabs.SelectedTab!=language)return;
  try{
   long mb=Memory44.Available();
   if(!Memory44.CanAnalyze(mb)){
    count44.Text="可用内存不足 1 GiB 或无法获取，已暂停用词分析。原稿和已存统计不变。";
    status.Text="请稍后重新进入用词变化页。离线规则继续运行。";return;
   }
   var pairs=batch.Count>0?batch.ToArray():current!=null?new[]{current}:new ReviewPair[0];
   pending=Style44.Analyze(pairs);
   var counts=Style44.Count(pending.Values);
   snapshot=demo?new Profile44.Stats():Profile44.Current.Snapshot();
   int fresh=pending.Keys.Except(snapshot.Seen).Count();
   var source=demo?"合成示例":fromTrail?"停笔轨迹 · 待核实":batch.Count>0?"导入整批":"当前对照";
   count44.Text=source+"   /   "+pairs.Length+" 对稿件     有用词变化 "+pending.Count+" 对     "+(demo?"仅预览":("未累积 "+fresh+" 对     本机累计 "+snapshot.Seen.Count+" 对"))+"     可用内存 "+mb+" MiB";
   changes.BeginUpdate();
   try{
    foreach(var key in counts.Keys.Union(snapshot.Totals.Keys).OrderByDescending(k=>counts.ContainsKey(k)?counts[k]:0)
       .ThenByDescending(k=>snapshot.Totals.ContainsKey(k)?snapshot.Totals[k]:0).ThenBy(k=>k)){
     int n,t;counts.TryGetValue(key,out n);snapshot.Totals.TryGetValue(key,out t);
     var item=changes.Items.Add(new ListViewItem(key.Split('|').Concat(new[]{n.ToString(),demo?"—":t.ToString()}).ToArray()));
     if(n>0)item.ForeColor=teal;
    }
   }finally{changes.EndUpdate();}
   accumulate.Enabled=!demo&&fresh>0;
   undo44.Enabled=!demo&&snapshot.Added>0;
   status.Text=demo?"示例仅预览，未读取或写入个人用词统计。":pairs.Length==0?"当前展示本机累计。请先在「对照原文」填写两版并点「查看差异」，或导入双版本表。":
    fresh==0?"本批暂无新的固定用语改写。纯调序、已有记录和配对不清的句子不重复计入。":"确认同一次审核且由本人修改后，才可累积。仅存用语统计与去重指纹，可撤销最近一批。";
  }catch{
   ResetWording();status.Text="本机用词统计暂不可用。请检查 Windows 账号及文件权限，未覆盖已有数据。";
  }
 }
 void Accumulate(){
  if(demo||pending==null||!accumulate.Enabled||tabs.SelectedTab!=language)return;
  if(MessageBox.Show(this,(fromTrail?"停笔稿不代表审核成功，请先在原系统核实版本。\n":"")+
   "确认本批每对均对应同一报告及审核轮次，且修改由本人完成、终稿已审核？\n仅在本机保存用词计数和两版去重指纹，不生成纠错规则。",
   "累积本批用词",MessageBoxButtons.YesNo,MessageBoxIcon.Question,MessageBoxDefaultButton.Button2)!=DialogResult.Yes)return;
  if(!Memory44.CanAnalyze(Memory44.Available())){RenderWording();return;}
  int n=Profile44.Current.Add(pending);RenderWording();
  if(snapshot!=null)status.Text="已累积 "+n+" 对。统计与个人纠错记忆各自独立。";
 }
 void Undo44(){
  if(demo||snapshot==null||!undo44.Enabled||tabs.SelectedTab!=language)return;
  if(MessageBox.Show(this,"撤销上次累积的 "+snapshot.Added+" 对用词统计？不会改动报告库或纠错记忆。","撤销上批",MessageBoxButtons.YesNo,
   MessageBoxIcon.Question,MessageBoxDefaultButton.Button2)!=DialogResult.Yes)return;
  bool ok=Profile44.Current.Undo(snapshot);RenderWording();
  if(snapshot!=null)status.Text=ok?"已撤销上批统计。":"本机统计已变化，已刷新，请重新核对。";
 }
 public void LoadTrail(Revision first,Revision last){
  ClearAll();fromTrail=true;
  Fill(new ReviewPair(new[]{first.A,first.B,last.A,last.B,"",""}));
  summary.Text="来自本次停笔轨迹  ·  第 "+first.Index+" 稿 → 第 "+last.Index+" 稿。未核实同一检查、提交版本或审核状态，请核对后再使用。";
  Compare();
 }
}
