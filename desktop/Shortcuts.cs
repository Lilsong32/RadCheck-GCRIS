using System;
using System.IO;
using System.Drawing;
using System.Windows.Forms;
using System.Collections.Generic;
class Shortcuts:Form {
 public static readonly int[] Ids={18,8,6,7,9};
 static readonly string[] Names={"检查两栏","备用检查","绑定所见","绑定诊断","标记错误"};
 static string FileName {get{return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"RadCheck","shortcuts.txt");}}
 public static Keys[] Defaults(){
  var a=new Keys[19];Keys m=Keys.Control|Keys.Alt;
  a[9]=m|Keys.M;a[18]=m|Keys.Q;a[8]=m|Keys.D3;a[6]=m|Keys.D1;a[7]=m|Keys.D2;return a;
 }
 public static string NameOf(Keys k){return new KeysConverter().ConvertToInvariantString(k);}
 public static uint Mods(Keys k){return 0x4000u|((k&Keys.Control)!=0?2u:0u)|((k&Keys.Alt)!=0?1u:0u)|((k&Keys.Shift)!=0?4u:0u);}
 public static bool Valid(Keys k){
  Keys c=k&Keys.KeyCode;
  if((k&~(Keys.KeyCode|Keys.Control|Keys.Alt|Keys.Shift))!=0)return false;
  if(c>=Keys.F1&&c<=Keys.F24)return c!=Keys.F12&&k!=(Keys.Alt|Keys.F4);
  return (k&(Keys.Control|Keys.Alt))!=0&&((c>=Keys.A&&c<=Keys.Z)||(c>=Keys.D0&&c<=Keys.D9)||(c>=Keys.NumPad0&&c<=Keys.NumPad9)||c==Keys.Space);
 }
 public static Keys[] LoadKeys(){
  try{
   return Parse(File.ReadAllLines(FileName));
  }catch{return Defaults();}
 }
 internal static Keys[] Parse(string[] lines){
  try{var a=Defaults();var seen=new HashSet<Keys>();
   for(int i=0;i<Ids.Length;i++){if(i==4&&lines.Length==4){
     foreach(Keys c in new[]{Keys.M,Keys.J,Keys.K,Keys.U,Keys.Y}){
      var choice=Keys.Control|Keys.Alt|c;
      if(!seen.Contains(choice)){a[9]=choice;break;}
     }
     break;
    }
    var k=(Keys)int.Parse(lines[i]);if(!Valid(k)||!seen.Add(k))return Defaults();a[Ids[i]]=k;}return a;
  }catch{return Defaults();}
 }
 public Keys[] Values;
 TextBox[] boxes=new TextBox[Ids.Length];
 Label hint=new Label();
 public Func<Keys,bool> Available;
 void UpdateBoxes(){for(int i=0;i<Ids.Length;i++)boxes[i].Text=NameOf(Values[Ids[i]]);}
 public Shortcuts(Keys[] current){
  Values=(Keys[])current.Clone();Text="RadCheck  ·  快捷键设置";Font=new Font("Microsoft YaHei UI",10);
  StartPosition=FormStartPosition.CenterScreen;FormBorderStyle=FormBorderStyle.FixedDialog;
  MaximizeBox=MinimizeBox=false;ClientSize=new Size(455,392);BackColor=Color.White;
  Controls.Add(new Label{Text="点击输入框，直接按下想用的组合键。",Left=24,Top=18,Width=405,Height=26});
  for(int i=0;i<Ids.Length;i++){
   Controls.Add(new Label{Text=Names[i],Left=24,Top=61+i*42,Width=120,Height=26});
   boxes[i]=new TextBox{Left=155,Top=58+i*42,Width=270,ReadOnly=true,BackColor=Color.White,ShortcutsEnabled=false};
   Controls.Add(boxes[i]);
  }
  hint.SetBounds(24,277,410,48);hint.ForeColor=Color.Teal;hint.Text="建议用 Ctrl + Alt + 字母或数字，避开 GCRIS 已有快捷键。";Controls.Add(hint);
  var reset=new Button{Text="恢复默认"};var save=new Button{Text="保存"};var cancel=new Button{Text="取消",DialogResult=DialogResult.Cancel};
  reset.SetBounds(24,335,110,36);save.SetBounds(228,335,94,36);cancel.SetBounds(332,335,94,36);
  Controls.AddRange(new Control[]{reset,save,cancel});CancelButton=cancel;
  reset.Click+=delegate{Values=Defaults();UpdateBoxes();hint.Text="点击保存后生效。";};
  save.Click+=delegate{
   var seen=new HashSet<Keys>();var lines=new List<string>();
   foreach(int id in Ids){
    var k=Values[id];
    if(!seen.Add(k)){hint.Text="快捷键重复，请改用不同组合。";return;}
    if(!Available(k)){hint.Text=NameOf(k)+" 已被占用，请更换。";return;}
    lines.Add(((int)k).ToString());
   }
   try{Directory.CreateDirectory(Path.GetDirectoryName(FileName));File.WriteAllLines(FileName,lines);DialogResult=DialogResult.OK;}
   catch{hint.Text="无法保存个人设置，原快捷键仍然有效。";}
  };
  KeyPreview=true;
  KeyDown+=delegate(object sender,KeyEventArgs ev){
   if(!Valid(ev.KeyData))return;
   for(int i=0;i<Ids.Length;i++)if(boxes[i].Focused){Values[Ids[i]]=ev.KeyData;UpdateBoxes();hint.Text="保存后立即生效，重启后保留。";ev.SuppressKeyPress=true;break;}
  };
  UpdateBoxes();
 }
 protected override bool ProcessCmdKey(ref Message msg,Keys k){
  for(int i=0;i<Ids.Length;i++)if(boxes[i].Focused){
   var c=k&Keys.KeyCode;
   if(c==Keys.Tab||c==Keys.Escape||c==Keys.Enter||k==(Keys.Alt|Keys.F4))break;
   if(c==Keys.ControlKey||c==Keys.ShiftKey||c==Keys.Menu)return true;
   if(!Valid(k)){hint.Text="请按住 Ctrl 或 Alt，再按字母、数字或空格。";return true;}
   Values[Ids[i]]=k;UpdateBoxes();hint.Text="保存后立即生效，重启后保留。";return true;
  }
  return base.ProcessCmdKey(ref msg,k);
 }
}
