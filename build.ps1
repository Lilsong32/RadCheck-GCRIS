Set-Location $PSScriptRoot
if(!(Test-Path node.exe)){
 $node=(Get-Command node.exe -ErrorAction Stop).Source
 Copy-Item -LiteralPath $node -Destination .
}
if((Get-FileHash node.exe).Hash -ne 'B3094D0B49F9AD602262A9921551737BB97637C05DD357A06AE98188D7290AA3'){throw "Expected approved Node 24.16.0 Windows x64"}
$c="$env:windir\Microsoft.NET\Framework\v4.0.30319"
& "$c\csc.exe" /nologo /target:winexe /out:RadCheck-GCRIS-3.3.exe /lib:"$c\WPF" /r:UIAutomationClient.dll,UIAutomationTypes.dll,WindowsBase.dll,Microsoft.CSharp.dll,Microsoft.VisualBasic.dll,System.Security.dll,System.Web.Extensions.dll /resource:Core.js,Core.js /resource:language.js,language.js Memory.cs ReviewCore.cs ReportVault.cs IdleGate.cs RadCheck.cs Shortcuts.cs Reader.cs LocalRules.cs Desk.cs Tools.cs
if($LASTEXITCODE){throw 'build failed'}
