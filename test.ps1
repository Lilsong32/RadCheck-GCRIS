$ErrorActionPreference='Stop'
Push-Location $PSScriptRoot
function Invoke-Checked {
    $program=$args[0]
    $arguments=@($args | Select-Object -Skip 1)
    & $program @arguments
    if ($LASTEXITCODE) { throw "Failed: $program $arguments" }
}
try {
    & .\build.ps1
    Invoke-Checked python assemble-web.py --check
    Invoke-Checked .\node.exe --check RadCheck-Viewer.user.js
    Invoke-Checked .\node.exe web.test.js
    Push-Location desktop
    try {
        Invoke-Checked .\Test43.exe
        Invoke-Checked .\node.exe test461.cjs
        Invoke-Checked .\node.exe test47.cjs
    } finally {Pop-Location}
    $csc="$env:windir\Microsoft.NET\Framework\v4.0.30319\csc.exe"
    Invoke-Checked $csc /nologo /codepage:65001 /r:System.Web.Extensions.dll /out:tests\Compare.exe tests\Compare.cs
    Invoke-Checked .\tests\Compare.exe desktop\RadCheck-GCRIS-4.8.2.exe desktop\Core.js tests\pairs.json tests\tags.generated.json
    Invoke-Checked .\node.exe tests\verify.cjs RadCheck-Viewer.user.js desktop\Core.js tests\pairs.json tests\tags.generated.json
    Invoke-Checked .\node.exe memory\build.cjs
    Invoke-Checked .\node.exe memory\test.cjs
    Invoke-Checked python offline-stats\build.py
} finally {Pop-Location}
