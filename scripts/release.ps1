param(
    [switch]$Publish,
    [string]$Tag,
    [string]$PushUrl,
    [string]$HttpProxy
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Push-Location $root
try {
    $version = (Get-Content package.json -Raw | ConvertFrom-Json).version
    $tauri = (Get-Content src-tauri/tauri.conf.json -Raw | ConvertFrom-Json).version
    $cargo = [regex]::Match((Get-Content src-tauri/Cargo.toml -Raw), '(?m)^version\s*=\s*"([^"]+)"').Groups[1].Value
    $lockVersions = @(node -e "const p=require('./package-lock.json'); console.log(p.version); console.log(p.packages[''].version)")
    if ($LASTEXITCODE -ne 0 -or $lockVersions.Count -ne 2) { throw 'Cannot read package-lock.json versions.' }
    if (-not $Tag) { $Tag = "v$version" }
    if ($Tag -ne "v$version" -or $version -ne $tauri -or $version -ne $cargo -or $version -ne $lockVersions[0] -or $version -ne $lockVersions[1]) {
        throw 'Tag and project versions do not match.'
    }

    function Invoke-Git {
        & git @args
        if ($LASTEXITCODE -ne 0) { throw "Git failed: $($args -join ' ')" }
    }

    $branch = (Invoke-Git branch --show-current).Trim()
    if ($branch -ne 'main') { throw 'Release from main only.' }

    npm.cmd test
    if ($LASTEXITCODE -ne 0) { throw 'Tests failed.' }
    npm.cmd run build
    if ($LASTEXITCODE -ne 0) { throw 'Frontend build failed.' }
    npm.cmd run pack:knowledge
    if ($LASTEXITCODE -ne 0) { throw 'Knowledge export failed.' }

    if (-not $Publish) {
        Write-Host "Validated $Tag. Run again with -Publish to commit, tag and push."
        return
    }

    $tagExists = @(Invoke-Git tag --list $Tag).Count -gt 0
    $changes = @(Invoke-Git status --porcelain)
    if ($tagExists -and $changes.Count -gt 0) {
        throw "Tag $Tag already exists and the worktree has changes. Use a new version."
    }
    if ($changes.Count -gt 0) {
        Invoke-Git status --short
        Invoke-Git add --all
        Invoke-Git commit -m "Release ${Tag}: offline C++ knowledge library"
    }
    if ($tagExists) {
        $tagCommit = (Invoke-Git rev-list -n 1 $Tag).Trim()
        $head = (Invoke-Git rev-parse HEAD).Trim()
        if ($tagCommit -ne $head) { throw "Existing tag $Tag does not point to HEAD." }
    }

    $target = if ($PushUrl) { $PushUrl } else { 'origin' }
    $options = @()
    if ($HttpProxy) { $options = @('-c', "http.proxy=$HttpProxy") }
    # Push the branch first. A failure leaves the local commit intact for retry.
    Invoke-Git @options push $target main
    if (-not $tagExists) { Invoke-Git tag -a $Tag -m "CppRecall $Tag" }
    Invoke-Git @options push $target "refs/tags/$Tag"
    Write-Host "Pushed $Tag. GitHub Actions will build and publish the installer and knowledge ZIP."
} finally {
    Pop-Location
}
