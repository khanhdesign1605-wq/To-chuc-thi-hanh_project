Select-String -Path "js/app.js" -Pattern "window\.\w+\s*=" | ForEach-Object {
    $line = $_.Line
    $parts = $line -split "="
    $parts[0].Trim()
} | Group-Object | Where-Object { $_.Count -gt 1 } | Select-Object Name, Count
