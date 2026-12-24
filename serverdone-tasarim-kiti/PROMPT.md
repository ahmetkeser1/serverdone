# Serverdone · Landing ve giriş/kayıt prototipi — Claude Code prompt'u

> Bu metni olduğu gibi Claude Code'a ver. Çalışmaya başlamadan önce `serverdone-tasarim-kiti.zip` dosyasını repo köküne aç.

---

## Görev

`git@github.com:ahmetkeser1/serverdone.git` reposunda Serverdone için **yeni bir tıklanabilir prototip** kur. Prototip yalnızca şunları kapsar:

- **Landing page**
- **Kayıt (sign up)**: bireysel ve kurumsal ayrımı dahil
- **Giriş (sign in)**
- **Şifremi unuttum ve şifre sıfırlama**
- **E-posta doğrulama**

Sunucu paneli, kurulum akışı (Ready-made / Custom) ve sunucu sayfası bu prototipte **yok**. Kayıt ya da giriş bitince kullanıcı basit bir "hesabın hazır" ekranına düşer; orada akış biter.

Backend yok. Her şey sahte veriyle, tarayıcıda çalışır.

## Repo kuralları

- Önce repoyu klonla ve içinde ne olduğunu bana listele. **Eski ekranlardan ya da eski prototipten bir şey varsa repoya taşıma, yeniden kullanma.** Repoda zaten eski dosyalar varsa, silmeden önce listesini göster ve onayımı al.
- Repoda yalnızca bu prototipin dosyaları olacak.
- `serverdone-tasarim-kiti/` klasöründen yalnızca tasarım temellerini al: tokenlar, yazı tipleri, logo, `Art.tsx` (Logo, IsoServer), `ui/index.tsx` bileşenleri, `utils.ts`. Bunlar ekran değil, tasarım dilinin parçaları. Yerleştirdikten sonra kit klasörünü repodan kaldır.
- Yeni bir dal aç: `auth-prototype`. Commit'leri küçük ve anlamlı tut. **Push etmeden önce bana sor.**
- Kod yorumları ve README Türkçe olsun. Arayüz metinleri İngilizce olsun.

## Teknik yapı

- Vite + React + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`), tokenlar `tokens.css` içindeki `@theme inline` ile
- `react-router-dom`, **HashRouter** (statik barındırmada sorunsuz açılsın diye)
- `lucide-react` ikonlar, `motion` geçişler, `@radix-ui/react-dialog` ve `@radix-ui/react-dropdown-menu`, `sonner` bildirimler, `class-variance-authority` + `clsx` + `tailwind-merge`
- Durum için küçük bir React context yeterli. Oturumu ve tema seçimini `localStorage`'da tut.
- `vite.config.ts` içinde `base: "./"`.
- `npm run build` hatasız geçmeli ve TypeScript uyarısı kalmamalı.

## Tasarım dili (eskisiyle aynı)

Kitteki `tokens.css` tek doğru kaynak. Yeni renk uydurma.

- **Renkler:** ana renk mavi `--sd-primary` (#1D5BE8). Turuncu `--sd-accent` (#F27A1A) **yalnızca vurgu** içindir; örneğin "Recommended" rozeti ya da tek bir önemli işaret. Düğmeler mavi.
- **Tema:** açık, koyu ve sistem. Seçim `data-theme` ile yapılır; sağ üstte bir tema düğmesi olsun (Light / Dark / System).
- **Yazı tipleri:** başlıklar Google Sans Flex (`font-display`), metin Inter (`font-sans`), kod ve teknik değerler Google Sans Code (`font-mono`). Gövde metni 15 px, satır yüksekliği 24 px.
- **Boşluk:** her şey 8 px sistemine göre: 8, 16, 24, 32, 48, 64. Gestalt ilkelerine uy: ilgili öğeler yakın, farklı gruplar arasında net boşluk.
- **Köşe:** kartlar 8 px, düğme ve alanlar 6 px, büyük koyu paneller 12 px. Tailwind radius değişkenleri tokenlarda yarıya indirilmiş halde; onları kullan.
- **Gölge:** `shadow-sd-sm`, `shadow-sd-md`, `shadow-sd-lg`.
- **Görsel dil:** `IsoServer` izometrik sunucu çizimi, `bg-grid` arka plan ızgarası, koyu lacivert vurgu paneli (`from-[#0B1A47] to-[#142E7A]`).
- **Odak ve erişilebilirlik:** her etkileşimli öğede görünür odak halkası, klavyeyle tam kullanım, form hatalarında `role="alert"`, ikon düğmelerde `aria-label`.
- **Hareket:** ekran geçişleri 250 ms civarı, `prefers-reduced-motion` desteklenir.
- **Mobil:** önce masaüstünü kur, sonra 375 px genişlikte bozulmayacak şekilde uyarla.
- Ekran ve bölüm adlarında numara kullanma; yalnızca isimleriyle adlandır.

## Ürün bağlamı (metinler bununla tutarlı olsun)

Serverdone, kullanıcının amacına uygun sunucuyu Almanya'da açar, gereken yazılımı kurar ve tüm bağlantı bilgileriyle teslim eder. **Deploy yapmaz**; kullanıcının kodunu yüklemez. İki yol var:

- **Ready-made:** kullanıcı ne için istediğini söyler (website, web app, mobile app backend, CMS, AI agent, API…), Serverdone doğru yazılımı kurar.
- **Custom:** işletim sistemi, diller, veritabanları, proxy ve donanımı kullanıcı seçer.

Ödeme ön ödemeli kredi ile yapılır; kredi saatlik düşer. Boyutlar Small 39 €, Medium 78 €, Large 156 € (aylık, KDV hariç). Bu fiyatlar henüz kesin değil; landing'de "from 39 € a month" gibi tek bir yerde göster.

## Ekranlar ve akış

```
Landing ──Get started──▶ Sign up: account type ──▶ Your details ──(Company?)──▶ Company details ──▶ Verify e-mail ──▶ Account ready
   │                                                                     (Individual) ─────────────────▶ Verify e-mail
   └──Sign in──▶ Sign in ──▶ Account ready
                    ├──Forgot password──▶ Reset link sent ──▶ Set a new password ──▶ Sign in
                    └──(e-posta doğrulanmamışsa)──▶ Verify e-mail
```

Rotalar: `/`, `/signup`, `/signup/details`, `/signup/company`, `/verify`, `/signin`, `/forgot`, `/reset`, `/welcome`.

### Landing

Tek sayfa, bölümler sırayla:

1. **Header:** logo; `How it works`, `Pricing`, `FAQ` çapa bağlantıları; tema düğmesi; `Sign in` (ikincil) ve `Get started` (birincil).
2. **Hero:** başlık, kısa açıklama, `Get started` ve `Sign in` düğmeleri. Yanında büyük `IsoServer` çizimi, `bg-grid` zemin. Altında üç kısa güven maddesi: "Built in Germany · EU data protection", "Ready in about three minutes", "Every password handed to you".
   Başlık önerisi: **"Your server, ready for the job."** Alt metin: "Tell us what it's for, or choose everything yourself. Serverdone builds it in Germany and hands it to you with every password."
3. **Two ways to start:** Ready-made ve Custom için yan yana iki kart; her birinde 3 madde. Ready-made kartında küçük turuncu "Most people" rozeti.
4. **How it works:** üç adım: Choose → We build it → You get the keys. İkon ve kısa metinle.
5. **What's included:** nightly backups, monitoring, security updates, firewall, free TLS, real-person help. Altılı ızgara.
6. **Pricing:** üç boyut kartı, "Paid from prepaid credits, hour by hour. No free trial." notu, `Get started` düğmesi.
7. **FAQ:** 4–5 soru (Do you upload my code? → No…; Where are servers? → Germany; How do I pay? → prepaid credits, card; Can I get a refund? → within 14 days…). Açılır-kapanır liste.
8. **Footer:** logo, kısa bağlantılar, telif satırı.

Landing'deki tüm `Get started` düğmeleri `/signup` ekranına, `Sign in` düğmeleri `/signin` ekranına gider. Header oturum açıksa `Sign in` yerine kullanıcı adını ve `Open dashboard` düğmesini gösterir; bu düğme `/welcome` ekranına gider.

### Auth düzeni (tüm giriş/kayıt ekranları)

İki sütunlu bölünmüş düzen:

- **Sol:** form, en fazla 440 px genişlik, üstte logo, sağ üstte tema düğmesi, kayıt adımlarında ince bir adım göstergesi.
- **Sağ:** koyu lacivert panel, `IsoServer` çizimi ve kısa bir değer cümlesi.

Mobilde sağ panel gizlenir.

### Sign up · account type

- **Başlık:** "Create your account"
- **Soru:** "Who is this account for?"
- İki büyük seçim kartı:
  - **Individual**: "For you, a freelancer or a side project. Invoices in your name."
  - **Company**: "For a business. Invoices with your company details and VAT ID; invite your team."
- Seçim yapılmadan `Continue` uyarı verir.
- Altta "Already have an account? Sign in".

### Sign up · your details

- Google ve GitHub ile devam düğmeleri; altında "or with e-mail" ayracı.
- **Alanlar:**
  - Full name
  - E-mail (kurumsal seçildiyse etiket "Work e-mail" olsun)
  - Password: göster/gizle düğmesi ve canlı kural listesi (en az 10 karakter, bir harf, bir rakam)
- "I agree to the Terms and the Privacy Policy" onay kutusu zorunlu. Pazarlama e-postası için ayrı, boş gelen bir kutu olsun.
- **Doğrulama:** alan terk edilince yapılır. Hata metni alanın altında, kırmızı ve açıklayıcı olsun ("Type a valid e-mail, like name@company.com").
- Google/GitHub seçilirse ad ve e-posta dolu gelir, şifre adımı atlanır.
- **Sonraki ekran:** Individual için Verify e-mail, Company için Company details.

### Sign up · company details

Yalnızca Company seçildiyse görünür.

- **Başlık:** "About your company"
- **Alanlar:**
  - Company name: zorunlu
  - Country: zorunlu, aranabilir liste. Türkiye ve Almanya üstte, sonra AB ülkeleri, sonra diğerleri.
  - Vergi alanları ülkeye göre değişir:
    - **AB ülkeleri:** "VAT ID" (örn. DE123456789), biçim kontrolü ve "We check it in the EU VIES system" notu. Geçerliyse "Reverse charge applies; invoices without German VAT" bilgisi.
    - **Türkiye:** "Tax office" ve "Tax number" (10 hane).
    - **Diğer:** "Tax ID", isteğe bağlı.
  - Billing address: street and number, postal code, city; zorunlu.
  - Invoice e-mail: varsayılan olarak hesap e-postası, değiştirilebilir.
  - Team size: isteğe bağlı çipler: Just me, 2–10, 11–50, 50+.
- **Sağ panel:** girilen şirket bilgilerini canlı bir "fatura önizlemesi" kartı olarak gösterir.
- **Düğmeler:** `Continue` ve `Back`.

### Verify e-mail

- "We sent a 6-digit code to …" metni ve e-postayı değiştirme bağlantısı.
- Altı ayrı hane kutusu:
  - otomatik ilerler
  - yapıştırınca hepsini doldurur
  - Backspace geri gider
- **"Resend code":** 30 saniyelik geri sayımdan sonra açılır.
- **Prototip yardımcısı:** "Fill in a test code" bağlantısı. Doğru kod `123456`; başka kod girilince "That code isn't right" hatası çıkar.
- Doğru kodla `/welcome` ekranına gider.

### Account ready (`/welcome`)

- `IsoServer` (onay rozetiyle) ve "Your account is ready, {first name}".
- Kurumsalsa şirket adını ve "You can invite your team later" notunu göster.
- `Build your first server` düğmesi: bu prototipte "Coming next in the prototype" bildirimi gösterir.
- `Sign out` bağlantısı.

### Sign in

- Google / GitHub, ardından e-mail ve password alanları; "Forgot password?" bağlantısı.
- "Keep me signed in" onay kutusu.
- **Hata durumları:**
  - yanlış şifre: "E-mail or password isn't right"
  - 5 yanlış denemede 60 saniyelik kilit
  - doğrulanmamış hesap: Verify e-mail ekranına yönlendir
- **Prototip yardımcısı:** "Use the demo account" bağlantısı. Demo hesap `elif@example.com` / `serverdone2026` olsun ve kurumsal bir hesap olsun.

### Forgot / reset password

- **Forgot:** e-posta alanı. Gönderince, hesap olsa da olmasa da aynı mesaj çıkar ("If an account exists for …, we sent a reset link").
- **Reset:** yeni şifre ve tekrarı, aynı kural listesiyle. Başarılı olunca `/signin` ekranına bildirimle döner.

## Prototip yardımcıları

- Shift+P ile açılan küçük bir **prototip paneli** (Türkçe):
  - ekrana git
  - demo hesapla doldur
  - oturumu kapat
  - verileri sıfırla
- Sağ alttaki turuncu nokta paneli açar.
- Bu panel ürünün parçası değil; açıkça "Prototip" diye etiketlensin.

## Bitirdiğinde

1. `npm run build` çalıştır; hata ve uyarı kalmasın.
2. Bütün akışı tarayıcıda dene:
   - landing → bireysel kayıt → doğrulama → welcome
   - landing → kurumsal kayıt (Almanya + VAT ID ve Türkiye + vergi no) → doğrulama → welcome
   - sign in hataları
   - şifremi unuttum
   - açık / koyu tema
   - 375 px mobil genişlik
3. README'ye (Türkçe) nasıl çalıştırılacağını, rotaları ve test bilgilerini yaz.
4. Ekran görüntüleriyle kısa bir özet ver ve push için onay iste.
