Add-Type -AssemblyName System.Drawing
foreach($s in @('asphalt_02','asphalt_04','herringbone_pavement','leafy_grass','kloofendal_48d_partly_cloudy_puresky','qwantani_night_puresky','qwantani_afternoon_puresky')){
$img=[System.Drawing.Image]::FromFile((Resolve-Path "$s.jpg"))
$w=[Math]::Min(4096,$img.Width)
$b=[Drawing.Bitmap]::new($w,[int]($img.Height*$w/$img.Width))
$g=[Drawing.Graphics]::FromImage($b)
$g.InterpolationMode=[Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.DrawImage($img,0,0,$b.Width,$b.Height)
$b.Save((Join-Path $PWD "$s.tex"),[Drawing.Imaging.ImageFormat]::Jpeg)
$g.Dispose()
$b.Dispose()
$img.Dispose()
}
