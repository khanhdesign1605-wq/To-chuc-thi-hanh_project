$workspace = "c:\Users\huyenntm35\huyen-anti\testAgent"
$filesToPush = @("index.html", "css/style.css", "js/data.js", "js/app.js")

$filesArray = @()

foreach ($relPath in $filesToPush) {
    $fullPath = Join-Path $workspace $relPath
    $content = Get-Content -Raw -Path $fullPath -Encoding UTF8
    $filesArray += [PSCustomObject]@{
        path = $relPath
        content = $content
    }
}

$payload = [PSCustomObject]@{
    owner = "huyenoys"
    repo = "testAgent"
    branch = "main"
    message = "Initial commit"
    files = $filesArray
}

$outputPath = Join-Path $workspace "scratch\push_payload.json"
New-Item -ItemType Directory -Force -Path (Split-Path $outputPath) | Out-Null
$payloadJson = ConvertTo-Json -InputObject $payload -Depth 5
[System.IO.File]::WriteAllText($outputPath, $payloadJson, [System.Text.Encoding]::UTF8)

Write-Host "Generated payload at: $outputPath"
$size = (Get-Item $outputPath).Length / (1024 * 1024)
Write-Host "Payload size (MB): $($size.ToString('F3'))"
