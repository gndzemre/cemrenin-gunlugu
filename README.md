# cemrenin-gunlugu

Tek sayfalık statik site. Build adımı yok — `index.html` doğrudan servis edilir.

## Yerelde açmak

```
python -m http.server 8080
```

sonra `http://localhost:8080`

## Yayın

Statik dosya barındıran her yere değişmeden gider: GitHub Pages · Cloudflare Pages ·
Coolify (static). Kök dizin = repo kökü.

## Not

`robots.txt` ve `<meta name="robots" content="noindex, nofollow">` bilinçlidir —
sayfa arama motorlarında çıkmasın diye. Kaldırma, link ile paylaşılıyor.
