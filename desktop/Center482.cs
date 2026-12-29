using System;
using System.IO;
using System.Text;
using System.Windows.Forms;
using System.Drawing;
using System.Linq;
using System.Collections.Generic;

sealed class Center482:Form {
 readonly CorrectionStore482 store;
 readonly ListBox history=new ListBox{BorderStyle=BorderStyle.None,IntegralHeight=false};
 readonly Label head=new Label(),meta=new Label(),status=new Label(),total=new Label();
 readonly TextBox context=new TextBox(),after=new TextBox(),qc=new TextBox();
 readonly ComboBox kind=new ComboBox{DropDownStyle=ComboBoxStyle.DropDownList};
 readonly ComboBox category=new ComboBox{DropDownStyle=ComboBoxStyle.DropDownList};
 readonly Button confirm=new Button(),remove=new Button(),discard=new Button(),export=new Button();
 KeyValuePair<string,Correction482>[] rows;
 int skipped;
 void Put(Control c,int x,int y,int width,int height,string label){
  c.SetBounds(x,y,width,height);c.Text=label;Controls.Add(c);
 }
 void Title(int y,string caption){
  Put(new Label{ForeColor=Ink472.Dim},306,y,510,24,caption);
 }
 void Area(TextBox box,int y,int h){
  box.Multiline=true;box.ReadOnly=true;box.BorderStyle=BorderStyle.None;
  box.BackColor=Color.White;box.ScrollBars=ScrollBars.Vertical;box.ForeColor=Ink472.Text;
  Put(box,306,y,540,h,"");
 }
 void ActionButton(Button b,int x,int y,int width,string label,bool primary){
  b.FlatStyle=FlatStyle.Flat;b.FlatAppearance.BorderSize=0;b.Cursor=Cursors.Hand;
  b.BackColor=primary?Ink472.Teal:Color.White;b.ForeColor=primary?Color.White:Ink472.Teal;
  Put(b,x,y,width,38,label);
 }
 internal Center482(CorrectionStore482 source){
  store=source;Text="RadCheck GCRIS 4.8.2  ·  纠错标记中心";
  StartPosition=FormStartPosition.CenterScreen;AutoScaleMode=AutoScaleMode.Dpi;
  Font=new Font("Microsoft YaHei UI",10f);ClientSize=new Size(870,572);
  FormBorderStyle=FormBorderStyle.FixedDialog;MaximizeBox=false;MinimizeBox=false;
  ForeColor=Ink472.Text;BackColor=Ink472.Paper;
  Put(new Label{BackColor=Ink472.Navy,ForeColor=Color.White,TextAlign=ContentAlignment.MiddleLeft,
   Font=new Font(Font.FontFamily,13f,FontStyle.Bold)},0,0,870,60,"    纠错标记中心     /     本机记录");
  Put(total,18,78,275,28,"");
  Put(history,18,108,266,340,"");
  ActionButton(export,18,466,266,"导出近 7 天汇总",true);
  Put(new Label{ForeColor=Ink472.Dim},18,514,270,54,"仅导出日期、固定类别和计数。\n删除标记不影响原报告或留稿。");
  head.Font=new Font(Font,FontStyle.Bold);Put(head,306,78,550,25,"");
  Put(meta,306,108,312,24,"");
  Put(new Label{ForeColor=Ink472.Dim},620,108,82,24,"反馈类型");
  Put(kind,706,104,140,30,"");kind.Items.AddRange(Correction482.Kinds);
  Title(142,"原文片段    〔 〕内为标记范围");Area(context,168,66);
  Title(246,"修改候选    请核实是否为同一处修改");Area(after,271,58);
  Title(340,"标记时的核对提示    最多显示 320 字");Area(qc,366,80);
  Put(category,306,470,128,34,"");category.Items.AddRange(Correction482.Categories);
  ActionButton(confirm,444,466,128,"保存反馈",true);
  ActionButton(discard,582,466,128,"解除配对",false);
  ActionButton(remove,720,466,126,"删除标记",false);remove.ForeColor=Color.Firebrick;
  status.ForeColor=Ink472.Dim;Put(status,306,514,540,55,"");
  history.SelectedIndexChanged+=delegate{Display();};
  confirm.Click+=delegate{Change(0);};discard.Click+=delegate{Change(1);};remove.Click+=delegate{Change(2);};
  export.Click+=delegate{Export();};RefreshRows(0);
 }
 void RefreshRows(int index){
  rows=store.Load(out skipped).OrderByDescending(x=>x.Value.Time).ToArray();
  total.Text="今天 "+rows.Count(x=>x.Value.Time.Date==DateTime.Today)+" 条  ·  共 "+rows.Length+" 条"+(skipped>0?"  ·  跳过 "+skipped:"");
  history.Items.Clear();
  foreach(var item in rows){
   var r=item.Value;history.Items.Add(" "+r.Time.ToString("MM/dd HH:mm")+"   "+(r.Field==0?"所见":"诊断")+"   "+r.Category+(r.Confirmed?"  ✓":""));
  }
  history.SelectedIndex=Math.Min(index,rows.Length-1);
  export.Enabled=rows.Any(x=>x.Value.Time.Date>=DateTime.Today.AddDays(-6)&&x.Value.Time.Date<=DateTime.Today);
  Display();
 }
 void Display(){
  int i=history.SelectedIndex;
  remove.Enabled=confirm.Enabled=kind.Enabled=category.Enabled=i>=0;
  discard.Enabled=i>=0&&rows[i].Value.After!=null;
  if(i<0){
   head.Text="尚无纠错标记";meta.Text="在 GCRIS 报告框选中文字，按标记快捷键。";
   context.Text=after.Text=qc.Text=status.Text="";kind.SelectedIndex=category.SelectedIndex=-1;return;
  }
  var r=rows[i].Value;
  head.Text=(r.Field==0?"所见":"诊断")+"    ·    "+r.Time.ToString("yyyy-MM-dd   HH:mm:ss");
  meta.Text="起点 "+(r.Offset+1)+"    ·    已选 "+r.Before.Length+" 字    ·    "+(r.Confirmed?"类别已确认":"类别待确认");
  context.Text=r.Left+"〔"+r.Before+"〕"+r.Right;
  after.Text=r.After==null?"未配对，仅保留标记。":r.After==""?"〔选中文字已删除〕":r.After;
  qc.Text=r.Check.Replace("\r\n","\n").Replace("\n","\r\n");category.SelectedItem=r.Category;kind.SelectedItem=r.Kind;
  status.Text="保存会确认所选类别和反馈类型。候选有误可解除配对，标错可删除。\n不会改变报告、规则或模型。";
 }
 void Change(int action){
  int i=history.SelectedIndex;if(i<0)return;
  var item=rows[i];var r=item.Value;
  try{
   if(action==2){
    if(MessageBox.Show("删除这条本机标记？","纠错标记",MessageBoxButtons.YesNo)!=DialogResult.Yes)return;
    File.Delete(item.Key);
   }else{
    if(action==1)r.After=null;
    else{r.Kind=(string)kind.SelectedItem;r.Category=(string)category.SelectedItem;r.Confirmed=true;}
    store.Save(item.Key,r);
   }
   RefreshRows(i);
  }catch{MessageBox.Show("操作未完成，请重新打开核对。");Close();}
 }
 void Export(){
  using(var d=new SaveFileDialog{FileName="RadCheck-Feedback-"+DateTime.Today.ToString("yyyyMMdd")+".json",Filter="JSON 汇总|*.json",DefaultExt="json"}){
   if(d.ShowDialog(this)!=DialogResult.OK)return;
   try{
    if(!String.Equals(Path.GetExtension(d.FileName),".json",StringComparison.OrdinalIgnoreCase))throw new FormatException();
    File.WriteAllText(d.FileName,CorrectionStore482.Summary(rows.Select(v=>v.Value),DateTime.Today),new UTF8Encoding(false));
    status.Text="已导出含今天的近 7 天汇总，跳过不可读记录 "+skipped+" 条。\n请按单位规定核对后处理。";
   }catch{MessageBox.Show("导出失败，请使用可写目录中的 .json 文件名。");}
  }
 }
}
