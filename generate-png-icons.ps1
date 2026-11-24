Add-Type -AssemblyName System.Drawing

function Generate-MghIcon([int]$size, [string]$outPath) {
    $bmp = New-Object System.Drawing.Bitmap($size, $size)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic

    # Background Emerald Gradient
    $bgRect = New-Object System.Drawing.Rectangle(0, 0, $size, $size)
    $cTop = [System.Drawing.Color]::FromArgb(255, 2, 44, 34)       # #022c22
    $cBottom = [System.Drawing.Color]::FromArgb(255, 4, 120, 87)    # #047857
    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($bgRect, $cTop, $cBottom, 45.0)
    $g.FillRectangle($bgBrush, $bgRect)

    # Gold Shield Colors
    $goldLight = [System.Drawing.Color]::FromArgb(255, 251, 191, 36) # #fbbf24
    $goldDark = [System.Drawing.Color]::FromArgb(255, 217, 119, 6)   # #d97706
    $goldBrush = New-Object System.Drawing.SolidBrush($goldLight)
    $goldPen = New-Object System.Drawing.Pen($goldDark, [Math]::Max(2, $size * 0.02))

    # Outer Gold Border
    $borderPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(80, 255, 255, 255), [Math]::Max(1, $size * 0.015))
    $g.DrawRectangle($borderPen, [int]($size*0.04), [int]($size*0.04), [int]($size*0.92), [int]($size*0.92))

    # Center Shield Path
    $cx = $size / 2.0
    $cy = $size * 0.42
    $sw = $size * 0.28
    $sh = $size * 0.32

    $p1 = New-Object System.Drawing.PointF($cx, ($cy - $sh))
    $p2 = New-Object System.Drawing.PointF(($cx + $sw), ($cy - $sh * 0.6))
    $p3 = New-Object System.Drawing.PointF(($cx + $sw), ($cy + $sh * 0.2))
    $p4 = New-Object System.Drawing.PointF($cx, ($cy + $sh))
    $p5 = New-Object System.Drawing.PointF(($cx - $sw), ($cy + $sh * 0.2))
    $p6 = New-Object System.Drawing.PointF(($cx - $sw), ($cy - $sh * 0.6))
    $pts = [System.Drawing.PointF[]]@($p1, $p2, $p3, $p4, $p5, $p6)

    $shieldBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.RectangleF(($cx - $sw), ($cy - $sh), ($sw * 2), ($sh * 2))),
        $goldLight, $goldDark, 90.0
    )
    $g.FillPolygon($shieldBrush, $pts)
    $g.DrawPolygon($goldPen, $pts)

    # Inner Emerald Inset in Shield
    $innerPts = [System.Drawing.PointF[]]@(
        (New-Object System.Drawing.PointF($cx, ($cy - $sh * 0.75))),
        (New-Object System.Drawing.PointF(($cx + $sw * 0.75), ($cy - $sh * 0.45))),
        (New-Object System.Drawing.PointF(($cx + $sw * 0.75), ($cy + $sh * 0.15))),
        (New-Object System.Drawing.PointF($cx, ($cy + $sh * 0.75))),
        (New-Object System.Drawing.PointF(($cx - $sw * 0.75), ($cy + $sh * 0.15))),
        (New-Object System.Drawing.PointF(($cx - $sw * 0.75), ($cy - $sh * 0.45)))
    )
    $emeraldInnerBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 6, 78, 59))
    $g.FillPolygon($emeraldInnerBrush, $innerPts)

    # Inner Gold Building silhouette
    $bldBrush = New-Object System.Drawing.SolidBrush($goldLight)
    $bw = $sw * 0.45
    $bh = $sh * 0.55
    $bx = $cx - ($bw / 2.0)
    $by = $cy - ($bh * 0.3)
    $g.FillRectangle($bldBrush, [float]$bx, [float]$by, [float]$bw, [float]$bh)
    # Roof triangle
    $roofPts = [System.Drawing.PointF[]]@(
        (New-Object System.Drawing.PointF($cx, [float]($by - $bh * 0.4))),
        (New-Object System.Drawing.PointF([float]($bx + $bw), [float]$by)),
        (New-Object System.Drawing.PointF([float]$bx, [float]$by))
    )
    $g.FillPolygon($bldBrush, $roofPts)

    # Text "ANNGAN CRM"
    $fontFamily = [System.Drawing.FontFamily]::GenericSansSerif
    $fontSize = [Math]::Max(9.0, $size * 0.10)
    $font = New-Object System.Drawing.Font($fontFamily, $fontSize, [System.Drawing.FontStyle]::Bold)
    $textBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $format = New-Object System.Drawing.StringFormat
    $format.Alignment = [System.Drawing.StringAlignment]::Center
    $format.LineAlignment = [System.Drawing.StringAlignment]::Center

    $textRect = New-Object System.Drawing.RectangleF(0, ($size * 0.78), $size, ($size * 0.16))
    $g.DrawString("ANNGAN CRM", $font, $textBrush, $textRect, $format)

    # Save PNG
    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
    Write-Output "Generated $outPath (${size}x${size})"
}

$dir1 = "C:\Users\user\.gemini\antigravity\scratch\mgh-file-crm"
$dir2 = "C:\Users\user\.gemini\antigravity\scratch\mgh-file-crm\www"

Generate-MghIcon 192 "$dir1\icon-192.png"
Generate-MghIcon 512 "$dir1\icon-512.png"
Generate-MghIcon 192 "$dir2\icon-192.png"
Generate-MghIcon 512 "$dir2\icon-512.png"
