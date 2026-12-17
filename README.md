# Defne Aksoy, psikolog demo sitesi (Next.js)

Next.js 16 (App Router) ve TypeScript ile yazılmış, Beylikdüzü odaklı çok sayfalı psikolog sitesi. Sayfa yapısı Topical Map'e göre kuruldu.

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Sayfa yapısı

| Sayfa | Adres | İçerik dosyası |
|---|---|---|
| Ana sayfa ("Beylikdüzü psikolog") | `/` | `app/page.tsx`, `lib/content.ts` |
| 6 hizmet sayfası | `/bireysel-terapi`, `/cift-terapisi` ... | `lib/services.ts` |
| 16 alt hizmet sayfası | `/bireysel-terapi/panik-atak` ... | `lib/services.ts` |
| Ücretler, Hakkımda | `/ucretler`, `/hakkimda` | `app/ucretler`, `app/hakkimda` |
| Lokasyon sayfaları | `/esenyurt-psikolog`, `/avcilar-psikolog` | `lib/locations.ts` |
| Blog | `/blog`, `/blog/[yazi]` | `lib/blog.ts` |

- Yeni hizmet ya da blog yazısı eklemek için ilgili dosyaya bir kayıt eklemek yeterli. Sayfa, menü, sitemap, iç linkler ve schema otomatik üretilir.
- Metinlerde `[link metni](/adres)` ve `**kalın**` yazılabilir. Yayında olmayan bir sayfaya verilen link otomatik olarak düz metne döner.
- **Koşullu sayfalar:** EMDR, cinsel terapi, çocuk ve ergen, oyun terapisi, psikolojik testler ve WISC sayfaları yalnızca psikolog ilgili eğitimi belgeleyebiliyorsa yayında olmalı. `lib/services.ts` içindeki `KOSULLU_SAYFALAR_YAYINDA = false` ile hepsi menüden, sitemap'ten ve linklerden kalkar.
- Her sayfanın sonunda randevu formu, her içerik sayfasında yazar kutusu (`/hakkimda`'ya link), sayfa yolu (breadcrumb) ve SSS bulunur.

## İçeriği değiştirme

Yazıların, fiyatların, adresin, telefonun, konuların ve podcast bölümlerinin hepsi `lib/content.ts` dosyasında.
Başka bir psikolog, diyetisyen ya da fizyoterapist için uyarlarken çoğunlukla yalnızca bu dosya ile `public/img` klasöründeki fotoğrafları değiştirmek yeterli.

- Renkler: `app/globals.css` dosyasının başındaki `:root` değişkenleri (`--ind`, `--lil`, `--sage`, `--pink`)
- Fontlar: `app/layout.tsx` (Newsreader ve Inter, `next/font` ile kendi sunucunuzdan servis edilir)
- Paylaşım görseli: `public/og.jpg` (1200x630)
- Favicon: `app/icon.svg`

## SEO

| Ne | Nerede |
|---|---|
| Başlık, açıklama, anahtar kelimeler, canonical, Open Graph, Twitter kartı, robots | `app/layout.tsx` (`metadata`) |
| Yapılandırılmış veri (schema.org): WebSite, Person, MedicalBusiness/LocalBusiness, Event (atölye), PodcastSeries | `components/JsonLd.tsx` |
| Sayfa bazında: BreadcrumbList, Service, FAQPage, BlogPosting, ProfilePage | `components/Breadcrumbs.tsx`, `ServicePage.tsx`, `FaqList.tsx`, `app/blog/[slug]` |
| Sayfa başlığı, açıklama, canonical | `lib/routes.ts` (`pageMeta`) |
| `/sitemap.xml` | `app/sitemap.ts` |
| `/robots.txt` | `app/robots.ts` |
| `/manifest.webmanifest` | `app/manifest.ts` |

Ek olarak: `lang="tr"`, her sayfada tek bir `h1`, tüm görsellerde `next/image` (AVIF/WebP, lazy-load, doğru boyut) ve açıklayıcı `alt` metinleri var.

**Yayına almadan önce:** `.env.example` dosyasını `.env.local` olarak kopyalayıp `NEXT_PUBLIC_SITE_URL` değerine gerçek alan adını yazın.
Canonical, sitemap ve Open Graph linkleri bu adresten üretilir. Vercel'de bu değişken tanımlı değilse projenin production adresi otomatik kullanılır.

## Demo olan kısımlar

- Randevu formu ve bülten kaydı hiçbir yere gönderim yapmaz. Gerçek kullanım için `components/BookingForm.tsx` içindeki `submit` fonksiyonuna bir API route veya form servisi (ör. e-posta, WhatsApp, CRM) bağlanmalı.
- Kişi, eğitim bilgileri, adres, telefon, podcast ve fiyatlar örnektir.
- Blog yazıları ve hizmet metinleri yayına almadan önce gerçek psikolog tarafından okunup kendi deneyimiyle güncellenmeli (YMYL içerik).
