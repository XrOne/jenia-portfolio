param(
    [string]$SourcePath = (Join-Path $PSScriptRoot "..\public\portfolio\hero-poster.png"),
    [string]$OutputPath = (Join-Path $PSScriptRoot "..\public\social-card-portfolio.jpg")
)

Add-Type -AssemblyName System.Drawing

$width = 1200
$height = 627
$source = [System.Drawing.Image]::FromFile((Resolve-Path -LiteralPath $SourcePath))
$bitmap = New-Object System.Drawing.Bitmap($width, $height)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)

try {
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    $targetRatio = $width / $height
    $sourceRatio = $source.Width / $source.Height

    if ($sourceRatio -gt $targetRatio) {
        $cropWidth = [int]($source.Height * $targetRatio)
        $cropHeight = $source.Height
        $cropX = [int](($source.Width - $cropWidth) / 2)
        $cropY = 0
    } else {
        $cropWidth = $source.Width
        $cropHeight = [int]($source.Width / $targetRatio)
        $cropX = 0
        $cropY = [int](($source.Height - $cropHeight) / 2)
    }

    $destination = New-Object System.Drawing.Rectangle(0, 0, $width, $height)
    $crop = New-Object System.Drawing.Rectangle($cropX, $cropY, $cropWidth, $cropHeight)
    $graphics.DrawImage($source, $destination, $crop, [System.Drawing.GraphicsUnit]::Pixel)

    $shadeRect = New-Object System.Drawing.Rectangle(0, 0, 790, $height)
    $shade = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        $shadeRect,
        [System.Drawing.Color]::FromArgb(244, 5, 6, 7),
        [System.Drawing.Color]::FromArgb(12, 5, 6, 7),
        [System.Drawing.Drawing2D.LinearGradientMode]::Horizontal
    )
    $graphics.FillRectangle($shade, $shadeRect)

    $white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $softWhite = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(218, 255, 255, 255))
    $coral = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(231, 121, 94))
    $rule = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(90, 255, 255, 255), 1)

    $brandFont = New-Object System.Drawing.Font("Cascadia Mono SemiBold", 18, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
    $nameFont = New-Object System.Drawing.Font("Bahnschrift SemiBold Condensed", 55, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
    $roleFont = New-Object System.Drawing.Font("Bahnschrift Condensed", 29, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
    $detailFont = New-Object System.Drawing.Font("Cascadia Mono", 15, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
    $urlFont = New-Object System.Drawing.Font("Cascadia Mono SemiBold", 15, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)

    $graphics.FillRectangle($coral, 54, 160, 5, 126)
    $graphics.DrawString("JENIAL", $brandFont, $white, 54, 48)
    $graphics.DrawLine($rule, 54, 92, 510, 92)

    $graphics.DrawString("CHARLES-HENRI", $nameFont, $white, 78, 151)
    $graphics.DrawString("MARRAUD DES GROTTES", $nameFont, $white, 78, 209)
    $graphics.DrawString("TECHNICAL ARTIST", $roleFont, $white, 78, 302)

    $graphics.DrawString("GENERATIVE SYSTEMS / FILMMAKING TOOLS / XR", $detailFont, $softWhite, 78, 368)
    $graphics.DrawString("FROM R&D TO PRODUCTION", $detailFont, $softWhite, 78, 399)

    $graphics.DrawLine($rule, 54, 531, 510, 531)
    $graphics.DrawString("JENIAL.FR", $urlFont, $white, 54, 554)

    $jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
        Where-Object { $_.MimeType -eq "image/jpeg" } |
        Select-Object -First 1
    $qualityEncoder = [System.Drawing.Imaging.Encoder]::Quality
    $encoderParameters = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $encoderParameters.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter($qualityEncoder, [long]92)

    $outputDirectory = Split-Path -Parent $OutputPath
    if (-not (Test-Path -LiteralPath $outputDirectory)) {
        New-Item -ItemType Directory -Path $outputDirectory | Out-Null
    }
    $bitmap.Save($OutputPath, $jpegCodec, $encoderParameters)
} finally {
    if ($encoderParameters) { $encoderParameters.Dispose() }
    if ($brandFont) { $brandFont.Dispose() }
    if ($nameFont) { $nameFont.Dispose() }
    if ($roleFont) { $roleFont.Dispose() }
    if ($detailFont) { $detailFont.Dispose() }
    if ($urlFont) { $urlFont.Dispose() }
    if ($rule) { $rule.Dispose() }
    if ($white) { $white.Dispose() }
    if ($softWhite) { $softWhite.Dispose() }
    if ($coral) { $coral.Dispose() }
    if ($shade) { $shade.Dispose() }
    $graphics.Dispose()
    $bitmap.Dispose()
    $source.Dispose()
}
