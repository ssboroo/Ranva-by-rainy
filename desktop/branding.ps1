Add-Type -AssemblyName System.Drawing
$icons = 'desktop/src-tauri/icons'
$logo = [Drawing.Image]::FromFile((Resolve-Path "$icons/icon.png").Path)
function New-RainyImage($name,$w,$h,$x,$y,$size,$dark) {
  $bmp = [Drawing.Bitmap]::new($w,$h,[Drawing.Imaging.PixelFormat]::Format24bppRgb)
  $g = [Drawing.Graphics]::FromImage($bmp)
  $g.Clear([Drawing.Color]::White)
  if ($dark) {
    $g.FillRectangle([Drawing.SolidBrush]::new([Drawing.Color]::FromArgb(18,24,60)),0,0,164,$h)
    $g.TextRenderingHint = 'AntiAliasGridFit'
    $g.DrawString('Ranva',[Drawing.Font]::new('Segoe UI',20,[Drawing.FontStyle]::Bold),[Drawing.Brushes]::White,38,128)
    $g.DrawString('by Rainy',[Drawing.Font]::new('Segoe UI',11),[Drawing.Brushes]::Turquoise,50,166)
  }
  $g.InterpolationMode = 'HighQualityBicubic'
  $g.DrawImage($logo,[Drawing.Rectangle]::new($x,$y,$size,$size))
  $bmp.Save("$icons/$name.bmp",[Drawing.Imaging.ImageFormat]::Bmp)
  $g.Dispose()
  $bmp.Dispose()
}
New-RainyImage header 150 57 99 6 45 $false
New-RainyImage side 164 314 44 40 76 $true
New-RainyImage banner 493 58 440 6 46 $false
New-RainyImage dialog 493 312 44 40 76 $true
$logo.Dispose()
