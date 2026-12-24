Set-Location $PSScriptRoot
$c="$env:windir\Microsoft.NET\Framework\v4.0.30319"
& "$c\csc.exe" /nologo /target:winexe /out:RadCheck-GCRIS-2.4.exe /lib:"$c\WPF" /r:UIAutomationClient.dll,UIAutomationTypes.dll,WindowsBase.dll,Microsoft.CSharp.dll,Microsoft.VisualBasic.dll,System.Security.dll,System.Web.Extensions.dll ReportVault.cs IdleGate.cs RadCheck.cs Shortcuts.cs Reader.cs LocalRules.cs Desk.cs Tools.cs
if($LASTEXITCODE){throw 'build failed'}
