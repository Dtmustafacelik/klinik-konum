# Dtmustafacelik hesabına yükleme

Bu klasörü kendi bilgisayarınıza indirin. GitHub’a `Dtmustafacelik` hesabıyla siz yükleyeceksiniz.

Repo adı tam olarak `klinik-konum` olmalıdır. Kartvizitteki QR şu adrese gider:

`https://dtmustafacelik.github.io/klinik-konum/konum.html`

## 1. GitHub’da repo açın

1. https://github.com adresine `Dtmustafacelik` hesabıyla girin.
2. Sağ üstten **+** → **New repository**.
3. Repository name: `klinik-konum`
4. **Public** seçin.
5. README, .gitignore ve license kutularını işaretlemeyin.
6. **Create repository** deyin.

## 2. Klasörü yükleyin

Bilgisayarınızda Terminal veya PowerShell açın. `klinik-konum` klasörünün içine girin, sonra şunları çalıştırın:

```bash
git init
git add .
git commit -m "Klinik konum QR"
git branch -M main
git remote add origin https://github.com/Dtmustafacelik/klinik-konum.git
git push -u origin main
```

GitHub kullanıcı adı ve şifre sorarsa `Dtmustafacelik` ile giriş yapın. Şifre yerine GitHub’ın istediği kişisel erişim anahtarını kullanın. Bu anahtarı sohbete yazmayın.

## 3. Siteyi açın

1. Repoda **Settings** → **Pages** bölümüne girin.
2. **Build and deployment** altında Source olarak **GitHub Actions** seçin.
3. **Actions** sekmesinde “GitHub Pages” işinin yeşil bitmesini bekleyin.
4. Telefonda şu adresi açın: `https://dtmustafacelik.github.io/klinik-konum/konum.html`

Harita açılıyorsa kartvizitin arka yüzünü `baski/arka-yuz-85x55.pdf` veya `baski/arka-yuz-85x55.png` dosyasından bastırın.
