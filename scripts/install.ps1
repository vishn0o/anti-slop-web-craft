$ErrorActionPreference = 'Stop'

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$nodePath = (Get-Command node -ErrorAction SilentlyContinue).Source

if (-not $nodePath) {
  Write-Error 'Node.js is required (18 or newer).'
  exit 1
}

& $nodePath (Join-Path $scriptDir 'install.mjs') @args
exit $LASTEXITCODE
