param([switch]$Package)
$ErrorActionPreference='Stop'
$root=Split-Path -Parent $PSScriptRoot
Push-Location $root
try {
    $runtime=Join-Path $root 'node.exe'
    if (!(Test-Path -LiteralPath $runtime)) {
        $runtime=(Get-Command node.exe -CommandType Application -ErrorAction Stop | Select-Object -First 1).Source
    }
    if ((Get-FileHash -LiteralPath $runtime).Hash -ne 'B3094D0B49F9AD602262A9921551737BB97637C05DD357A06AE98188D7290AA3') {
        throw 'Expected Node.js 24.16.0 Windows x64'
    }
    $dest=Join-Path $PSScriptRoot 'dist'
    [void][IO.Directory]::CreateDirectory($dest)
    Copy-Item -LiteralPath $runtime,'Mondo-LICENSE.txt','Node-LICENSE.txt','Uberon-LICENSE.txt' -Destination $dest
    Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'usage.txt') -Destination (Join-Path $dest '使用说明.txt')
    $compiler="$env:windir\Microsoft.NET\Framework\v4.0.30319\csc.exe"
    $tool=Join-Path $dest 'RadCheck-Stats.exe'
    & $compiler /nologo /target:winexe "/out:$tool" /r:System.Windows.Forms.dll,System.Security.dll,System.Web.Extensions.dll /resource:Core.js,Core.js /resource:language.js,language.js /resource:offline-stats\stats.js,stats.js offline-stats\Stats.cs
    if ($LASTEXITCODE) { throw 'Statistics build failed' }
    $proc=Start-Process -FilePath $tool -ArgumentList '--self-test' -WindowStyle Hidden -PassThru
    if (!$proc.WaitForExit(30000) -or $proc.ExitCode -ne 0) { throw 'Offline statistics self-test failed' }
    Write-Output 'Offline statistics self-test passed'
    if ($Package) {
        $files=foreach ($name in 'RadCheck-Stats.exe','node.exe','使用说明.txt','Mondo-LICENSE.txt','Node-LICENSE.txt','Uberon-LICENSE.txt') {
            Join-Path $dest $name
        }
        $archive=Join-Path $PSScriptRoot 'RadCheck-Stats-3.3.zip'
        Compress-Archive -LiteralPath $files -DestinationPath $archive -CompressionLevel Fastest -Force
        Get-FileHash -LiteralPath $archive
    }
} finally {
    Pop-Location
}
