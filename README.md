# Kartvizit konum QR

Kartvizitteki QR kod sabit bir sayfaya gider. O sayfa ziyaretçiyi güncel klinik konumuna yönlendirir. Klinik değişince kart yeniden basılmaz; yalnızca hedef güncellenir.

Bu proje sunucu çalıştırmaz. Ücretli bir servis de kullanmaz. Yayınlanan şey düz dosyalardır.

## Nasıl çalışır

1. QR kod `konum.html` adresini açar.
2. `konum.html`, `hedef.json` içindeki konumu okur.
3. iPhone ve iPad Apple Haritalar’a, diğer cihazlar Google Haritalar’a gider. İki bağlantı da sayfada durur.

`hedef.json` örneği:

```json
{
  "klinik": "Diş Hekimi Gülten Şipal",
  "adres": "Raufbey, Musa Şahin Blv. No:172 D:A, 80020 Osmaniye Merkez/Osmaniye",
  "harita": "https://www.google.com/maps?q=Di%C5%9F+Hekimi+G%C3%BClten+%C5%9Eipal,+mahhallesi,+Raufbey,+Musa+%C5%9Eahin+Blv.+No:172+D:A,+80020+Osmaniye+Merkez/Osmaniye&ftid=0x152f21bc1ffb0a93:0x27e8b672199449d8",
  "enlem": 37.0708755,
  "boylam": 36.2399728
}
```

- `harita` doluysa yalnızca Google Haritalar bağlantısı kabul edilir.
- `harita` boşsa `adres` ile Haritalar araması açılır.
- Apple Haritalar bağlantısı `enlem` ve `boylam` ile açılır. Adres metni Apple’da yanlış kapı numarasına düşebildiği için koordinat gerekir.

## Adres değişince

1. `public/hedef.json` dosyasını yeni klinik bilgisiyle güncelleyin.
2. Aynı ücretsiz yayını yenileyin.
3. Kartvizitteki QR kodu değiştirmeyin.

## Yerelde çalıştırma

```bash
npm install
npm run dev
```

Üretim dosyaları:

```bash
npm run build
npm run preview
```

`dist` klasörünü ücretsiz bir statik yayına koyun. QR, yayındaki `konum.html` adresini göstermelidir. Yerel adres kartvizite basılmaz.

## Baskı dosyaları

`baski/` klasöründe ön ve arka yüz ayrı ayrı durur:

- `on-yuz-85x55.png` ve `on-yuz-85x55.pdf`
- `arka-yuz-85x55.png` ve `arka-yuz-85x55.pdf`

Ölçü 85 × 55 mm, 600 DPI. Arka yüzdeki QR şu adrese gider:

`https://dtmustafacelik.github.io/klinik-konum/konum.html`

GitHub hesabı `Dtmustafacelik`, depo adı `klinik-konum` olmalıdır. Hesap veya depo adı değişirse QR yeniden üretilmelidir.

## GitHub Pages ile yayın

1. GitHub’da `Dtmustafacelik` hesabıyla yeni bir public repo açın. Adı tam olarak `klinik-konum` olsun.
2. Bu projedeki dosyaları o repoya yükleyin. `baski/` klasörü baskı içindir; sitenin çalışması için `package.json`, `src`, `public`, `index.html` ve `konum.html` gerekir.
3. GitHub’da repoyu açın, **Settings** → **Pages** bölümüne girin.
4. **Build and deployment** altında Source olarak **GitHub Actions** seçin.
5. **Actions** sekmesinde “GitHub Pages” işinin yeşil bitmesini bekleyin.
6. Site adresi `https://dtmustafacelik.github.io/klinik-konum/` olur. Yönlendirme adresi `https://dtmustafacelik.github.io/klinik-konum/konum.html` olur.
7. Bu adresi telefonda açın. Harita açılıyorsa kartviziti bastırın.
8. Klinik değişince yalnızca `public/hedef.json` dosyasını güncelleyip GitHub’a gönderin. QR aynı kalır.
