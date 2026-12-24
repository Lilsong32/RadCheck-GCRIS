using System;
using System.IO;
using System.Text;
using System.Collections.Generic;
using System.Windows.Forms;
using System.Drawing;
class LocalRules{
 public static readonly string Defaults=@"左肾结石,右肾结石
左肾囊肿,右肾囊肿
左肾积水,右肾积水
左肾萎缩,右肾萎缩
左肾占位,右肾占位
左肾肿物,右肾肿物
左肾错构瘤,右肾错构瘤
左肾盂结石,右肾盂结石
左肾盂扩张,右肾盂扩张
左肾上腺结节,右肾上腺结节
左肾上腺腺瘤,右肾上腺腺瘤
左肾上腺占位,右肾上腺占位
左输尿管结石,右输尿管结石
左输尿管扩张,右输尿管扩张
左输尿管上段结石,右输尿管上段结石
左输尿管中段结石,右输尿管中段结石
左输尿管下段结石,右输尿管下段结石
左输尿管末端结石,右输尿管末端结石
左肺结节,右肺结节
左肺小结节,右肺小结节
左肺微小结节,右肺微小结节
左肺磨玻璃结节,右肺磨玻璃结节
左肺实性结节,右肺实性结节
左肺肿块,右肺肿块
左肺占位,右肺占位
左肺炎,右肺炎
左肺不张,右肺不张
左肺大疱,右肺大疱
左肺上叶结节,右肺上叶结节
左肺下叶结节,右肺下叶结节
左肺上叶磨玻璃结节,右肺上叶磨玻璃结节
左肺下叶磨玻璃结节,右肺下叶磨玻璃结节
左肺门淋巴结增大,右肺门淋巴结增大
左胸腔积液,右胸腔积液
左气胸,右气胸
左胸膜增厚,右胸膜增厚
左肋骨骨折,右肋骨骨折
左上颌窦炎,右上颌窦炎
左上颌窦囊肿,右上颌窦囊肿
左上颌窦黏膜增厚,右上颌窦黏膜增厚
左乳突炎,右乳突炎
左甲状腺结节,右甲状腺结节
左甲状腺囊肿,右甲状腺囊肿
左腮腺结节,右腮腺结节
左腮腺肿物,右腮腺肿物
左颈动脉斑块,右颈动脉斑块
左颈内动脉狭窄,右颈内动脉狭窄
左椎动脉狭窄,右椎动脉狭窄
左基底节区脑梗死,右基底节区脑梗死
左小脑半球脑梗死,右小脑半球脑梗死
左乳腺结节,右乳腺结节
左乳腺肿块,右乳腺肿块
左卵巢囊肿,右卵巢囊肿
左附件区囊肿,右附件区囊肿
左附件区包块,右附件区包块
左腹股沟疝,右腹股沟疝
左鞘膜积液,右鞘膜积液
左锁骨骨折,右锁骨骨折
左肩胛骨骨折,右肩胛骨骨折
左肱骨骨折,右肱骨骨折
左桡骨远端骨折,右桡骨远端骨折
左尺骨骨折,右尺骨骨折
左股骨颈骨折,右股骨颈骨折
左股骨头坏死,右股骨头坏死
左髌骨骨折,右髌骨骨折
左胫骨骨折,右胫骨骨折
左腓骨骨折,右腓骨骨折
左跟骨骨折,右跟骨骨折
左髋关节积液,右髋关节积液
左膝关节积液,右膝关节积液
左踝关节积液,右踝关节积液
左肩关节积液,右肩关节积液
左骶髂关节炎,右骶髂关节炎";
 readonly string file;
 public LocalRules(string dir){file=Path.Combine(dir,"pairs.txt");}
 public string Read(){return File.Exists(file)?File.ReadAllText(file,new UTF8Encoding(false,true)):Defaults;}
 public static List<string[]> Parse(string raw){
  var result=new List<string[]>();var seen=new HashSet<string>(StringComparer.Ordinal);
  int line=0;
  foreach(var row in raw.Split('\n')){
   line++;if(row.Trim()=="")continue;
   var p=row.Trim().Replace('，',',').Split(',');
   if(p.Length!=2)throw new FormatException("第 "+line+" 行需要两个词，用逗号分开。");
   string x=p[0].Trim(),y=p[1].Trim();
   if(x.Length<2||y.Length<2||x.Length>32||y.Length>32||x.Contains(y)||y.Contains(x)||!seen.Add(x)||!seen.Add(y))throw new FormatException("第 "+line+" 行词条重复、互相包含或长度不在 2–32 字之间。");
   result.Add(new[]{x,y});
  }
  if(result.Count<1||result.Count>5000)throw new FormatException("请保留 1–5000 对词条。");
  return result;
 }
 public void Save(string text){
  Parse(text);Directory.CreateDirectory(Path.GetDirectoryName(file));
  var tmp=file+"."+Guid.NewGuid().ToString("N")+".tmp";
  try{File.WriteAllText(tmp,text,new UTF8Encoding(true));if(File.Exists(file))File.Replace(tmp,file,file+".bak");else File.Move(tmp,file);}
  finally{if(File.Exists(tmp))File.Delete(tmp);}
 }
 public static string Merge(string raw){
  var used=new HashSet<string>();
  if(raw.Trim()!="")foreach(var p in Parse(raw))foreach(var t in p)used.Add(t);
  var text=new StringBuilder(raw.Trim());
  foreach(var p in Parse(Defaults)){
   if(used.Contains(p[0])||used.Contains(p[1]))continue;
   if(text.Length>0)text.AppendLine();
   text.Append(string.Join(",",p));
  }
  Parse(text.ToString());return text.ToString();
 }
 static string One(string s,string[] pair){
  string hit=null;
  foreach(var t in pair){
   int i=s.IndexOf(t,StringComparison.Ordinal);
   if(i<0)continue;
   if(hit!=null||s.LastIndexOf(t,StringComparison.Ordinal)!=i)return null;
   int start=s.LastIndexOfAny(new[]{'。','，',',','；',';','！','\n'},i)+1;
   if(System.Text.RegularExpressions.Regex.IsMatch(s.Substring(start,i-start),"未见|未发现|无明显|否认|排除|未提示|无$|双侧|双肺|双肾"))return null;
   hit=t;
  }return hit;
 }
 public List<object> Check(string a,string b,out int compared){
  var hits=new List<object>();compared=0;
  string left=a.Replace("左侧","左").Replace("右侧","右");
  string right=b.Replace("左侧","左").Replace("右侧","右");
  foreach(var pair in Parse(Read())){
   bool builtin=pair[0].StartsWith("左") && pair[1]=="右"+pair[0].Substring(1) && !pair[0].StartsWith("左侧");
   string x=One(builtin?left:a,pair),y=One(builtin?right:b,pair);
   if(x==null||y==null)continue;compared++;
   if(x!=y)hits.Add(new{id="demo"+hits.Count,reportId="synthetic",resultType="100",reportFindings=x,reportConclusions=y,active=true});
  }return hits;
 }
 public bool Edit(Form owner){
  using(var f=new Form{Text="本机个人词库",Font=new Font("Microsoft YaHei UI",11),StartPosition=FormStartPosition.CenterParent,ClientSize=new Size(570,410)}){
   var box=new TextBox{Multiline=true,ScrollBars=ScrollBars.Vertical,Text=Read(),Dock=DockStyle.Fill};
   var hint=new Label{Text="每行两个相对的短语，以逗号分隔。内置 73 对。\r\n只保存词条，请勿填写报告或患者信息。",Dock=DockStyle.Top,Height=65};
   var save=new Button{Text="保存词库",Width=130,Height=38};
   var cancel=new Button{Text="取消",Width=90,Height=38,DialogResult=DialogResult.Cancel};
   var bar=new FlowLayoutPanel{Dock=DockStyle.Bottom,Height=46};bar.Controls.Add(save);var merge=new Button{Text="补入内置词条",Width=150,Height=38};
   merge.Click+=delegate{try{
    string updated=Merge(box.Text);
    int added=Parse(updated).Count-(box.Text.Trim()==""?0:Parse(box.Text).Count);
    box.Text=updated;hint.Text="已补入 "+added+" 对，现有 "+Parse(updated).Count+" 对。点击保存后生效。";
   }catch(FormatException e){MessageBox.Show(f,e.Message);}};
   bar.Controls.Add(merge);bar.Controls.Add(cancel);
   f.Padding=new Padding(18);f.Controls.Add(box);f.Controls.Add(hint);f.Controls.Add(bar);f.CancelButton=cancel;
   save.Click+=delegate{try{Save(box.Text);f.DialogResult=DialogResult.OK;}catch(FormatException e){MessageBox.Show(f,e.Message);}catch(Exception){MessageBox.Show(f,"保存失败，请检查个人目录权限。");}};
   return f.ShowDialog(owner)==DialogResult.OK;
  }
 }
}
