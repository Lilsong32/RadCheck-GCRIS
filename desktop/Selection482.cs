using System;
using System.Linq;
using System.Text;
using System.Runtime.InteropServices;
using System.Windows.Automation;
using System.Windows.Automation.Text;

sealed class Selection482 {
 internal readonly int Field,Start;
 internal readonly string Text,Editor;
 internal readonly string[] Pair;
 internal Selection482(string[] pair,int field,string editor,int start,string text){
  Pair=pair;Field=field;Editor=editor;Start=start;Text=text;
 }
 internal static string Identity(AutomationElement element){
  var id=element.GetRuntimeId();
  if(id==null||id.Length==0)throw new NotSupportedException();
  return string.Join(".",id.Select(x=>x.ToString()).ToArray());
 }
 [DllImport("user32.dll",CharSet=CharSet.Unicode)]static extern int GetClassName(IntPtr win,StringBuilder name,int count);
 [DllImport("user32.dll",CharSet=CharSet.Unicode)]static extern IntPtr SendMessageTimeout(IntPtr win,uint msg,IntPtr a,IntPtr b,uint flags,uint timeout,out IntPtr answer);
 [DllImport("user32.dll")]static extern uint GetWindowThreadProcessId(IntPtr win,out uint pid);
 static int[] NativeRange(AutomationElement field,string doc){
  // EM_GETSEL is read-only. For modern RichEdit each paragraph break counts as one character.
  var hwnd=new IntPtr(field.Current.NativeWindowHandle);
  uint pid;var name=new StringBuilder(128);
  if(hwnd==IntPtr.Zero||GetWindowThreadProcessId(hwnd,out pid)==0||pid!=field.Current.ProcessId||
     GetClassName(hwnd,name,128)==0||doc.Length>=65535)throw new NotSupportedException();
  string cls=name.ToString().ToLowerInvariant();
  if(cls!="edit"&&!cls.StartsWith("richedit")&&!cls.StartsWith("windowsforms10.richedit")&&!cls.StartsWith("windowsforms10.edit."))throw new NotSupportedException();
  IntPtr answer;
  if(SendMessageTimeout(hwnd,0xb0,IntPtr.Zero,IntPtr.Zero,2,200,out answer)==IntPtr.Zero)throw new NotSupportedException();
  int n=unchecked((int)answer.ToInt64()),a=n&65535,b=(n>>16)&65535;
  if(n==-1||b<a||b>doc.Length)throw new NotSupportedException();
  if(cls.Contains("richedit")&&doc.Contains("\r\n")){
   if(!cls.Contains("richedit20")&&!cls.Contains("richedit50"))throw new NotSupportedException();
   a=FromRichIndex(doc,a);b=FromRichIndex(doc,b);
  }
  return new[]{a,b};
 }
 internal static int FromRichIndex(string doc,int pos){
  int i=0;
  while(pos-->0){
   if(i>=doc.Length)throw new FormatException();
   if(doc[i++]=='\r'&&i<doc.Length&&doc[i]=='\n')i++;
  }
  return i;
 }
 internal static Selection482 Read(AutomationElement f,string[] pair,int column){
  string doc=pair[column],id=Identity(f);
  object raw;int start;string text;
  if(f.TryGetCurrentPattern(TextPattern.Pattern,out raw)&&((TextPattern)raw).SupportedTextSelection!=SupportedTextSelection.None){
   var pattern=(TextPattern)raw;
   var ranges=pattern.GetSelection();
   if(ranges==null||ranges.Length!=1)throw new FormatException();
   text=ranges[0].GetText(-1);
   if(String.IsNullOrWhiteSpace(text)||text.Length>200)throw new FormatException();
   start=doc.IndexOf(text,StringComparison.Ordinal);
   if(start<0)throw new FormatException();
   // Moving a UIA range endpoint can focus the control. Never do it, even on a clone.
   if(doc.IndexOf(text,start+1,StringComparison.Ordinal)>=0){
    var range=NativeRange(f,doc);
    start=range[0];
    if(doc.Substring(start,range[1]-start)!=text)throw new NotSupportedException();
   }
  }else{
   var range=NativeRange(f,doc);start=range[0];text=doc.Substring(start,range[1]-start);
  }
  if(String.IsNullOrWhiteSpace(text)||text.Length>200)throw new FormatException();
  return new Selection482(pair,column,id,start,text);
 }
 internal bool Matches(Selection482 other){
  return Field==other.Field&&Editor==other.Editor&&Start==other.Start&&Text==other.Text&&Pair.SequenceEqual(other.Pair);
 }
}
