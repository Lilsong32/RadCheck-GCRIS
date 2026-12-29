using System;
using System.Linq;
using System.Reflection;
using System.Web.Script.Serialization;
using System.IO;
using System.Collections.Generic;

// Read the packaged rules without starting GCRIS or opening a report store.
class Compare {
 static void Main(string[] args) {
  var asm=Assembly.LoadFrom(args[0]);
  using(var s=asm.GetManifestResourceStream("Core.js"))
  using(var output=new MemoryStream()){
   s.CopyTo(output);
   if(!File.ReadAllBytes(args[1]).SequenceEqual(output.ToArray()))
    throw new Exception("GCRIS executable differs from Core.js. Rebuild the desktop first.");
  }
  var detect=asm.GetType("Patterns").GetMethod("Detect",BindingFlags.Public|BindingFlags.Static);
  var json=new JavaScriptSerializer();
  var pairs=json.Deserialize<string[][]>(File.ReadAllText(args[2]));
  var keys=new List<string[]>();
  foreach(var p in pairs){
   var tags=(Dictionary<string,string>)detect.Invoke(null,new object[]{p[0],p[1]});
   keys.Add(tags.Keys.ToArray());
  }
  File.WriteAllText(args[3],json.Serialize(keys));
 }
}
