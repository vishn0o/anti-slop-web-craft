$ErrorActionPreference = 'Stop'
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$parent = Split-Path -Parent $scriptDir
& (Join-Path $parent 'install.ps1') --agent claude-code @args
exit $LASTEXITCODE
