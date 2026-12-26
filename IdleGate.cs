using System;
sealed class IdleGate{
 string a,b;long since;bool delivered;
 public string[] Ready(long now){return a!=null&&!delivered&&now-since>=1500?new[]{a,b}:null;}
 public string[] LastHandled(){return delivered?new[]{a,b}:null;}
 public bool Same(string[] p){return p!=null&&p[0]==a&&p[1]==b;}
 public void Reset(){a=b=null;delivered=false;}
 public void Handled(string[] p){a=p[0];b=p[1];delivered=true;}
 public bool Accept(string[] p,long now){
  if(!Same(p)){a=p[0];b=p[1];delivered=false;since=now;return false;}
  if(delivered||now-since<1500)return false;
  delivered=true;return true;
 }
}

// Accessed on the UI thread. Never let a late UIA response complete a newer scan.
sealed class ScanGuard{
 int serial,current,outstanding;
 long deadline;
 public int Start(long now,int timeout){
  if(current!=0||outstanding>=3)return 0;
  outstanding++;deadline=now+timeout;current=++serial;return current;
 }
 public bool Expire(long now){
  if(current==0||now<deadline)return false;
  current=0;return true;
 }
 public bool Finish(int token){
  outstanding--;
  if(current!=token)return false;
  current=0;return true;
 }
}
