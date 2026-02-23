$ErrorActionPreference = 'Stop'

Set-Location -LiteralPath $PSScriptRoot

if (-not (Test-Path -LiteralPath (Join-Path $PSScriptRoot '.git'))) {
  throw "Not a git repository: $PSScriptRoot"
}

# Ensure we don't accidentally commit secrets.
if (Test-Path -LiteralPath (Join-Path $PSScriptRoot '.env')) {
  try {
    & git ls-files --error-unmatch .env 1>$null 2>$null
    & git rm --cached .env 2>$null | Out-Null
  } catch {
    # already untracked
  }
}

& git add . | Out-Null

# Make sure we are based on the remote main so push is fast-forward.
& git fetch origin | Out-Null
$parent = (& git rev-parse origin/main).Trim()

if ([string]::IsNullOrWhiteSpace($env:GIT_AUTHOR_NAME)) { $env:GIT_AUTHOR_NAME = 'Ankit' }
if ([string]::IsNullOrWhiteSpace($env:GIT_AUTHOR_EMAIL)) { $env:GIT_AUTHOR_EMAIL = 'ankit@example.com' }
if ([string]::IsNullOrWhiteSpace($env:GIT_COMMITTER_NAME)) { $env:GIT_COMMITTER_NAME = $env:GIT_AUTHOR_NAME }
if ([string]::IsNullOrWhiteSpace($env:GIT_COMMITTER_EMAIL)) { $env:GIT_COMMITTER_EMAIL = $env:GIT_AUTHOR_EMAIL }

$tree = (& git write-tree).Trim()
$authorIdent = (& git var GIT_AUTHOR_IDENT).Trim()
$committerIdent = (& git var GIT_COMMITTER_IDENT).Trim()

$message = "Add gym management project"
$commitContent = "tree $tree`nparent $parent`nauthor $authorIdent`ncommitter $committerIdent`n`n$message`n"
$newCommit = ($commitContent | & git hash-object -t commit -w --stdin).Trim()

& git update-ref refs/heads/main $newCommit | Out-Null

& git push -u origin main

