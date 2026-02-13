# Pizza Park 42 Web

Basit statik web sitesi + admin panel.

## Çalıştırma

Yerelde bir web sunucusu ile aç:

```bash
npx serve .
```

Sonra tarayıcıda `http://localhost:3000` adresini aç.

## Admin Panel

- Yol: `/admin/index.html`
- Şifre: `Aa13579.`

Admin panelde yapılan değişiklikler tarayıcıda (localStorage) saklanır. Kalıcı yapmak için:

1. Admin panelde `JSON İndir` ile `data.json` dosyasını indir.
2. Sunucudaki `data/data.json` dosyasını bu dosya ile değiştir.

## Veri Dosyası

- `data/data.json`

Menü ve kampanyalar buradan beslenir.
