using System;
using System.Windows.Automation;
public sealed class Reader {
 readonly AutomationElement a,b;
 readonly int pid;
 public Reader(AutomationElement first, AutomationElement second,int process){
  a=first;b=second;pid=process;
  if(a==null||b==null||Automation.Compare(a,b)) throw new InvalidOperationException();
 }
 string Read(AutomationElement e){
  var c=e.Current;
  if(c.ProcessId!=pid||c.IsPassword||c.IsOffscreen||!c.IsEnabled||
    (c.ControlType!=ControlType.Edit&&c.ControlType!=ControlType.Document)) throw new InvalidOperationException();
  object p;
  string text=null;
  try{
   if(e.TryGetCurrentPattern(TextPattern.Pattern,out p))
    text=((TextPattern)p).DocumentRange.GetText(-1).TrimEnd('\r','\n');
  }catch(ElementNotAvailableException){throw;}
   catch(InvalidOperationException){}
   catch(NotSupportedException){}
   catch(System.Runtime.InteropServices.COMException){}
  if(!String.IsNullOrWhiteSpace(text))return text;
  if(e.TryGetCurrentPattern(ValuePattern.Pattern,out p))return ((ValuePattern)p).Current.Value.TrimEnd('\r','\n');
  if(text!=null)return text;
  throw new NotSupportedException();
 }
 public string[] Snapshot(){
  string x=Read(a),y=Read(b);
  if(x!=Read(a)||y!=Read(b))throw new InvalidOperationException();
  return new[]{x,y};
 }
}
