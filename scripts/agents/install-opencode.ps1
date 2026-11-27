$ErrorActionPreference = 'Stop'
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$parent = Split-Path -Parent $scriptDir
& (Join-Path $parent 'install.ps1') --agent opencode @args
exit $LASTEXITCODE
