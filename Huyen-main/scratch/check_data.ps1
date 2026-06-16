$c = Get-Content -Raw -Path js/data.js
$oc = ($c.Split('{').Length - 1)
$cc = ($c.Split('}').Length - 1)
$op = ($c.Split('(').Length - 1)
$cp = ($c.Split(')').Length - 1)
$os = ($c.Split('[').Length - 1)
$cs = ($c.Split(']').Length - 1)
Write-Host "Curly: $oc vs $cc"
Write-Host "Round: $op vs $cp"
Write-Host "Square: $os vs $cs"
