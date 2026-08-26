# Cloudflare media setup

The portfolio resolves every large visual through `VITE_MEDIA_BASE_URL`. Without
that variable, Vite serves the files from `public/portfolio`. In production, set:

```env
VITE_MEDIA_BASE_URL=https://media.jenial.fr
```

## R2 object layout

Upload the contents of `public/portfolio` to the same keys in the R2 bucket:

```text
portfolio/hero-film-web.mp4
portfolio/hero-poster.png
portfolio/declics-runner.jpg
portfolio/declics-night.jpg
portfolio/declics-storyboard-family.jpg
portfolio/declics-family-final.jpg
portfolio/declics-controlnet.jpg
portfolio/declics-comfyui-full.png
portfolio/declics-style-conditioning.jpg
portfolio/jenial-studio.jpg
portfolio/jenial-editing.png
portfolio/cinemia-suite.jpg
portfolio/mizik-xr.jpg
portfolio/inra-vr.jpg
portfolio/inra-drone-rig.png
portfolio/showreel-360.jpg
```

Use the custom domain `media.jenial.fr` for the public bucket. Configure CORS for
`https://jenial.fr` and `https://www.jenial.fr` with `GET` and `HEAD`, and expose
`Content-Length`, `Content-Range`, `Accept-Ranges`, and `ETag`. These headers let
the browser seek through video files and cache them correctly.

The 371 MB 4K master stays outside Git. The tracked web delivery keeps the
3840 × 2160 frame and audio in a browser-compatible H.264/AAC file; the page
starts it muted to satisfy autoplay rules and exposes a speaker control that
enables sound without restarting it.
