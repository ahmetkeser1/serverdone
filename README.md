# Serverdone · Landing ve giriş/kayıt prototipi

Tıklanabilir prototip: landing, kayıt (bireysel ve kurumsal), giriş, şifre sıfırlama ve e-posta doğrulama. Arka uç yok; veriler sahte ve yalnızca tarayıcıda (`localStorage`) durur. Sunucu paneli ve kurulum akışı kapsam dışı.

## Çalıştırma

Node 22 veya üstü gerekir.

```bash
npm install
npm run dev
```

`npm run build` tip denetimi yapar ve `dist/` klasörünü üretir. Yollar göreli olduğu için `dist/` herhangi bir statik barındırmaya, alt klasöre de konabilir. Derlenmiş hali `npm run preview` ile açılır; `index.html` dosyasına çift tıklamak yetmez, bir sunucu gerekir.

## Yayın

`main` dalına her push'ta `.github/workflows/pages.yml` siteyi derleyip GitHub Pages'e yayınlar: `https://ahmetkeser1.github.io/serverdone/`. Bir kez yapılacak ayarlar:

1. Settings → General → Default branch: `main`
2. Settings → Pages → Source: **GitHub Actions**

Site herkese açıktır; arama motorları için `noindex` etiketi ve her ekranda prototip şeridi vardır.

## Rotalar

HashRouter kullanılır; adresler `#/signup` biçimindedir.

| Rota | Ekran |
| --- | --- |
| `/` | Landing |
| `/signup` | Hesap türü |
| `/signup/details` | Kişisel bilgiler |
| `/signup/company` | Şirket bilgileri (yalnızca Company) |
| `/verify` | E-posta doğrulama |
| `/signin` | Giriş |
| `/forgot` | Şifremi unuttum |
| `/reset` | Yeni şifre |
| `/welcome` | Hesap hazır |

Ön koşulu eksik ekranlar doğru adıma yönlendirir; oturum açıkken giriş ve kayıt ekranları `/welcome` ekranına gider.

## Test bilgileri

| Ne | Değer |
| --- | --- |
| Demo hesap (kurumsal) | `elif@example.com` / `serverdone2026` |
| Doğrulama kodu | `123456` |
| Örnek VAT ID (Almanya) | `DE123456789` |
| Örnek vergi no (Türkiye) | 10 haneli herhangi bir sayı |

- Beş yanlış denemede giriş 60 saniye kilitlenir.
- Google ve GitHub gerçek bağlantı kurmaz. Kayıtta örnek profil doldurur; girişte o sağlayıcıyla açılmış hesaba, yoksa demo hesaba girer.
- VAT ID'nin yalnızca biçimi denetlenir; VIES sorgusu yapılmaz.
- Gerçek parola yazma: burada gerçek bir güvenlik yok.

## Prototip paneli

Shift+P ya da sağ alttaki turuncu nokta açar (bir alana yazarken Shift+P çalışmaz). Ekrana gider, demo hesapla doldurur, oturumu kapatır, verileri sıfırlar. Ekranların ihtiyaç duyduğu örnek veriyi kendisi hazırlar.

## Yapı

- `src/styles/tokens.css`: renk, köşe, gölge ve yazı tipi tokenları; tasarımın tek kaynağı
- `src/components/ui`: temel bileşenler; `form.tsx`: form parçaları
- `src/pages`: ekranlar
- `src/state/store.tsx`: sahte arka uç, oturum ve kayıt taslağı
- `src/lib`: doğrulama kuralları ve ülke listesi
- Fiyatlar kesinleşmedi; tek yerde, `src/pages/Landing.tsx` içindeki `SIZES` listesinde durur.
