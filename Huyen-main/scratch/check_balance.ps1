$content = Get-Content -Path "js/app.js" -Raw
$openBraces = ($content.ToCharArray() | Where-Object { $_ -eq '{' }).Count
$closeBraces = ($content.ToCharArray() | Where-Object { $_ -eq '}' }).Count
$openParens = ($content.ToCharArray() | Where-Object { $_ -eq '(' }).Count
$closeParens = ($content.ToCharArray() | Where-Object { $_ -eq ')' }).Count
$openBrackets = ($content.ToCharArray() | Where-Object { $_ -eq '[' }).Count
$closeBrackets = ($content.ToCharArray() | Where-Object { $_ -eq ']' }).Count

Write-Output "Braces: Open = $openBraces, Close = $closeBraces"
Write-Output "Parentheses: Open = $openParens, Close = $closeParens"
Write-Output "Brackets: Open = $openBrackets, Close = $closeBrackets"

if ($openBraces -ne $closeBraces) { Write-Output "Warning: Braces are not balanced!" }
if ($openParens -ne $closeParens) { Write-Output "Warning: Parentheses are not balanced!" }
if ($openBrackets -ne $closeBrackets) { Write-Output "Warning: Brackets are not balanced!" }
