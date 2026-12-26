$ErrorActionPreference='Stop'
Push-Location $PSScriptRoot
try {
    & .\build.ps1
    & .\offline-stats\build-stats.ps1
    & .\node.exe --check RadCheck-Viewer.user.js
    if ($LASTEXITCODE) { throw "Invalid userscript" }
    foreach ($suite in 'Core.test.js','RC002.test.js','release.test.js','language.test.js','memory.test.js','web.test.js') {
        & .\node.exe $suite
        if ($LASTEXITCODE) { throw "Failed: $suite" }
    }
    $compiler="$env:windir\Microsoft.NET\Framework\v4.0.30319\csc.exe"
    foreach ($test in 'AutoCheck','VaultCheck','Verify') {
        & $compiler /nologo /target:exe "/main:$test" "/out:$test.exe" /lib:"$env:windir\Microsoft.NET\Framework\v4.0.30319\WPF" /r:UIAutomationClient.dll,UIAutomationTypes.dll,WindowsBase.dll,Microsoft.CSharp.dll,Microsoft.VisualBasic.dll,System.Security.dll,System.Web.Extensions.dll /resource:Core.js,Core.js /resource:language.js,language.js Memory.cs ReviewCore.cs ReportVault.cs IdleGate.cs RadCheck.cs Shortcuts.cs Reader.cs LocalRules.cs Desk.cs Tools.cs "$test.cs"
        if ($LASTEXITCODE) { throw "Could not build $test" }
        & ".\$test.exe"
        if ($LASTEXITCODE) { throw "Failed: $test" }
    }
} finally {
    Pop-Location
}
