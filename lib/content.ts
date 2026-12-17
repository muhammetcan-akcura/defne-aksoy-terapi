// Sitenin tüm içeriği burada. Başka bir danışan için siteyi uyarlarken çoğunlukla yalnızca bu dosyayı değiştirmeniz yeterli.

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
// Netlify build sırasında sitenin ana adresini URL değişkeninde verir
const netlifyUrl = process.env.URL

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? netlifyUrl ?? (vercelUrl ? `https://${vercelUrl}` : 'http://localhost:3000'),
  name: 'Defne Aksoy',
  jobTitle: 'Klinik Psikolog',
  title: 'Defne Aksoy | Klinik Psikolog, Beylikdüzü ve Online Terapi',
  description:
    'Klinik psikolog Defne Aksoy ile Beylikdüzü’nde yüz yüze ya da online bireysel terapi, çift terapisi ve aile danışmanlığı. Ücretsiz 15 dakikalık ön görüşme için randevu alın.',
  keywords: [
    'psikolog',
    'Beylikdüzü psikolog',
    'Esenyurt psikolog',
    'Büyükçekmece psikolog',
    'Avcılar psikolog',
    'online terapi',
    'çift terapisi',
    'aile danışmanlığı',
    'kaygı',
    'psikolog İstanbul Avrupa yakası',
  ],
  phone: '0212 555 07 18',
  phoneIntl: '+902125550718',
  address: {
    street: 'Adnan Kahveci Mah.',
    district: 'Beylikdüzü',
    locality: 'Beylikdüzü',
    region: 'İstanbul',
    country: 'TR',
    mapsQuery: 'Adnan Kahveci Mahallesi Beylikdüzü İstanbul',
  },
  hours: [
    { label: 'Hafta içi', value: '10:00–20:00', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:00', closes: '20:00' },
    { label: 'Cumartesi', value: '10:00–15:00', days: ['Saturday'], opens: '10:00', closes: '15:00' },
  ],
  languages: ['Türkçe', 'İngilizce'],
  announcement: { text: 'Ocak dönemi online grup atölyesine kayıtlar açıldı, kontenjan 12 kişi.', link: '/#atolye', cta: 'Bilgi al →' },
}

// "Terapi" menüsünün alt başlıkları lib/services.ts'ten otomatik gelir.
export const nav = [
  { href: '/ucretler', label: 'Ücretler' },
  { href: '/#atolye', label: 'Atölyeler', badge: 'YENİ' },
  { href: '/blog', label: 'Blog' },
  { href: '/#divan', label: 'Divan podcast' },
  { href: '/hakkimda', label: 'Hakkımda' },
]

export type Slide = {
  tone: 's1' | 's2' | 's3'
  tag: string
  tagNote?: string
  heading: string
  text: string
  cta: { href: string; label: string; light?: boolean }
  img: { src: string; alt: string; w: number; h: number }
}

export const slides: Slide[] = [
  {
    tone: 's1',
    tag: 'Bireysel ve çift terapisi',
    heading: 'İlişkilerimiz, iç dünyamızın aynasıdır.',
    text: 'Kaygıdan evliliğe, aile içi gerginliklerden yalnızlığa; Beylikdüzü’ndeki ofiste ya da online, birlikte bakalım.',
    cta: { href: '#randevu', label: 'Randevu al', light: true },
    img: { src: '/svg/01-hero-terapi-odasi.svg', alt: 'Güneş ışığı alan bir terapi odasında iki koltuk, fincan ve salon bitkisi illüstrasyonu', w: 800, h: 1000 },
  },
  {
    tone: 's2',
    tag: 'Yeni atölye',
    tagNote: '11 Ocak’ta başlıyor',
    heading: 'Bayram sofrasında sınır koymak.',
    text: 'Geniş aile, beklentiler ve suçluluk duygusu üzerine üç haftalık online grup atölyesi.',
    cta: { href: '#atolye', label: 'Yerinizi ayırtın' },
    img: { src: '/svg/02-bayram-sofrasi-sinirlar.svg', alt: 'Bayram sofrasında kişisel sınırlarını koruyan birey illüstrasyonu', w: 800, h: 640 },
  },
  {
    tone: 's3',
    tag: 'Divan podcast',
    tagNote: 'Her pazartesi yeni bölüm',
    heading: 'Başkasının hikâyesinde kendinizi duyun.',
    text: 'Terapi odasına sık gelen sorular; isimleri ve ayrıntıları değiştirilmiş, izinli hikâyeler üzerinden.',
    cta: { href: '#divan', label: 'Dinleyin' },
    img: { src: '/svg/03-divan-podcast.svg', alt: 'Divan podcast mikrofonu ve ses dalgaları illüstrasyonu', w: 960, h: 600 },
  },
]

export const topics = [
  { img: '/svg/02-bayram-sofrasi-sinirlar.svg', title: 'Aile ve sınırlar', sub: 'Geniş aile, beklentiler', href: '/aile-terapisi' },
  { img: '/svg/06-cift-terapisi.svg', title: 'Evlilik ve çift', sub: 'İletişim, kriz, aldatılma', href: '/cift-terapisi' },
  { img: '/svg/09-konu-kaygi.svg', title: 'Kaygı', sub: 'Huzursuzluk, panik', href: '/bireysel-terapi/kaygi-anksiyete' },
  { img: '/svg/10-konu-tukenmislik.svg', title: 'Tükenmişlik', sub: 'İş, yorgunluk, anlam', href: '/bireysel-terapi' },
  { img: '/svg/11-konu-ebeveynlik.svg', title: 'Ebeveynlik', sub: 'Çocuk ve ergenle ilişki', href: '/aile-terapisi/ebeveyn-danismanligi' },
  { img: '/svg/12-konu-yas-ve-kayip.svg', title: 'Yas ve kayıp', sub: 'Ölüm, ayrılık, deprem', href: '/bireysel-terapi/yas' },
  { img: '/svg/13-konu-yalnizlik.svg', title: 'Yalnızlık ve depresyon', sub: 'Kalabalıkta yalnız olmak', href: '/bireysel-terapi/depresyon' },
  { img: '/svg/14-konu-gurbet-ve-goc.svg', title: 'Gurbet ve göç', sub: 'Yurt dışından online', href: '/online-terapi' },
]

export const podcast = {
  name: 'Divan',
  text: 'Defne Aksoy’la ilişkiler, aile ve bugünün Türkiye’sinde birlikte yaşamak üzerine haftalık sohbetler. Bölümlerdeki hikâyelerin isimleri ve ayrıntıları değiştirilmiştir.',
  platforms: ['Spotify', 'YouTube', 'Apple Podcasts'],
  episodes: [
    { title: 'Annem hâlâ odamı topluyor', text: 'Otuz dört yaşında, ailesinin yanında yaşayan bir danışan: aynı evde yetişkin olmak ve ayrışmak mümkün mü?', date: '14 Aralık 2026', length: '41 dk' },
    { title: 'Düğünü kim istedi?', text: 'Nişan, düğün masrafları ve iki ailenin beklentileri arasında sıkışan bir çift.', date: '7 Aralık 2026', length: '47 dk' },
    { title: 'Gitmek mi, kalmak mı?', text: 'Yurt dışından iş teklifi alan ve bunu ailesine nasıl söyleyeceğini bilemeyen biri.', date: '30 Kasım 2026', length: '38 dk' },
  ],
}

export const about = {
  heading: 'Defne Aksoy, ilişkiler ve aile dinamikleri üzerine çalışan bir klinik psikolog.',
  text: 'Bireyler, çiftler ve ailelerle çalışıyor; özellikle geniş aile ilişkileri, evlilik, ebeveynlik ve yurt dışına taşınma deneyimleri üzerine yoğunlaşıyor. Sistemik aile terapisi ve duygu odaklı çift terapisi yaklaşımlarını kullanıyor.',
  ways: [
    { title: 'Beylikdüzü', sub: 'Yüz yüze görüşmeler, metrobüse yakın' },
    { title: 'Online', sub: 'Türkiye ve yurt dışından' },
    { title: 'Türkçe ve İngilizce', sub: 'Seans dilleri' },
  ],
}

// Ana sayfadaki hizmet kartlarının kısa metinleri. Hizmet sayfalarının kendisi lib/services.ts içinde.
export const cardText: Record<string, string> = {
  'bireysel-terapi': 'Kaygı, depresyon, travma ve yaşam geçişleri için haftalık seanslar.',
  'cift-terapisi': 'İletişim döngülerini görmek ve yeniden bağ kurmak için.',
  'aile-terapisi': 'Ebeveynler, yetişkin çocuklar ve geniş aileyle ortak görüşme.',
  'cocuk-ergen-psikolog': 'Çocuk, ergen ve sınav kaygısı; ebeveyn görüşmeleriyle birlikte.',
  'online-terapi': 'Türkiye’nin her yerinden ve yurt dışından şifreli görüntülü görüşme.',
  'psikolojik-testler': 'WISC-IV zeka testi, yazılı rapor ve geri bildirim görüşmesi.',
}

// Beylikdüzü'nün mahalleleri (ana sayfadaki Ulaşım bölümü)
export const mahalleler = ['Adnan Kahveci', 'Barış', 'Büyükşehir', 'Cumhuriyet', 'Dereağzı', 'Gürpınar', 'Kavaklı', 'Marmara', 'Sahil', 'Yakuplu']

export const workshop = {
  title: 'Bayram sofrasında sınır koymak',
  tag: 'Online grup atölyesi',
  dates: '11, 18 ve 25 Ocak',
  startDate: '2027-01-11T20:00:00+03:00',
  endDate: '2027-01-25T21:30:00+03:00',
  text: '“Ne zaman evleniyorsun?”, “Neden bu kadar az geliyorsunuz?” Aile sevgisini kaybetmeden kendi alanınızı korumayı birlikte çalışıyoruz.',
  points: [
    'Üç hafta, pazar akşamları 20:00’de 90 dakika',
    'En fazla 12 kişilik küçük grup, kamera açmak isteğe bağlı',
    'Her hafta çalışma kâğıtları ve kısa ev ödevleri',
    'Kapanışta isteyenlere 20 dakikalık bireysel görüşme',
  ],
  price: 2400,
  seats: 12,
  taken: 8,
}

export const formatTL = (n: number) => `${n.toLocaleString('tr-TR')} ₺`
