$lines = [System.IO.File]::ReadAllLines("C:\lines.tmp"); [System.IO.File]::WriteAllLines("C:\Users\admin\Desktop\juicer-website\src\app\page.tsx", $lines, [System.Text.Encoding]::UTF8)
