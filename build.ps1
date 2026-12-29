$ErrorActionPreference='Stop'
Push-Location (Join-Path $PSScriptRoot desktop)
try{
if(!(Test-Path ..\node.exe)){
 $node=(Get-Command node.exe -ErrorAction Stop).Source
 if((Get-FileHash $node).Hash -ne 'B3094D0B49F9AD602262A9921551737BB97637C05DD357A06AE98188D7290AA3'){throw "Expected Node 24.16.0 Windows x64"}
 Copy-Item -LiteralPath $node -Destination ..\node.exe
}
if((Get-FileHash ..\node.exe).Hash -ne 'B3094D0B49F9AD602262A9921551737BB97637C05DD357A06AE98188D7290AA3'){throw "Expected Node 24.16.0 Windows x64"}
Copy-Item -LiteralPath ..\node.exe -Destination .
$c="$env:windir\Microsoft.NET\Framework\v4.0.30319"
$a='.'
$b='.'
$compile=@('/nologo','/codepage:65001',"/lib:$c\WPF",'/r:UIAutomationClient.dll,UIAutomationTypes.dll,WindowsBase.dll,Microsoft.CSharp.dll,Microsoft.VisualBasic.dll,System.Security.dll,System.Web.Extensions.dll',"/resource:Core.js,Core.js","/resource:$b\language.js,language.js","/resource:$a\terms.txt,terms.txt","$a\Memory.cs","$a\Knowledge.cs",'ReviewCore.cs','Personal46.cs','Feedback47.cs','ReportVault.cs','Review43.cs','ReviewWindow.cs','Observe.cs','IdleGate.cs','Runtime471.cs','Visual472.cs','RadCheck.cs','Shortcuts.cs','Correction482.cs','Marker482.cs','Center482.cs','Selection482.cs',"$b\Reader.cs","$b\LocalRules.cs",'Desk.cs',"$b\Tools.cs","Tracking.cs","$a\ReportSession.cs",'Trail.cs','Match432.cs','TrailWindow.cs','Style44.cs','Profile44.cs','LanguageTab.cs')
& "$c\csc.exe" /target:winexe /out:RadCheck-GCRIS-4.8.2.exe @compile
if($LASTEXITCODE){throw 'GCRIS compile error'}
& "$c\csc.exe" /target:exe /main:Test43 /out:Test43.exe @compile Test43.cs Test44.cs Preview472.cs Test482.cs Fixture482.cs
if($LASTEXITCODE){throw 'Test compile error'}
}finally{Pop-Location}
