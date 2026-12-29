from pathlib import Path
import os, tempfile, subprocess, shutil, zipfile, hashlib
base = Path(__file__).resolve().parent
src = base.parent
core = base.parent / 'legacy/3.3'
exe = 'RadCheck-Stats-4.8.1.exe'
compiler = Path(os.environ['WINDIR']) / 'Microsoft.NET/Framework/v4.0.30319/csc.exe'
with tempfile.TemporaryDirectory(dir=base) as tmp:
    dist = Path(tmp)
    language = (core/'language.js').read_text(encoding='utf-8-sig')
    hook = 'if(shapes.has(form))return'
    assert language.count(hook)==1
    (dist/'language.js').write_text(language.replace(hook,'observe48(form,a,b)\n  '+hook),encoding='utf8')
    shutil.copyfile(core/'Core.js',dist/'Core.js')
    for name in ('technical.js','regions.js','stats.js','Stats.cs','usage.txt'):
        shutil.copyfile(base/name,dist/name)
    for name in ('node.exe','Mondo-LICENSE.txt','Node-LICENSE.txt','Uberon-LICENSE.txt'):
        shutil.copyfile(src/name,dist/name)
    runtime = dist/'node.exe'
    assert hashlib.sha256(runtime.read_bytes()).hexdigest().upper()=='B3094D0B49F9AD602262A9921551737BB97637C05DD357A06AE98188D7290AA3'
    subprocess.run([runtime,base/'test.cjs'],cwd=dist,check=True)
    subprocess.run([compiler,'/nologo','/target:winexe','/codepage:65001','/out:'+exe,
        '/r:System.Windows.Forms.dll,System.Security.dll,System.Web.Extensions.dll',
        *['/resource:'+n+','+n for n in ('Core.js','language.js','technical.js','regions.js','stats.js')],'Stats.cs'],cwd=dist,check=True)
    subprocess.run([dist/exe,'--self-test'],cwd=dist,timeout=30,check=True)
    print('DPAPI and embedded runtime self-test passed')
    package=dist/(exe[:-4]+'.zip')
    with zipfile.ZipFile(package,'w',zipfile.ZIP_DEFLATED,compresslevel=3) as z:
        for name in (exe,'node.exe','usage.txt','Mondo-LICENSE.txt','Node-LICENSE.txt','Uberon-LICENSE.txt'):
            z.write(dist/name,name)
    with zipfile.ZipFile(package) as z:
        assert not z.testzip() and len(z.namelist())==6
    shutil.copyfile(dist/exe,base/exe)
    os.replace(package,base.parent/package.name)
    print('Package verified')
