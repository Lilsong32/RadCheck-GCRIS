$ErrorActionPreference='Stop'
Push-Location $PSScriptRoot
try {
    & .\build.ps1
    foreach ($suite in 'Core.test.js','RC002.test.js','release.test.js') {
        & .\node.exe $suite
        if ($LASTEXITCODE) { throw "Failed: $suite" }
    }
    $compiler="$env:windir\Microsoft.NET\Framework\v4.0.30319\csc.exe"
    & $compiler /nologo /target:exe /out:AutoCheck.exe /r:System.Windows.Forms.dll,System.Drawing.dll,System.Web.Extensions.dll,Microsoft.CSharp.dll /resource:Core.js,Core.js AutoCheck.cs IdleGate.cs LocalRules.cs ReviewCore.cs
    if ($LASTEXITCODE) { throw "Could not build AutoCheck" }
    & .\AutoCheck.exe
    if ($LASTEXITCODE) { throw "Failed: AutoCheck" }
} finally {
    Pop-Location
}
