Get-ChildItem -Path "c:\xampp\htdocs\surprise\img" -Filter "*.jpeg" | ForEach-Object {
    $name = $_.Name
    $b64 = [convert]::ToBase64String([IO.File]::ReadAllBytes($_.FullName))
    Write-Host "$name=$b64"
}