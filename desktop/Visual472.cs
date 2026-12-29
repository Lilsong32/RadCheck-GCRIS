using System.IO;
using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Windows.Forms;
using System.Linq;
using System.Collections.Generic;

static class Ink472 {
 internal static readonly Color Navy=Color.FromArgb(20,43,60),Text=Color.FromArgb(30,54,71),Dim=Color.FromArgb(79,103,120),
  Teal=Color.FromArgb(0,113,110),Paper=Color.FromArgb(241,246,249),Line=Color.FromArgb(215,226,232);
 internal static Font F(float size,bool bold=false){return new Font("Microsoft YaHei UI",size,bold?FontStyle.Bold:FontStyle.Regular,GraphicsUnit.Pixel);}
 internal static GraphicsPath Rounded(Rectangle r,int radius){
  var p=new GraphicsPath();int d=radius*2;
  p.AddArc(r.X,r.Y,d,d,180,90);p.AddArc(r.Right-d,r.Y,d,d,270,90);
  p.AddArc(r.Right-d,r.Bottom-d,d,d,0,90);p.AddArc(r.X,r.Bottom-d,d,d,90,90);p.CloseFigure();return p;
 }
 internal static void Draw(Graphics g,Rectangle rect,string text,Color color,int size,bool bold=false,bool wrap=false,bool right=false){
  using(var f=F(size,bold)){
   var flags=TextFormatFlags.NoPrefix|TextFormatFlags.NoPadding|TextFormatFlags.EndEllipsis;
   flags|=wrap?TextFormatFlags.WordBreak|TextFormatFlags.TextBoxControl:TextFormatFlags.VerticalCenter|TextFormatFlags.SingleLine;
   if(right)flags|=TextFormatFlags.Right;
   TextRenderer.DrawText(g,text,f,rect,color,flags);
  }
 }
}
sealed class ReadNotice472:Control {
 string title="",detail="",meta="",foot="";
 bool linked,hover;int kind;
 internal event Action Dismiss,Open;
 internal ReadNotice472(){
  DoubleBuffered=true;BackColor=Color.White;Dock=DockStyle.Fill;TabStop=false;
  SetStyle(ControlStyles.Selectable,false);
  AccessibleRole=AccessibleRole.Alert;
 }
 internal int Prepare(string msg,bool warn,string[] pair,string saved,int width){
  linked=pair!=null;
  bool failed=msg.StartsWith("质控未完成"),review=msg.StartsWith("请核对 ");
  kind=failed?2:warn?1:0;
  int sep=msg.IndexOf('\n');
  title=failed?"质控未完成":review?(sep<0?msg:msg.Substring(0,sep)):linked&&!warn?"规则核对完成":warn?"读取提示":"报告读取";
  detail=failed?msg.Substring("质控未完成".Length).TrimStart(' ','·'):review&&sep>=0?msg.Substring(sep+1):msg;
  meta=linked?"所见 "+pair[0].Length+" 字    诊断 "+pair[1].Length+" 字":"";
  foot=saved??"";
  if(foot.StartsWith("已存在"))foot=foot.Replace("已存在，未重复记录","已留稿 · 未重复记录");
  if(foot.StartsWith("重试核对"))foot="重试核对 · 沿用上次留稿状态";
  AccessibleName=title+" "+detail+" "+meta+" "+foot;
  hover=false;Cursor=linked?Cursors.Hand:Cursors.Default;
  int h;
  using(var f=Ink472.F(15))h=TextRenderer.MeasureText(detail,f,new Size(width-46,1200),TextFormatFlags.NoPrefix|TextFormatFlags.WordBreak|TextFormatFlags.NoPadding).Height;
  Invalidate();
  return 56+Math.Max(26,Math.Min(h+6,148))+(linked?45:6);
 }
 protected override void OnMouseMove(MouseEventArgs e){
  bool over=e.X>=Width-40&&e.Y<=42;
  if(over!=hover){hover=over;Cursor=linked||hover?Cursors.Hand:Cursors.Default;Invalidate();}
 }
 protected override void OnMouseLeave(EventArgs e){hover=false;Invalidate();base.OnMouseLeave(e);}
 protected override void OnMouseUp(MouseEventArgs e){
  if(e.Button!=MouseButtons.Left)return;
  if(!linked||e.X>=Width-40&&e.Y<=42){if(Dismiss!=null)Dismiss();}
  else if(Open!=null)Open();
 }
 protected override void OnPaint(PaintEventArgs e){
  var g=e.Graphics;g.SmoothingMode=SmoothingMode.AntiAlias;
  var accent=kind==2?Color.FromArgb(176,55,55):kind==1?Color.FromArgb(157,83,0):Ink472.Teal;
  var tint=kind==2?Color.FromArgb(255,237,236):kind==1?Color.FromArgb(255,243,220):Color.FromArgb(223,246,242);
  using(var p=Ink472.Rounded(new Rectangle(0,0,Width-1,Height-1),12))
  using(var pen=new Pen(Color.FromArgb(175,193,203)))g.DrawPath(pen,p);
  using(var b=new SolidBrush(tint))g.FillEllipse(b,16,12,26,26);
  using(var pen=new Pen(accent,2.2f)){
   if(kind==0)g.DrawLines(pen,new[]{new Point(22,25),new Point(27,30),new Point(36,20)});
   else{g.DrawLine(pen,29,18,29,27);g.DrawEllipse(pen,28,30,2,2);}
  }
  Ink472.Draw(g,new Rectangle(50,6,162,36),title,accent,17,true);
  Ink472.Draw(g,new Rectangle(205,7,Width-249,36),meta,Ink472.Dim,13,false,false,true);
  using(var pen=new Pen(hover?Ink472.Text:Color.FromArgb(130,148,162),1.6f)){
   g.DrawLine(pen,Width-27,20,Width-17,30);g.DrawLine(pen,Width-17,20,Width-27,30);
  }
  int bottom=Height-(linked?43:4);
  Ink472.Draw(g,new Rectangle(20,47,Width-42,bottom-48),detail,Ink472.Text,15,false,true);
  if(!linked)return;
  using(var p=new Pen(Ink472.Line))g.DrawLine(p,20,bottom,Width-20,bottom);
  Ink472.Draw(g,new Rectangle(20,bottom,Width-152,40),foot,foot.Contains("失败")||foot.Contains("未保存")?Color.Firebrick:Ink472.Dim,13);
  Ink472.Draw(g,new Rectangle(Width-132,bottom,110,40),"打开助手   →",Ink472.Teal,14,true,false,true);
 }
}

sealed class Rail472:Button {
 internal bool Active;
 internal int IconId;
 internal Rail472(){FlatStyle=FlatStyle.Flat;FlatAppearance.BorderSize=0;Height=42;Dock=DockStyle.Top;Cursor=Cursors.Hand;DoubleBuffered=true;}
 protected override void OnPaint(PaintEventArgs e){
  var g=e.Graphics;g.SmoothingMode=SmoothingMode.AntiAlias;
  var over=ClientRectangle.Contains(PointToClient(Cursor.Position));
  g.Clear(Active?Color.FromArgb(23,85,94):over?Color.FromArgb(33,65,81):Ink472.Navy);
  var fg=Active?Color.White:Color.FromArgb(212,226,236);
  if(Active)using(var b=new SolidBrush(Color.FromArgb(76,217,189)))g.FillRectangle(b,0,6,4,Height-12);
  using(var p=new Pen(Active?Color.FromArgb(116,238,215):Color.FromArgb(148,181,201),1.6f)){
   g.TranslateTransform(21,(Height-18)/2);
   switch(IconId){
    case 0:g.DrawRectangle(p,2,1,13,16);g.DrawLines(p,new[]{new Point(5,9),new Point(8,12),new Point(13,6)});break;
    case 1:g.DrawLine(p,9,0,9,8);g.DrawEllipse(p,0,6,7,11);g.DrawEllipse(p,11,6,7,11);break;
    case 2:g.DrawRectangle(p,0,2,7,14);g.DrawRectangle(p,11,2,7,14);break;
    case 3:g.DrawRectangle(p,1,1,16,16);for(int i=5;i<=14;i+=4)g.DrawLine(p,i,1,i,6);break;
    case 4:g.DrawRectangle(p,1,2,16,12);g.DrawLine(p,4,6,14,6);g.DrawLine(p,4,10,10,10);g.DrawLine(p,4,14,4,18);break;
    case 5:g.DrawRectangle(p,2,1,14,16);for(int i=5;i<15;i+=4)g.DrawLine(p,5,i,13,i);break;
    case 6:g.DrawEllipse(p,0,0,12,12);g.DrawLine(p,11,11,17,17);break;
    case 7:g.DrawEllipse(p,1,1,16,16);g.DrawLine(p,9,4,9,9);g.DrawLine(p,9,9,13,11);break;
    case 8:g.DrawRectangle(p,1,2,16,5);g.DrawRectangle(p,2,7,14,10);g.DrawLine(p,7,10,11,10);break;
    default:for(int i=0;i<4;i++)g.DrawLine(p,2+4*i,16,2+4*i,new[]{9,4,7,1}[i]);break;
   }
   g.ResetTransform();
  }
  Ink472.Draw(g,new Rectangle(53,0,Width-56,Height),Text,fg,15,Active);
  if(Focused&&ShowFocusCues)ControlPaint.DrawFocusRectangle(g,new Rectangle(5,2,Width-9,Height-4),fg,Ink472.Navy);
 }
}
partial class Desk {
 readonly Label pageName472=new Label(),amountF472=new Label(),amountD472=new Label();
 readonly Label review472=new Label();
 readonly List<Rail472> rail472=new List<Rail472>();
 static Label Caption472(string text,int size,Color color,int height,bool bold=false){
  return new Label{Text=text,Dock=DockStyle.Top,Height=height,Font=Ink472.F(size,bold),TextAlign=ContentAlignment.MiddleLeft,ForeColor=color,Padding=new Padding(20,0,0,0)};
 }
 void BuildFrame472(bool captured){
  BackColor=Ink472.Paper;
  var rail=new Panel{Width=175,Dock=DockStyle.Left,BackColor=Ink472.Navy,AutoScroll=true};
  var items=new List<Control>();
  items.Add(Caption472("RadCheck",24,Color.White,49,true));
  items.Add(Caption472("GCRIS   /   4.8.2",13,Color.FromArgb(122,213,200),22));
  for(int i=0;i<tabs.TabCount;i++){
   int ix=i;
   if(i==0||i==4||i==8)items.Add(Caption472(i==0?"报告工作区":i==4?"资料与查询":"本机学习",12,Color.FromArgb(153,180,198),38));
   var nav=new Rail472{Text=tabs.TabPages[i].Text,IconId=i,TabIndex=i};
   nav.Click+=delegate{tabs.SelectedIndex=ix;};rail472.Add(nav);items.Add(nav);
  }
  for(int i=items.Count-1;i>=0;i--)rail.Controls.Add(items[i]);
  var top=new Panel{Height=68,Dock=DockStyle.Top,BackColor=Color.White,Padding=new Padding(23,0,22,0)};
  pageName472.Dock=DockStyle.Left;pageName472.Width=184;pageName472.TextAlign=ContentAlignment.MiddleLeft;
  pageName472.Font=Ink472.F(21,true);pageName472.ForeColor=Ink472.Text;
  var info=Caption472((captured?"检查快照  "+DateTime.Now.ToString("HH:mm:ss"):"手动工作区")+"    ·    切换患者请关闭重开    ·    不回写 GCRIS",14,Ink472.Dim,40);
  info.Dock=DockStyle.Fill;info.TextAlign=ContentAlignment.MiddleRight;
  top.Controls.Add(info);top.Controls.Add(pageName472);
  tabs.Appearance=TabAppearance.FlatButtons;tabs.ItemSize=new Size(1,1);tabs.SizeMode=TabSizeMode.Fixed;tabs.TabStop=false;
  var content=new Panel{Dock=DockStyle.Fill,Padding=new Padding(12,11,12,13)};
  tabs.Resize+=delegate{
   var oldRegion=tabs.Region;
   tabs.Region=new Region(new Rectangle(3,4,Math.Max(1,tabs.Width-6),Math.Max(1,tabs.Height-7)));
   if(oldRegion!=null)oldRegion.Dispose();
  };
  content.Controls.Add(tabs);
  var main=new Panel{Dock=DockStyle.Fill};
  main.Controls.Add(content);main.Controls.Add(top);Controls.Add(main);Controls.Add(rail);
  Action sync=delegate{
   int ix=tabs.SelectedIndex;if(ix<0)return;
   pageName472.Text=tabs.TabPages[ix].Text;
   foreach(var n in rail472){n.Active=n.IconId==ix;n.Invalidate();}
  };
  tabs.SelectedIndexChanged+=delegate{sync();};sync();
 }
 static Control Area472(string title,TextBox box,Label count,bool output){
  var block=new Panel{Dock=DockStyle.Fill,BackColor=Color.White,Margin=new Padding(6),Padding=new Padding(16,0,16,15)};
  var titleRow=new Panel{Dock=DockStyle.Top,Height=49};
  var heading=Caption472(title,16,Ink472.Text,35,true);heading.Dock=DockStyle.Left;heading.Padding=Padding.Empty;heading.Width=100;
  count.TextAlign=ContentAlignment.MiddleRight;count.Dock=DockStyle.Fill;count.ForeColor=Ink472.Dim;count.Font=Ink472.F(13);
  titleRow.Controls.Add(count);titleRow.Controls.Add(heading);
  var surface=new Panel{Dock=DockStyle.Fill,BackColor=output?Color.White:Color.FromArgb(247,250,252),Padding=new Padding(11)};
  box.BorderStyle=BorderStyle.None;box.BackColor=surface.BackColor;box.ForeColor=Ink472.Text;box.Font=Ink472.F(16);
  box.AccessibleName=title;surface.Click+=delegate{box.Focus();};
  surface.Controls.Add(box);
  if(!output){
   surface.Paint+=delegate(object sender,PaintEventArgs e){using(var pen=new Pen(box.Focused?Ink472.Teal:Ink472.Line))e.Graphics.DrawRectangle(pen,0,0,surface.Width-1,surface.Height-1);};
   box.Enter+=delegate{surface.Invalidate();};box.Leave+=delegate{surface.Invalidate();};
   Action update=()=>count.Text=box.TextLength+" 字";box.TextChanged+=delegate{update();};update();
  }
  block.Controls.Add(surface);block.Controls.Add(titleRow);return block;
 }
 void ReportPage472(){
  var tab=new TabPage("报告核对"){BackColor=Ink472.Paper,Padding=Padding.Empty};
  tabs.TabPages.Add(tab);
  var grid=new TableLayoutPanel{ColumnCount=2,RowCount=3,Dock=DockStyle.Fill,Padding=Padding.Empty};
  grid.ColumnStyles.Add(new ColumnStyle(SizeType.Percent,59));grid.ColumnStyles.Add(new ColumnStyle(SizeType.Percent,41));
  grid.RowStyles.Add(new RowStyle(SizeType.Percent,60));grid.RowStyles.Add(new RowStyle(SizeType.Percent,40));grid.RowStyles.Add(new RowStyle(SizeType.Absolute,61));
  grid.Controls.Add(Area472("影像所见",x,amountF472,false),0,0);
  grid.Controls.Add(Area472("诊断意见",y,amountD472,false),0,1);
  var output=Area472("核对结果",result,review472,true);grid.Controls.Add(output,1,0);grid.SetRowSpan(output,2);
  EventHandler updateStatus=delegate{
   bool blank=x.Text.Trim()==""||y.Text.Trim()=="";
   bool error=result.Text.Contains("未完成")||result.Text.Contains("失败")||result.Text.Contains("不可用");
   review472.Text=blank?"等待两栏":result.TextLength==0?"待核对":error?"未完成":"请人工复核";
   review472.ForeColor=error?Color.Firebrick:Ink472.Teal;
   result.ForeColor=error?Color.FromArgb(134,51,48):Ink472.Text;
  };
  result.TextChanged+=updateStatus;x.TextChanged+=updateStatus;y.TextChanged+=updateStatus;
  var actions=Bar(B("重新核对",RefreshAll),B("误报反馈",()=>{Feedback47.Show();RefreshAll();}),B("整理空格",()=>{x.Text=Tools.Clean(x.Text);y.Text=Tools.Clean(y.Text);RefreshAll();}),B("编辑个人词库",()=>{new LocalRules(Path.Combine(dir,"Lab168")).Edit(this);RefreshAll();}),B("清空本次",()=>{x.Clear();y.Clear();old.Clear();RefreshAll();}));
  actions.Padding=new Padding(0,6,0,0);
  foreach(Button b in actions.Controls){
   b.Margin=new Padding(3,1,6,1);b.Cursor=Cursors.Hand;b.Height=38;
   if(b.Text!="重新核对"){b.BackColor=Color.White;b.ForeColor=b.Text=="清空本次"?Color.FromArgb(163,59,52):Ink472.Text;b.FlatAppearance.BorderSize=1;b.FlatAppearance.BorderColor=Ink472.Line;}
  }
  grid.Controls.Add(actions,0,2);grid.SetColumnSpan(actions,2);tab.Controls.Add(grid);
 }
}