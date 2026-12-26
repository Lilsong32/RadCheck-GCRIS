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
