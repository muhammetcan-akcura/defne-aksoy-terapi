// Hizmet ve alt hizmet sayfalarının içeriği (Topical Map: bölüm 1 ve 2).
// Metinlerde [link metni](/adres) ve **kalın** yazılabilir. Yayında olmayan bir sayfaya verilen link otomatik olarak düz metne döner.

/**
 * "Koşullu" sayfalar (EMDR, cinsel terapi, çocuk-ergen, oyun terapisi, psikolojik testler, WISC) yalnızca psikolog
 * ilgili eğitimi ya da sertifikayı belgeleyebiliyorsa yayında olmalı. Demo için hepsi açık.
 * false yapıldığında bu sayfalar menüden, sitemap'ten ve tüm iç linklerden kalkar.
 */
export const KOSULLU_SAYFALAR_YAYINDA = true

/**
 * Çocuk ve ergen sayfaları (çocuk-ergen, ergen, oyun terapisi, sınav kaygısı, psikolojik testler, WISC).
 * Psikolog çocuk ve ergenlerle çalışmadığı için kapalı. Kapalıyken bu sayfalar ve bu sayfaları besleyen
 * blog yazıları menüden, sitemap'ten ve iç linklerden kalkar. Ebeveyn danışmanlığı yetişkinlerle yapıldığı için açık kalır.
 */
export const COCUK_ERGEN_YAYINDA = false

export type Section = { h: string; p?: string[]; ul?: string[] }
export type Faq = { q: string; a: string }

export type Service = {
  slug: string
  parent?: string
  kosullu?: boolean
  /** Çocuk ve ergen sayfası: COCUK_ERGEN_YAYINDA ile açılıp kapanır */
  cocuk?: boolean
  /** Menüde, kartlarda ve formdaki konu listesinde görünen kısa ad */
  name: string
  h1: string
  /** <title>; sonuna otomatik olarak " | Defne Aksoy" eklenir */
  title: string
  description: string
  lead: string
  img: string
  imgAlt: string
  price?: number
  length?: string
  sections: Section[]
  faqs: Faq[]
  /** Aynı üst sayfa altındaki ilgili alt sayfalar (slug) */
  siblings?: string[]
}

const all: Service[] = [
  // ───────────────────────── Ana hizmet sayfaları ─────────────────────────
  {
    slug: 'bireysel-terapi',
    name: 'Bireysel terapi',
    h1: 'Beylikdüzü’nde bireysel terapi',
    title: 'Beylikdüzü’nde Bireysel Terapi',
    description:
      'Kaygı, depresyon, panik atak, travma ve yaşam geçişleri için Beylikdüzü’nde yüz yüze ya da online bireysel terapi. Klinik psikolog Defne Aksoy ile ücretsiz ön görüşme.',
    lead: 'Kaygı, çökkün dönemler, ilişkiler ve hayattaki büyük geçişler için haftalık, 50 dakikalık görüşmeler. Beylikdüzü’ndeki ofiste ya da online.',
    img: '/img/p5.webp',
    imgAlt: 'Pencere önünde boş bir koltuk',
    price: 3000,
    length: '50 dk',
    sections: [
      {
        h: 'Bireysel terapi nasıl ilerler?',
        p: [
          'İlk iki görüşme tanışmaya ayrılır: sizi buraya getiren konu, geçmişiniz ve terapiden beklentileriniz. Bu görüşmelerin sonunda birlikte somut bir çalışma hedefi belirleriz. “Daha az kaygılı olmak” gibi genel bir istek, “metrobüse yeniden binebilmek” gibi gözlemlenebilir bir hedefe dönüşür.',
          'Görüşmeler genellikle haftada bir yapılır. Odaklı bir konu üzerinde kısa süreli çalışmalar 12-20 seans sürebilirken, yıllardır tekrar eden ilişki örüntüleri üzerinde çalışmak daha uzun sürer. Süreci her 6-8 haftada bir birlikte değerlendiririz. İlk seansta neler olduğunu merak ediyorsanız [ilk terapi seansı yazısına](/blog/ilk-terapi-seansi) göz atabilirsiniz.',
        ],
      },
      {
        h: 'Kullandığım yaklaşımlar',
        p: [
          'Kaygı, panik ve obsesyonlar gibi konularda etkinliği en çok araştırılmış yaklaşım olan bilişsel davranışçı terapiyi (BDT) temel alırım. İlişkiler, yas ve kendilik değeri gibi konularda duygu odaklı ve sistemik bakışla çalışırım. Hangi yöntemin kullanılacağına sizin ihtiyacınıza göre birlikte karar veririz.',
        ],
      },
      {
        h: 'Psikolog mu, psikiyatrist mi?',
        p: [
          'Psikolog konuşma temelli terapi yapar ve ilaç yazmaz. Psikiyatrist ise tıp doktorudur ve gerektiğinde ilaç tedavisi başlatır. Birçok durumda ikisi birlikte çalışır. Farkları ve kime ne zaman başvurulacağı [psikolog ve psikiyatrist farkı yazısında](/blog/psikolog-psikiyatrist-farki) ayrıntılı anlatılıyor.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Görüşmelerde anlattıklarım gizli kalır mı?',
        a: 'Evet. Görüşmelerde konuşulanlar meslek etiği ve KVKK kapsamında gizlidir. Tek istisna, sizin ya da bir başkasının hayatının ciddi tehlikede olduğu durumlardır.',
      },
      {
        q: 'Online ile yüz yüze görüşme arasında geçiş yapabilir miyim?',
        a: 'Evet. Birçok danışan çoğunlukla Beylikdüzü’ndeki ofise gelir, seyahat ya da hastalık dönemlerinde online devam eder.',
      },
      {
        q: 'Seansı iptal etmem gerekirse ne olur?',
        a: 'Görüşmeden en az 24 saat önce haber verdiğiniz iptaller ücretlendirilmez. Daha geç iptallerde seans ücreti alınır.',
      },
    ],
  },
  {
    slug: 'cift-terapisi',
    name: 'Çift terapisi',
    h1: 'Beylikdüzü’nde çift ve evlilik terapisi',
    title: 'Beylikdüzü’nde Çift ve Evlilik Terapisi',
    description:
      'Sürekli tekrar eden kavgalar, aldatılma, uzaklaşma ve evlilik krizleri için Beylikdüzü’nde çift terapisi ve evlilik danışmanlığı. Yüz yüze ya da online, 75 dakikalık görüşmeler.',
    lead: 'Aynı kavgayı tekrar tekrar yaşıyor, birbirinizden uzaklaştığınızı hissediyorsanız, çift terapisi iletişim döngünüzü dışarıdan görmenize yardım eder.',
    img: '/img/cift.webp',
    imgAlt: 'Yol kenarında yan yana oturan bir çift',
    price: 4200,
    length: '75 dk',
    sections: [
      {
        h: 'Çift terapisi kimler için?',
        ul: [
          'Aynı konularda tekrar tekrar kavga eden ya da artık hiç konuşamayan çiftler',
          'Aldatılma ya da güven kırılması yaşamış çiftler',
          'Çocuk sonrası, taşınma ya da iş kaybı gibi büyük değişikliklerde zorlanan çiftler',
          'Ailelerle ilgili beklentiler arasında sıkışan çiftler',
          'Ayrılmayı düşünen ve bu kararı sağlıklı vermek isteyen çiftler',
        ],
      },
      {
        h: 'Süreç nasıl işler?',
        p: [
          'İlk görüşmeyi birlikte yaparız. Ardından her biriniz için birer bireysel görüşme yapar, sonra ortak görüşmelere döneriz. Bu ilk dört görüşmenin sonunda ilişkinizde neyin tekrar ettiğine dair ortak bir resim çıkar.',
          'Duygu odaklı çift terapisi (EFT) yaklaşımıyla çalışırım. Bu yaklaşımda amaç kimin haklı olduğunu bulmak değil, kavgaların altındaki ihtiyacı görmektir: çoğu zaman biri peşinden gelir, diğeri geri çekilir ve ikisi de yalnız kalır. Sürecin nasıl ilerlediğini [çift terapisi nasıl işler yazısında](/blog/cift-terapisi-nasil-isler) anlattım.',
        ],
      },
      {
        h: 'Evlilik terapisi, evlilik danışmanlığı, ilişki terapisi',
        p: [
          'Bu ifadelerin hepsi aynı çalışmayı anlatır. Evli olmanız gerekmez: sözlü, nişanlı ya da birlikte yaşayan çiftlerle de aynı şekilde çalışırım. Evlenmeden önce konuşulması gereken konular için ayrı bir [evlilik öncesi danışmanlık](/cift-terapisi/evlilik-oncesi) programı var.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Eşim terapiye gelmek istemiyor, ne yapabilirim?',
        a: 'Önce tek başınıza başlayabilirsiniz. Bireysel görüşmelerde ilişkideki kendi payınızı ve eşinizi davet etmenin yollarını konuşuruz. Birçok çiftte ikinci kişi birkaç hafta sonra sürece katılır.',
      },
      {
        q: 'Terapist taraf tutar mı?',
        a: 'Hayır. Çift terapisinde danışan ilişkinin kendisidir. İkinizin de kendini duyulmuş hissetmesi sürecin temel kuralıdır.',
      },
      {
        q: 'Kaç seans sürer?',
        a: 'Çoğu çift 12-20 görüşmede belirgin bir değişim fark eder. Aldatılma sonrası çalışmalar genellikle daha uzun sürer.',
      },
    ],
  },
  {
    slug: 'aile-terapisi',
    name: 'Aile terapisi',
    h1: 'Beylikdüzü’nde aile terapisi ve aile danışmanlığı',
    title: 'Beylikdüzü’nde Aile Terapisi ve Aile Danışmanlığı',
    description:
      'Ebeveynler, yetişkin çocuklar ve geniş aileyle ortak görüşmeler. Beylikdüzü’nde sistemik aile terapisi ve aile danışmanlığı; yüz yüze ya da online.',
    lead: 'Aile içindeki gerginlikler çoğu zaman tek bir kişinin sorunu değildir. Aile terapisinde, herkesin içinde bulunduğu döngüye birlikte bakarız.',
    img: '/img/aile.webp',
    imgAlt: 'Sofrada birlikte yemek yiyen bir aile',
    price: 4800,
    length: '90 dk',
    sections: [
      {
        h: 'Aile terapisi kimler için?',
        ul: [
          'Ergen ve ebeveynleri arasında sürekli çatışma yaşayan aileler',
          'Yetişkin çocuklarıyla aynı evde yaşayan ve sınırları belirsizleşen aileler',
          'Geniş aileyle ilgili beklentiler yüzünden gerilen evlilikler',
          'Bir kayıp, hastalık ya da göç sonrası dengesi bozulan aileler',
          'Boşanma sonrası yeni düzene uyum sağlamaya çalışan aileler',
        ],
      },
      {
        h: 'Görüşmelere kim katılır?',
        p: [
          'Bu, konuya göre değişir. Bazen tüm aileyle, bazen yalnızca ebeveynlerle, bazen de bir ebeveyn ve yetişkin çocuğuyla görüşürüz. Kimlerin katılacağına ilk görüşmede birlikte karar veririz.',
          'Sorun çocuğunuzla ilgiliyse ve yalnızca ebeveynler olarak destek almak istiyorsanız, [ebeveyn danışmanlığı](/aile-terapisi/ebeveyn-danismanligi) size daha uygun olabilir.',
        ],
      },
      {
        h: 'Sistemik bakış',
        p: [
          'Sistemik aile terapisi, bir aile üyesinde görülen sorunun ailedeki ilişki örüntüleriyle nasıl beslendiğine bakar. Amaç suçlu aramak değil; herkesin biraz farklı davranabileceği küçük ama kalıcı değişiklikler bulmaktır.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Ailemden biri gelmek istemezse ne olur?',
        a: 'Görüşmelere gelmek isteyenlerle başlarız. Ailede bir kişinin değişmesi bile tüm sistemi etkiler.',
      },
      {
        q: 'Görüşmeler neden 90 dakika?',
        a: 'Birden fazla kişinin söz alabilmesi ve görüşmenin yarım kalmaması için aile görüşmeleri bireysel seanslardan daha uzun tutulur.',
      },
      {
        q: 'Kayınvalide ve kayınpeder sorunları için de çalışıyor musunuz?',
        a: 'Evet. Geniş aileyle sınır koymak en sık çalıştığım konulardan biri. Bu çalışma bazen çift görüşmesi, bazen aile görüşmesi biçiminde yapılır.',
      },
    ],
  },
  {
    slug: 'cocuk-ergen-psikolog',
    kosullu: true,
    cocuk: true,
    name: 'Çocuk ve ergen',
    h1: 'Beylikdüzü’nde çocuk ve ergen psikoloğu',
    title: 'Beylikdüzü’nde Çocuk ve Ergen Psikoloğu',
    description:
      'Beylikdüzü’nde çocuk ve ergenlerle terapi, sınav kaygısı ve ebeveyn görüşmeleri. Okul uyumu, öfke, kaygı ve ergenlik dönemi sorunlarında psikolojik destek.',
    lead: 'Çocuklar ve gençler zorlandıklarını çoğu zaman sözle değil davranışla anlatır. Bu davranışın ne anlattığını birlikte anlamaya çalışırız.',
    img: '/svg/11-konu-ebeveynlik.svg',
    imgAlt: 'Çocuğuyla oynayan bir ebeveyn',
    price: 3000,
    length: '50 dk',
    sections: [
      {
        h: 'Süreç nasıl başlar?',
        p: [
          'İlk görüşmeyi çocuk olmadan, yalnızca ebeveynlerle yaparız. Gelişim öyküsünü, okuldan gelen gözlemleri ve evde neler olduğunu dinlerim. Ardından çocukla ya da gençle tanışırız. Her 4-6 görüşmede bir ebeveynlerle değerlendirme görüşmesi yaparız.',
        ],
      },
      {
        h: 'Pedagog mu, çocuk psikoloğu mu?',
        p: [
          'Pedagog eğitim bilimleri alanında uzmanlaşmış kişidir ve öğrenme süreçleri ile okulla ilgili konularda destek verir. Kaygı, öfke, travma ya da duygusal zorluklar gibi konularda ise çocuk ve ergenlerle çalışma eğitimi almış bir klinik psikolog ile görüşmek daha uygundur. Hangi uzmanın size uygun olduğundan emin değilseniz ücretsiz ön görüşmede birlikte değerlendirebiliriz.',
        ],
      },
      {
        h: 'Hangi konularda destek veriyorum?',
        ul: [
          'Kaygı, korkular ve uyku sorunları',
          'Öfke nöbetleri ve davranış sorunları',
          'Okula başlama ve okul uyumu',
          'Sınav kaygısı (LGS, YKS)',
          'Boşanma, taşınma ya da kayıp sonrası uyum',
          'Ergenlikte içe kapanma, ekran kullanımı ve aile çatışmaları',
        ],
      },
    ],
    faqs: [
      {
        q: 'Çocuğuma psikoloğa gideceğini nasıl söylemeliyim?',
        a: 'Kısa ve dürüst bir açıklama en iyisidir: “Duygular hakkında konuşan ve oyun oynayan biriyle görüşeceğiz.” Ceza ya da “sorunlu olduğu için” gibi bir anlam yüklememek önemlidir.',
      },
      {
        q: 'Görüşmelerde anlatılanları bana aktaracak mısınız?',
        a: 'Genel gidişatı ve evde neler yapabileceğinizi paylaşırım; çocuğun ya da gencin anlattıklarının ayrıntısını paylaşmam. Güvenliğini tehlikeye atan bir durum olursa sizi mutlaka bilgilendiririm.',
      },
      {
        q: 'Hangi yaş aralığıyla çalışıyorsunuz?',
        a: '3-10 yaş için oyun terapisiyle, 12-18 yaş için ergen terapisiyle çalışıyorum. Daha küçük çocuklarda çoğunlukla ebeveyn danışmanlığı öneririm.',
      },
    ],
  },
  {
    slug: 'online-terapi',
    name: 'Online terapi',
    h1: 'Online terapi: Türkiye’den ve yurt dışından psikolojik destek',
    title: 'Online Terapi ve Online Psikolog',
    description:
      'Türkiye’nin her yerinden ve yurt dışından şifreli görüntülü görüşmeyle online terapi. Bireysel ve çift terapisi; Türkçe ve İngilizce seanslar.',
    lead: 'Türkiye’nin farklı şehirlerinden ve yurt dışından, evinizden ya da ofisinizden şifreli görüntülü görüşmeyle terapi.',
    img: '/img/p4.webp',
    imgAlt: 'Masada not alan bir kişi, yanında dizüstü bilgisayar ve fincan',
    price: 3000,
    length: '50 dk',
    sections: [
      {
        h: 'Online terapi kimler için uygun?',
        ul: [
          'Yurt dışında yaşayan ve kendi dilinde terapi almak isteyenler',
          'İş ya da çocuk bakımı nedeniyle ofise gelmesi zor olanlar',
          'Beylikdüzü dışında yaşayan ve uzun yol yapmak istemeyenler',
          'Hareket kısıtlılığı ya da kronik hastalığı olanlar',
        ],
      },
      {
        h: 'Kimler için uygun değil?',
        p: [
          'Kendinize zarar verme riskinin yüksek olduğu dönemlerde, ağır psikiyatrik belirtilerde ya da evde güvenli ve özel bir alan bulamıyorsanız yüz yüze görüşme ya da psikiyatri desteği daha doğru olur. Bunu ön görüşmede birlikte değerlendiririz.',
        ],
      },
      {
        h: 'Gizlilik ve teknik koşullar',
        p: [
          'Görüşmeler uçtan uca şifreli bir görüntülü görüşme platformu üzerinden yapılır ve kaydedilmez. Kulaklık kullanmanızı ve görüşme süresince başkalarının sizi duyamayacağı bir oda seçmenizi öneririm.',
          'Yurt dışından katılan danışanlarla görüşme saatlerini Türkiye saatine göre planlarız. Ödemeler banka havalesi ya da kartla yapılabilir.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Online terapi yüz yüze kadar etkili mi?',
        a: 'Kaygı, depresyon ve birçok konuda yapılan araştırmalar online terapinin yüz yüze terapiyle benzer sonuçlar verdiğini gösteriyor. En önemli etken, terapistle kurulan ilişkidir.',
      },
      {
        q: 'Çift terapisi online yapılabilir mi?',
        a: 'Evet. İki tarafın aynı odada, tek bir ekrandan katılması önerilir.',
      },
      {
        q: 'Hangi dillerde görüşme yapıyorsunuz?',
        a: 'Türkçe ve İngilizce.',
      },
    ],
  },
  {
    slug: 'psikolojik-testler',
    kosullu: true,
    cocuk: true,
    name: 'Psikolojik testler',
    h1: 'Beylikdüzü’nde psikolojik testler ve değerlendirme',
    title: 'Beylikdüzü’nde Psikolojik Testler ve WISC-IV',
    description:
      'Beylikdüzü’nde WISC-IV zeka testi ve psikolojik değerlendirme. Ön görüşme, test uygulaması, yazılı rapor ve geri bildirim görüşmesi.',
    lead: 'Psikolojik testler, gözlem ve görüşmeyle birlikte değerlendirildiğinde çocuğunuzun güçlü yanlarını ve desteğe ihtiyaç duyduğu alanları netleştirir.',
    img: '/svg/04-hakkimda-sistemik-terapi.svg',
    imgAlt: 'Masada kağıtlar ve kalem',
    price: 4500,
    length: 'Uygulama ve rapor',
    sections: [
      {
        h: 'Değerlendirme süreci',
        ul: [
          'Ebeveynle ön görüşme: neden değerlendirme istendiği ve gelişim öyküsü',
          'Test uygulaması: çocuğun dinç olduğu bir saatte, ortalama 60-90 dakika',
          'Yazılı rapor: puanlar, güçlü ve zayıf yönler, öneriler',
          'Geri bildirim görüşmesi: sonuçların ebeveynle birlikte konuşulması',
        ],
      },
      {
        h: 'Test sonucu tek başına tanı değildir',
        p: [
          'Bir test sonucu, öğrenme güçlüğü ya da dikkat eksikliği gibi durumların değerlendirilmesinde önemli bir parçadır ama tek başına tanı koymaz. Tanı gerektiren durumlarda raporu bir çocuk ve ergen psikiyatristiyle paylaşmanızı öneririm.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Okul rehberlik servisi test raporunu kabul eder mi?',
        a: 'Rapor, uygulayıcı sertifikası olan bir psikolog tarafından hazırlanır ve okul rehberlik servisleriyle paylaşılabilir. Resmi işlemler için gerekli olan raporlar ise Rehberlik ve Araştırma Merkezleri (RAM) ya da hastanelerden alınır.',
      },
      {
        q: 'Test ücretine neler dahil?',
        a: 'Ön görüşme, test uygulaması, yazılı rapor ve geri bildirim görüşmesi.',
      },
    ],
  },

  // ───────────────────────── Bireysel terapi alt sayfaları ─────────────────────────
  {
    slug: 'kaygi-anksiyete',
    parent: 'bireysel-terapi',
    name: 'Kaygı ve anksiyete',
    h1: 'Kaygı ve anksiyete için terapi',
    title: 'Kaygı ve Anksiyete Terapisi, Beylikdüzü',
    description:
      'Sürekli endişe, huzursuzluk, sosyal kaygı ve sağlık kaygısı için Beylikdüzü’nde ve online bilişsel davranışçı terapi. Klinik psikolog ile ücretsiz ön görüşme.',
    lead: 'Kafanızdaki “ya olursa” sesi gün boyu susmuyorsa yalnız değilsiniz. Kaygı, terapiye en iyi yanıt veren konulardan biridir.',
    img: '/img/kaygi.webp',
    imgAlt: 'Pencereden denize bakan bir kişinin silueti',
    sections: [
      {
        h: 'Kaygı ne zaman bir soruna dönüşür?',
        p: [
          'Kaygı, bizi tehlikeye hazırlayan doğal bir duygudur. Sorun, gerçek bir tehlike yokken de sürmesi, aylarca devam etmesi ve uykuyu, işi ya da ilişkileri etkilemeye başlamasıyla ortaya çıkar. Kesin değerlendirme bir uzmanla yapılan görüşmeyle olur.',
        ],
      },
      {
        h: 'Terapide nasıl çalışıyoruz?',
        p: [
          'Bilişsel davranışçı terapi (BDT), kaygı bozukluklarında etkinliği en çok araştırılmış yaklaşımdır. İlk aşamada kaygınızın hangi durumlarda tetiklendiğini ve sizi nasıl bir döngüye soktuğunu birlikte haritalarız. Sonra kaçınma davranışlarını adım adım azaltır, felaket senaryolarını sınamayı ve bedendeki gerginliği düzenlemeyi çalışırız.',
          'Çoğu danışan 12-20 haftalık görüşmede belirgin bir rahatlama fark eder. Süre, kaygının ne kadar zamandır devam ettiğine ve eşlik eden durumlara göre değişir.',
        ],
      },
      {
        h: 'Sosyal kaygı ve sağlık kaygısı',
        p: [
          'Topluluk önünde konuşmaktan ya da yargılanmaktan yoğun korku duymak sosyal kaygının, bedeninizdeki her değişikliği ciddi bir hastalık işareti olarak yorumlamak ise sağlık kaygısının işareti olabilir. İkisi de aynı yaklaşımla, size özgü bir planla çalışılır.',
        ],
      },
      {
        h: 'Ne zaman psikiyatriste yönlendiriyorum?',
        p: [
          'Kaygı günlük yaşamı ciddi biçimde kısıtlıyorsa, uyku haftalardır bozuksa ya da eşlik eden depresyon belirtileri varsa ilaç desteğinin değerlendirilmesi için bir psikiyatriste yönlendiririm. Terapi ve ilaç çoğu zaman birlikte yürür.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Kaygım tamamen geçecek mi?',
        a: 'Amaç kaygıyı hayatınızdan silmek değil, hayatınızı yönetmesine izin vermemektir. Terapinin sonunda çoğu kişi kaygıyı erken fark edip onunla çalışabildiğini söyler.',
      },
      {
        q: 'İlaç kullanıyorum, terapiye başlayabilir miyim?',
        a: 'Evet. İlaç tedavisi sürerken terapi yapılabilir. Psikiyatristinizle iletişim halinde kalmanızı öneririm.',
      },
      {
        q: 'Online görüşme kaygı için işe yarar mı?',
        a: 'Araştırmalar BDT’nin online uygulandığında da etkili olduğunu gösteriyor. Sosyal kaygıda bazı çalışmalar için yüz yüze görüşmeyi tercih edebiliriz.',
      },
    ],
    siblings: ['panik-atak', 'okb'],
  },
  {
    slug: 'panik-atak',
    parent: 'bireysel-terapi',
    name: 'Panik atak',
    h1: 'Panik atak için terapi',
    title: 'Panik Atak Terapisi, Beylikdüzü',
    description:
      'Panik atak ve panik bozukluk için Beylikdüzü’nde ve online bilişsel davranışçı terapi. Atak döngüsünü anlamak ve kaçınılan yerlere yeniden dönebilmek için destek.',
    lead: 'Ani çarpıntı, nefes darlığı, “öleceğim” ya da “kontrolü kaybedeceğim” korkusu... Panik atak çok korkutucudur ama terapiye iyi yanıt verir.',
    img: '/svg/09-konu-kaygi.svg',
    imgAlt: 'Gün ışığı alan sakin bir oda',
    sections: [
      {
        h: 'Panik atak ve panik bozukluk',
        p: [
          'Panik atak, birkaç dakika içinde zirveye ulaşan yoğun bir korku dalgasıdır. Ataklar tekrarlıyor ve “ya yine olursa” korkusu hayatınızı daraltıyorsa buna panik bozukluk denir. Atak sırasında neler yaşandığını ve o anda ne yapılabileceğini [panik atak belirtileri yazısında](/blog/panik-atak-belirtileri) ayrıntılı anlattım.',
        ],
      },
      {
        h: 'Terapide nasıl çalışıyoruz?',
        p: [
          'Önce atak döngüsünü birlikte inceleriz: bedendeki küçük bir değişimin nasıl felaket yorumuna, o yorumun da daha fazla belirtiye dönüştüğünü görürüz. Ardından kaçındığınız yerlere ve bedensel duyumlara kontrollü biçimde yaklaşmayı çalışırız. Metrobüs, AVM ya da köprü gibi kaçınılan yerler çoğu zaman tam da üzerinde çalıştığımız hedeflerdir.',
          'Panik bozuklukta bilişsel davranışçı terapi genellikle 10-16 seans sürer.',
        ],
      },
      {
        h: 'Önce bir hekime görünün',
        p: [
          'Panik atak belirtileri bazı kalp, tiroid ve solunum sorunlarıyla benzerlik gösterir. Terapiye başlamadan önce bir hekim kontrolünden geçmenizi öneririm. **Göğüs ağrısı ilk kez ya da farklı biçimde yaşanıyorsa vakit kaybetmeden 112’yi arayın.**',
        ],
      },
    ],
    faqs: [
      {
        q: 'Panik atak tamamen geçer mi?',
        a: 'Çoğu kişide ataklar terapiyle belirgin biçimde azalır ya da tamamen durur. Daha da önemlisi, “ya yine olursa” korkusu hayatı yönetmeyi bırakır.',
      },
      {
        q: 'Atak anında ne yapmalıyım?',
        a: 'Atağın tehlikeli olmadığını ve birkaç dakika içinde geçeceğini hatırlamak, nefesi yavaşlatmak ve bulunduğunuz yerden kaçmamak en etkili adımlardır. Ayrıntılar blog yazımızda.',
      },
      {
        q: 'İlaç kullanmam gerekir mi?',
        a: 'Her zaman değil. Panik bozuklukta terapi tek başına etkili olabilir. Atakların yoğunluğuna göre psikiyatrik değerlendirme önerebilirim.',
      },
    ],
    siblings: ['kaygi-anksiyete'],
  },
  {
    slug: 'depresyon',
    parent: 'bireysel-terapi',
    name: 'Depresyon',
    h1: 'Depresyon için terapi',
    title: 'Depresyon Terapisi, Beylikdüzü',
    description:
      'Çökkünlük, isteksizlik, uyku ve iştah değişiklikleri için Beylikdüzü’nde ve online terapi. Gerektiğinde psikiyatristle birlikte çalışan klinik psikolog.',
    lead: 'Sabah kalkmak zorlaşıyor ve eskiden keyif aldığınız şeyler anlamını yitirdiyse, bu bir dönem meselesinden fazlası olabilir.',
    img: '/img/yalniz.webp',
    imgAlt: 'Parkta bankta tek başına oturan bir kişi',
    sections: [
      {
        h: 'Mutsuzluk mu, depresyon mu?',
        p: [
          'İki haftadan uzun süren çökkünlük, ilgi ve istek kaybı, uyku ve iştah değişiklikleri ile değersizlik duyguları depresyonun işaretleri olabilir. Kesin değerlendirme bir uzmanla yapılır.',
        ],
      },
      {
        h: 'Terapide nasıl çalışıyoruz?',
        p: [
          'İlk adım, gününüzü biraz daha yaşanır kılmaktır. Davranışsal aktivasyonla, depresyonun daralttığı günlük hayata küçük ve gerçekçi adımlarla geri döneriz. Ardından kendinize ve geleceğe dair olumsuz düşünce kalıplarını ve depresyonu besleyen ilişki örüntülerini çalışırız.',
        ],
      },
      {
        h: 'Psikiyatristle birlikte çalışmak',
        p: [
          'Orta ve ağır depresyonda terapi ile ilaç tedavisinin birlikte yürütülmesi tek başına her birinden daha etkilidir. Gerektiğinde sizi bir psikiyatriste yönlendirir ve onunla iletişim halinde çalışırım.',
          '**Kendinize zarar verme düşünceleriniz varsa hemen 112’yi arayın ya da en yakın acil servise başvurun.**',
        ],
      },
    ],
    faqs: [
      {
        q: 'Antidepresan kullanırken terapiye başlayabilir miyim?',
        a: 'Evet, çoğu zaman önerilen de budur. İlaç belirtileri hafifletirken terapi, depresyonu besleyen örüntüler üzerinde çalışır.',
      },
      {
        q: 'Depresyon terapisi ne kadar sürer?',
        a: 'Hafif ve orta depresyonda genellikle 16-24 seans. Tekrarlayan depresyonda daha uzun süreli bir çalışma gerekebilir.',
      },
      {
        q: 'Doğum sonrası depresyon için de çalışıyor musunuz?',
        a: 'Evet. Doğum sonrası dönemde online görüşmeler de çoğu zaman pratik bir seçenek olur.',
      },
    ],
    siblings: ['kaygi-anksiyete', 'yas'],
  },
  {
    slug: 'okb',
    parent: 'bireysel-terapi',
    name: 'Obsesif kompulsif bozukluk',
    h1: 'Obsesif kompulsif bozukluk (OKB) için terapi',
    title: 'OKB Terapisi, Beylikdüzü',
    description:
      'Takıntılı düşünceler ve kontrol etme, temizlik, sayma gibi tekrarlayan davranışlar için Beylikdüzü’nde ve online maruz bırakma ve tepki önleme (ERP) terapisi.',
    lead: 'İstemediğiniz düşünceler zihninize takılıp kalıyor ve onları susturmak için tekrar tekrar bir şey yapmak zorunda hissediyorsanız, OKB üzerinde çalışılabilir.',
    img: '/svg/10-konu-tukenmislik.svg',
    imgAlt: 'Düzenli bir masa',
    sections: [
      {
        h: 'OKB nedir?',
        p: [
          'OKB’de kişi, rahatsız edici ve istenmeyen düşüncelerle (obsesyonlar) ve bu düşüncelerin yarattığı sıkıntıyı azaltmak için yapılan tekrarlayıcı davranışlarla (kompulsiyonlar) boğuşur. Kapıyı defalarca kontrol etmek, uzun süre el yıkamak ya da zihinde belirli cümleleri tekrarlamak sık görülen örneklerdir.',
        ],
      },
      {
        h: 'Maruz bırakma ve tepki önleme (ERP)',
        p: [
          'OKB’de etkinliği en iyi bilinen yaklaşım, bilişsel davranışçı terapinin bir türü olan maruz bırakma ve tepki önlemedir. Kaygı yaratan durumlarla, en kolayından başlayarak, kompulsiyonu yapmadan kalmayı adım adım çalışırız. Zihin, kompulsiyon olmadan da kaygının azaldığını bu şekilde öğrenir.',
        ],
      },
      {
        h: 'Aile nasıl destek olabilir?',
        p: [
          'Aile üyeleri çoğu zaman iyi niyetle kompulsiyonlara katılır: tekrar tekrar güvence verir ya da kontrolleri onlar yapar. Uygun görürsek bir aile görüşmesinde, nasıl destek olabileceklerini birlikte konuşuruz.',
        ],
      },
    ],
    faqs: [
      {
        q: 'OKB tedavisi ne kadar sürer?',
        a: 'Genellikle 14-20 seans. Belirtilerin şiddetine göre daha sık görüşmeler önerebilirim.',
      },
      {
        q: 'Takıntılı düşüncelerim beni kötü bir insan yapar mı?',
        a: 'Hayır. OKB’de düşünceler kişinin değerleriyle çeliştiği için bu kadar rahatsız edicidir. Düşüncenin varlığı onu istediğiniz anlamına gelmez.',
      },
    ],
    siblings: ['kaygi-anksiyete'],
  },
  {
    slug: 'travma',
    parent: 'bireysel-terapi',
    name: 'Travma ve TSSB',
    h1: 'Travma ve travma sonrası stres için terapi',
    title: 'Travma Terapisi, Beylikdüzü',
    description:
      'Kaza, kayıp, deprem, şiddet ya da istismar sonrası travma ve travma sonrası stres bozukluğu (TSSB) için Beylikdüzü’nde ve online terapi.',
    lead: 'Yaşadığınız bir olay aylar sonra hâlâ kabuslarda, ani irkilmelerde ya da kaçındığınız yerlerde karşınıza çıkıyorsa, bu üzerinde çalışılabilecek bir durumdur.',
    img: '/svg/12-konu-yas-ve-kayip.svg',
    imgAlt: 'Sisli bir manzara',
    sections: [
      {
        h: 'Travma sonrası stres nasıl görünür?',
        p: [
          'Olayı istemeden yeniden yaşamak, onu hatırlatan her şeyden kaçınmak, sürekli tetikte olmak ve duygusal olarak uyuşmak travma sonrası stresin en sık görülen belirtileridir. Belirtiler bir aydan uzun sürüyor ve günlük hayatı etkiliyorsa profesyonel destek önerilir.',
        ],
      },
      {
        h: 'Terapide nasıl çalışıyoruz?',
        p: [
          'İlk aşama güvenlik ve dengedir: bedeninizin ve duygularınızın aşırı uyarılmışlığını düzenleyecek beceriler kazanırız. Ardından travma odaklı bilişsel davranışçı terapi ya da [EMDR](/bireysel-terapi/emdr) ile anıyı, artık bugünü yönetmeyecek biçimde işleriz. Hiçbir zaman hazır olmadığınız bir şeyi anlatmanız beklenmez.',
        ],
      },
      {
        h: 'Deprem ve toplu travmalar',
        p: [
          '6 Şubat 2023 depremleri ve İstanbul için beklenen deprem, bölgemizde birçok kişide sürekli bir tetikte olma hali yarattı. Gündelik hayatı etkileyen deprem kaygısıyla nasıl başa çıkılabileceğini [deprem kaygısı yazısında](/blog/deprem-kaygisi) anlattım.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Yaşadıklarımı ayrıntılı anlatmak zorunda mıyım?',
        a: 'Hayır. Ne kadar ve ne zaman anlatacağınıza siz karar verirsiniz. Travma çalışması, hazır olmadığınız bir yere sizi zorlamaz.',
      },
      {
        q: 'Çok eski bir olay için de terapi işe yarar mı?',
        a: 'Evet. Çocukluk döneminden kalan travmalar da terapide çalışılabilir. Bu tür çalışmalar genellikle daha uzun sürer.',
      },
    ],
    siblings: ['emdr', 'yas'],
  },
  {
    slug: 'emdr',
    parent: 'bireysel-terapi',
    kosullu: true,
    name: 'EMDR terapisi',
    h1: 'EMDR terapisi',
    title: 'EMDR Terapisi, Beylikdüzü',
    description:
      'Travma, kayıp ve rahatsız edici anılar için Beylikdüzü’nde EMDR terapisi. EMDR seansı nasıl geçer, kimler için uygundur?',
    lead: 'EMDR, rahatsız edici anıların zihinde daha az yük oluşturacak biçimde yeniden işlenmesine yardım eden, araştırmalarla desteklenen bir terapi yöntemidir.',
    img: '/img/p1.webp',
    imgAlt: 'Terapi odasında karşılıklı oturan terapist ve danışan',
    sections: [
      {
        h: 'EMDR nedir?',
        p: [
          'EMDR (Göz Hareketleriyle Duyarsızlaştırma ve Yeniden İşleme), Dünya Sağlık Örgütü’nün travma sonrası stres için önerdiği yaklaşımlardan biridir. Anıyı hatırlarken göz hareketleri ya da dönüşümlü dokunuşlar gibi iki yönlü uyarımlar kullanılır.',
        ],
      },
      {
        h: 'Bir EMDR seansı nasıl geçer?',
        p: [
          'EMDR’ye hemen başlanmaz. Önce öykünüzü alır ve zorlandığınızda kullanabileceğiniz dengeleme becerilerini çalışırız. İşleme seanslarında anının bir görüntüsünü, onunla ilişkili olumsuz inancı ve bedendeki hissi belirler, kısa uyarım setleriyle çalışırız. Her seans, sakin bir noktada kapanır.',
        ],
      },
      {
        h: 'Kimler için uygun?',
        p: [
          'Tek bir sarsıcı olay sonrası gelişen travma belirtilerinde EMDR çoğu zaman birkaç seansta etkili olur. Çocukluk çağı travmalarında ve dissosiyatif belirtilerde daha uzun bir hazırlık aşaması gerekir. Uygunluğu ilk görüşmelerde birlikte değerlendiririz.',
        ],
      },
    ],
    faqs: [
      {
        q: 'EMDR hipnoz mudur?',
        a: 'Hayır. Seans boyunca tamamen bilinçlisiniz ve istediğiniz anda durdurabilirsiniz.',
      },
      {
        q: 'Kaç seans gerekir?',
        a: 'Tek bir olay için 3-8 işleme seansı yeterli olabilir. Karmaşık travmalarda süreç daha uzundur.',
      },
    ],
    siblings: ['travma'],
  },
  {
    slug: 'yas',
    parent: 'bireysel-terapi',
    name: 'Yas ve kayıp',
    h1: 'Yas ve kayıp için terapi',
    title: 'Yas Terapisi ve Yas Danışmanlığı, Beylikdüzü',
    description:
      'Bir yakının ölümü, gebelik kaybı, ayrılık ya da göç sonrası yas sürecinde Beylikdüzü’nde ve online psikolojik destek.',
    lead: 'Yas, sevginin bedelidir. Bazen onu tek başına taşımak fazla ağır gelir.',
    img: '/img/yas.webp',
    imgAlt: 'Beyaz zemin üzerinde pembe laleler',
    sections: [
      {
        h: 'Yasın bir takvimi yok',
        p: [
          'Yas düz bir çizgide ilerlemez. Özlem, öfke, suçluluk ve rahatlama aynı gün içinde birbirini izleyebilir. Bayramlar, yıldönümleri ve doğum günleri yası yeniden yoğunlaştırabilir. Bunların hepsi yasın doğal parçalarıdır.',
        ],
      },
      {
        h: 'Ne zaman destek almak gerekir?',
        p: [
          'Kayıptan bir yıl sonra bile yoğun özlem ve kaybı kabullenememe gündelik hayatı belirgin biçimde kısıtlıyorsa, uzamış yas ihtimali değerlendirilmelidir. Ama destek almak için bu kadar beklemeniz gerekmez. Yalnız taşıyamadığınızı hissettiğiniz an iyi bir başlangıç zamanıdır.',
        ],
      },
      {
        h: 'Terapide neler yapıyoruz?',
        p: [
          'Kaybettiğiniz kişiyle olan bağınızı koparmadan hayata devam etmenin yollarını ararız. Söylenemeyenleri söylemek, ritüeller oluşturmak ve yasın bedendeki karşılığıyla çalışmak bu sürecin parçalarıdır. Gebelik ve bebek kaybı ile evcil hayvan kaybı da bu çalışmanın konusudur.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Ailecek yas tutuyoruz, birlikte gelebilir miyiz?',
        a: 'Evet. Ailenin birlikte yas tuttuğu durumlarda [aile terapisi](/aile-terapisi) görüşmeleri yapabiliriz.',
      },
      {
        q: 'Kaybın üzerinden yıllar geçti, yine de gelebilir miyim?',
        a: 'Elbette. Çözülmemiş yas yıllar sonra bile çalışılabilir.',
      },
    ],
    siblings: ['depresyon', 'travma'],
  },

  // ───────────────────────── Çift terapisi alt sayfaları ─────────────────────────
  {
    slug: 'aldatilma',
    parent: 'cift-terapisi',
    name: 'Aldatılma sonrası',
    h1: 'Aldatılma sonrası çift terapisi',
    title: 'Aldatılma Sonrası Çift Terapisi, Beylikdüzü',
    description:
      'Aldatılma ve güven kırılması sonrası Beylikdüzü’nde ve online çift terapisi. Kriz döneminden yeniden güven kurmaya ya da sağlıklı bir ayrılık kararına.',
    lead: 'Aldatılmanın ortaya çıkması bir ilişkinin yaşayabileceği en sarsıcı anlardan biridir. Terapi, bu krizde ne yapacağınıza acele etmeden karar vermenize yardım eder.',
    img: '/img/p3.webp',
    imgAlt: 'Birbirinin elini tutan iki kişi',
    sections: [
      {
        h: 'İlk haftalar: kriz dönemi',
        p: [
          'Aldatılan kişi için ilk haftalar uykusuzluk, zihinde sürekli dönen sorular ve yoğun öfkeyle geçer. Aldatan kişi ise suçluluk ile savunma arasında gidip gelir. Bu dönemde büyük kararlar vermemek ve tartışmaların gece yarısı saatlerce sürmesini önlemek ilk hedeftir.',
        ],
      },
      {
        h: 'Terapi üç aşamada ilerler',
        ul: [
          'Kriz ve güvenlik: duygusal fırtınayı yönetilebilir kılmak',
          'Anlam: ilişkinin aldatılmaya giden yolda neler yaşadığını anlamak',
          'Karar: güveni yeniden inşa etmek ya da saygılı bir ayrılık',
        ],
      },
      {
        h: 'Ayrılmaya karar verirseniz',
        p: [
          'Çift terapisinin amacı her ilişkiyi kurtarmak değildir. Ayrılık kararı verirseniz, özellikle çocuklarınız varsa, bu süreci nasıl yöneteceğinizi [boşanma sürecinde destek](/cift-terapisi/bosanma) görüşmelerinde birlikte planlarız.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Bireysel görüşmelerde anlatılanlar eşime aktarılır mı?',
        a: 'İlk görüşmede bu konudaki kuralı birlikte belirleriz. Genel ilke, çift terapisini zedeleyecek sırların uzun süre saklanmamasıdır.',
      },
      {
        q: 'İlişki devam ediyorsa terapiye başlayabilir miyiz?',
        a: 'Aldatma ilişkisi sürerken çift terapisi çoğu zaman ilerleyemez. Bu durumda önce bireysel görüşmeler öneririm.',
      },
    ],
    siblings: ['bosanma'],
  },
  {
    slug: 'evlilik-oncesi',
    parent: 'cift-terapisi',
    name: 'Evlilik öncesi danışmanlık',
    h1: 'Evlilik öncesi danışmanlık',
    title: 'Evlilik Öncesi Danışmanlık, Beylikdüzü',
    description:
      'Evlenmeden önce para, aileler, çocuk isteği ve çatışma tarzı gibi konuları konuşmak için Beylikdüzü’nde ve online 4-6 görüşmelik evlilik öncesi danışmanlık.',
    lead: 'Düğün planından önce, evliliğin kendisini planlamak için 4-6 görüşmelik bir çalışma.',
    img: '/svg/02-bayram-sofrasi-sinirlar.svg',
    imgAlt: 'Tabağında bir fincan çay',
    sections: [
      {
        h: 'Neden evlenmeden önce?',
        p: [
          'Çiftlerin evlilikte en çok tartıştığı konuların çoğu, evlenmeden önce hiç konuşulmamış beklentilerden doğar. Bu konuları bir kriz anında değil, sakin bir dönemde konuşmak ilişkiyi güçlendirir.',
        ],
      },
      {
        h: 'Hangi konuları konuşuyoruz?',
        ul: [
          'Para: ortak hesap, borçlar ve harcama alışkanlıkları',
          'Aileler: ziyaret sıklığı, bayramlar ve sınırlar',
          'Çocuk isteği ve zamanlaması',
          'Ev işleri ve iş bölümü',
          'Kavga tarzlarınız ve barışma yollarınız',
          'Kariyer, yaşanacak şehir ve düğün beklentileri',
        ],
      },
      {
        h: 'Aileler devreye girdiğinde',
        p: [
          'Düğün hazırlığı süreci çoğu zaman iki ailenin beklentilerinin ilk kez çarpıştığı yerdir. Bu gerilim büyürse [aile terapisi](/aile-terapisi) görüşmeleri de bir seçenek olabilir.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Sorunumuz yokken danışmanlık almak garip değil mi?',
        a: 'Hayır. Bu çalışma bir sorunu çözmek için değil, sorun çıkmadan ortak bir dil kurmak için yapılır.',
      },
      {
        q: 'Kaç görüşme sürer?',
        a: 'Genellikle 4-6 görüşme. Görüşmeler 75 dakikadır.',
      },
    ],
    siblings: ['aldatilma'],
  },
  {
    slug: 'bosanma',
    parent: 'cift-terapisi',
    name: 'Boşanma sürecinde destek',
    h1: 'Boşanma sürecinde psikolojik destek',
    title: 'Boşanma Sürecinde Psikolojik Destek, Beylikdüzü',
    description:
      'Boşanma kararı, süreci ve sonrası için Beylikdüzü’nde ve online çift ve bireysel görüşmeler. Çocuklara nasıl anlatılır, ortak ebeveynlik nasıl kurulur?',
    lead: 'Boşanma bir ilişkinin bitişi ama çocuklarınız varsa ebeveynliğin bitişi değil. Bu geçişi daha az hasarla yaşamanız için destek.',
    img: '/svg/07-aile-danismanligi.svg',
    imgAlt: 'Masada iki fincan',
    sections: [
      {
        h: 'Boşanma terapisi ne değildir?',
        p: [
          'Bu görüşmelerin amacı sizi barıştırmak değildir. Ayrılık kararı verildiyse, amaç bu kararı mümkün olduğunca az çatışmayla uygulamak ve özellikle çocuklar için öngörülebilir bir düzen kurmaktır.',
        ],
      },
      {
        h: 'Çocuklar için ortak bir dil',
        p: [
          'Çocuğa boşanmanın nasıl ve ne zaman anlatılacağı, iki ebeveynin birlikte vermesi gereken en önemli kararlardan biridir. Ortak bir açıklama hazırlar, çocuğunuzun yaşına uygun soruları nasıl yanıtlayacağınızı çalışırız. Çocuğunuz zorlanıyorsa [ebeveyn danışmanlığı](/aile-terapisi/ebeveyn-danismanligi) da destek olabilir.',
        ],
      },
      {
        h: 'Bireysel destek',
        p: [
          'Boşanma sonrası yalnızlık, öfke ve kimlik sorgulaması sık yaşanır. Bu dönemi [bireysel terapi](/bireysel-terapi) görüşmeleriyle de çalışabiliriz.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Mahkemeye sunulmak üzere rapor veriyor musunuz?',
        a: 'Hayır. Terapi görüşmeleri gizlidir ve dava süreçleri için rapor hazırlamam. Mahkemelerin istediği uzman değerlendirmesi ayrı bir süreçtir.',
      },
      {
        q: 'Eşim katılmak istemiyor, tek başıma gelebilir miyim?',
        a: 'Evet. Bireysel görüşmelerde hem kendi sürecinizi hem de çocuklarla ilgili adımları planlayabiliriz.',
      },
    ],
    siblings: ['aldatilma'],
  },
  {
    slug: 'cinsel-terapi',
    parent: 'cift-terapisi',
    kosullu: true,
    name: 'Cinsel terapi',
    h1: 'Cinsel terapi',
    title: 'Cinsel Terapi, Beylikdüzü',
    description:
      'Vajinismus, cinsel isteksizlik, erken boşalma ve ağrılı ilişki gibi konularda Beylikdüzü’nde bireysel ve çift olarak cinsel terapi.',
    lead: 'Cinsel sorunlar çiftlerin en zor konuştuğu ama en sık yaşadığı konulardandır. Bu görüşmeler yargısız ve gizli bir alanda yapılır.',
    img: '/svg/06-cift-terapisi.svg',
    imgAlt: 'Karşılıklı oturan iki kişi',
    sections: [
      {
        h: 'Hangi konularda çalışıyorum?',
        ul: ['Vajinismus', 'Cinsel isteksizlik ve istek farklılıkları', 'Erken boşalma ve erektil güçlükler', 'Ağrılı cinsel ilişki', 'Doğum ya da hastalık sonrası cinsel yaşam'],
      },
      {
        h: 'Önce tıbbi değerlendirme',
        p: [
          'Cinsel güçlüklerin bir kısmının tıbbi nedenleri olabilir. Terapiye başlamadan önce bir jinekolog ya da üroloğa görünmenizi öneririm. Gerekirse hekiminizle birlikte çalışırım.',
        ],
      },
      {
        h: 'Süreç nasıl ilerler?',
        p: [
          'Görüşmelerde konuşma, bilgilendirme ve evde adım adım uygulanan egzersizler birlikte yürür. Görüşmeler bireysel ya da çift olarak yapılabilir. Hiçbir aşamada hazır olmadığınız bir şeyi yapmanız beklenmez.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Vajinismus terapisi kaç seans sürer?',
        a: 'Kişiden kişiye değişmekle birlikte, çoğu çalışma birkaç ay içinde tamamlanır.',
      },
      {
        q: 'Eşimle birlikte gelmemiz şart mı?',
        a: 'Hayır. Bireysel olarak başlayıp ilerleyen aşamada eşinizi davet edebilirsiniz.',
      },
    ],
  },

  // ───────────────────────── Aile terapisi alt sayfası ─────────────────────────
  {
    slug: 'ebeveyn-danismanligi',
    parent: 'aile-terapisi',
    name: 'Ebeveyn danışmanlığı',
    h1: 'Ebeveyn danışmanlığı',
    title: 'Ebeveyn Danışmanlığı, Beylikdüzü',
    description:
      'Öfke nöbetleri, uyku, ekran süresi, kardeş kıskançlığı ve okul uyumu gibi konularda Beylikdüzü’nde ve online ebeveyn danışmanlığı.',
    lead: 'Çocuğunuzla ilgili bir konuda zorlanıyorsanız, değişim çoğu zaman çocukla değil ebeveynle başlar.',
    img: '/img/ebeveyn.webp',
    imgAlt: 'Deniz kıyısında çocuğuna sarılan bir anne',
    sections: [
      {
        h: 'Aile terapisinden farkı',
        p: [
          'Aile terapisinde ailenin tüm üyeleriyle görüşürüz. Ebeveyn danışmanlığında ise çocuk görüşmelere katılmaz: yalnızca anne ve babayla, çocuğun ihtiyaçlarını anlamak ve evde neyin değişebileceğini planlamak için çalışırız.',
        ],
      },
      {
        h: 'Hangi konularda?',
        ul: [
          'Öfke nöbetleri ve sınır koyma',
          'Uyku ve yemek düzeni',
          'Ekran süresi ve oyun bağımlılığı',
          'Kardeş kıskançlığı',
          'Okula başlama ve okul uyumu',
          'Ergenlikte iletişim kopukluğu',
          'Boşanma sonrası ortak ebeveynlik',
        ],
      },
      {
        h: 'Nasıl çalışıyoruz?',
        p: [
          'Genellikle 3-6 görüşme yaparız. Her görüşme sonunda evde deneyeceğiniz bir ya da iki küçük değişiklik belirler, bir sonraki görüşmede neler olduğuna birlikte bakarız. Çocuğunuzun bireysel desteğe ihtiyacı olduğunu düşünürsem sizi çocuk ve ergenlerle çalışan bir uzmana yönlendiririm.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Anne ve babanın birlikte gelmesi şart mı?',
        a: 'Tercih edilir ama şart değildir. Tek ebeveynle başlayıp diğerini sonra davet edebiliriz.',
      },
      {
        q: 'Ayrı yaşayan ebeveynler birlikte gelebilir mi?',
        a: 'Evet. Boşanma sonrası ortak ebeveynlik görüşmeleri en sık yaptığım çalışmalardan biridir.',
      },
    ],
  },

  // ───────────────────────── Çocuk ve ergen alt sayfaları ─────────────────────────
  {
    slug: 'ergen',
    parent: 'cocuk-ergen-psikolog',
    kosullu: true,
    name: 'Ergen terapisi',
    h1: 'Ergen terapisi (12-18 yaş)',
    title: 'Ergen Psikoloğu, Beylikdüzü',
    description:
      'Beylikdüzü’nde 12-18 yaş gençlerle terapi: kaygı, içe kapanma, öfke, sosyal medya, okul ve aile çatışmaları. Ebeveyn görüşmeleriyle birlikte.',
    lead: 'Kapısını kapatan, sorulara tek kelimeyle yanıt veren genç çoğu zaman konuşmak istemediği için değil, nasıl konuşacağını bilmediği için susar.',
    img: '/svg/13-konu-yalnizlik.svg',
    imgAlt: 'Yalnız yürüyen bir genç',
    sections: [
      {
        h: 'Ergen terapisi nasıl başlar?',
        p: [
          'İlk görüşmeyi ebeveynlerle, ikinciyi gençle yaparız. Gencin terapiye kendi isteğiyle gelmesi her zaman mümkün olmaz; ilk birkaç görüşmenin amacı, onun da bu alanı kendisi için kullanabileceğini görmesidir.',
        ],
      },
      {
        h: 'Gizlilik ve güven',
        p: [
          'Gencin anlattıklarını ebeveynlerle ayrıntılı olarak paylaşmam. Ebeveynlere genel gidişatı ve evde yapabileceklerini aktarırım. Gencin ya da bir başkasının güvenliği risk altındaysa bu kural değişir ve bunu en başta herkese açıkça söylerim.',
        ],
      },
      {
        h: 'Hangi konularda?',
        ul: ['Kaygı ve sınav kaygısı', 'İçe kapanma ve isteksizlik', 'Öfke ve aileyle çatışma', 'Sosyal medya, ekran ve oyun kullanımı', 'Arkadaşlık ilişkileri ve zorbalık', 'Beden algısı ve yeme alışkanlıkları'],
      },
    ],
    faqs: [
      {
        q: 'Çocuğum terapiye gelmek istemiyor, ne yapmalıyım?',
        a: 'Zorlamak yerine bir kez tanışma görüşmesine gelmeyi önerebilirsiniz. O sırada siz de [ebeveyn danışmanlığı](/aile-terapisi/ebeveyn-danismanligi) görüşmeleriyle başlayabilirsiniz.',
      },
      {
        q: 'Görüşmeler okul saatlerine denk gelir mi?',
        a: 'Ergen görüşmelerini hafta içi akşam ve cumartesi saatlerine planlıyorum.',
      },
    ],
    siblings: ['sinav-kaygisi'],
  },
  {
    slug: 'oyun-terapisi',
    parent: 'cocuk-ergen-psikolog',
    kosullu: true,
    name: 'Oyun terapisi',
    h1: 'Oyun terapisi (3-10 yaş)',
    title: 'Oyun Terapisi, Beylikdüzü',
    description:
      'Beylikdüzü’nde 3-10 yaş çocuklar için oyun terapisi. Kaygı, öfke, travma, boşanma ve kardeş doğumu gibi durumlarda çocuğun kendi dilinde destek.',
    lead: 'Çocuklar duygularını sözle değil oyunla anlatır. Oyun terapisi, çocuğun kendi dilinde konuşabildiği bir alandır.',
    img: '/svg/11-konu-ebeveynlik.svg',
    imgAlt: 'Oyun oynayan bir çocuk',
    sections: [
      {
        h: 'Oyun terapisi nedir?',
        p: [
          'Oyun terapisinde özenle seçilmiş oyuncaklarla donatılmış bir odada çocuk oyununu kendisi yönlendirir. Terapist, oyunda ortaya çıkan duyguları ve temaları fark eder ve çocuğun bunlarla baş etmesine yardım eder.',
        ],
      },
      {
        h: 'Hangi durumlarda?',
        ul: ['Kaygı, korkular ve gece kâbusları', 'Öfke patlamaları', 'Kardeş doğumu sonrası zorlanma', 'Boşanma ya da taşınma', 'Kayıp ve travmatik olaylar'],
      },
      {
        h: 'Ebeveynin rolü',
        p: [
          'Her 4-5 oyun seansında bir ebeveynlerle görüşürüz. Bu görüşmelerde oyunda gözlediğim temaları ve evde nasıl destek olabileceğinizi paylaşırım.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Oyun terapisi kaç seans sürer?',
        a: 'Çoğu çocukta 12-20 seans. Haftada bir, 45-50 dakikalık görüşmeler yapılır.',
      },
      {
        q: 'Seans sırasında odada bulunabilir miyim?',
        a: 'İlk görüşmelerde çocuğunuz rahat edene kadar odada kalabilirsiniz. Sonrasında seanslar çocukla birebir yürür.',
      },
    ],
    siblings: ['ergen'],
  },
  {
    slug: 'sinav-kaygisi',
    parent: 'cocuk-ergen-psikolog',
    name: 'Sınav kaygısı',
    h1: 'Sınav kaygısı için psikolojik destek',
    title: 'Sınav Kaygısı Desteği, Beylikdüzü',
    description:
      'LGS, YKS ve KPSS öncesi sınav kaygısı için Beylikdüzü’nde ve online 4-8 görüşmelik destek. Öğrenciler ve yetişkin adaylar için.',
    lead: 'Bildiğiniz soruları sınavda hatırlayamıyorsanız, sorun çalışmak değil kaygı olabilir.',
    img: '/img/tukenme.webp',
    imgAlt: 'Dizüstü bilgisayar başında başını eline yaslamış genç bir kadın',
    sections: [
      {
        h: 'Sınav kaygısı mı, normal stres mi?',
        p: [
          'Sınav öncesi bir miktar gerginlik performansı artırır. Kaygı uykuyu ve iştahı bozuyor, deneme sınavlarında zihin boşalıyor ya da öğrenci çalışmaktan kaçınmaya başlıyorsa destek almak faydalı olur.',
        ],
      },
      {
        h: 'Nasıl çalışıyoruz?',
        p: [
          'Genellikle 4-8 görüşmelik bir çalışma yaparız. Kaygıyı besleyen düşünceleri, sınav anında kullanılacak nefes ve dikkat becerilerini ve gerçekçi bir çalışma düzenini ele alırız. Öğrenci 18 yaşından küçükse bir görüşmeyi ebeveynlerle yaparız; ailenin beklentisi ve evdeki atmosfer de bu çalışmanın parçasıdır.',
        ],
      },
      {
        h: 'Ne zaman başlamalı?',
        p: [
          'Sınava en az 2-3 ay kala başlamak, becerilerin deneme sınavlarında denenmesine zaman tanır. LGS ve YKS için en uygun dönem ocak-mart arasıdır. Kaygının genel bir örüntüye dönüştüğünü düşünüyorsanız [kaygı ve anksiyete](/bireysel-terapi/kaygi-anksiyete) sayfasına da göz atabilirsiniz.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Yetişkin adaylarla da çalışıyor musunuz?',
        a: 'Evet. KPSS, ALES, ehliyet ve iş mülakatı gibi sınavlara hazırlanan yetişkinlerle de çalışıyorum.',
      },
      {
        q: 'Görüşmeler online yapılabilir mi?',
        a: 'Evet. Sınav dönemindeki yoğun programda online görüşmeler çoğu zaman daha pratik olur.',
      },
    ],
    siblings: ['ergen'],
  },

  // ───────────────────────── Psikolojik testler alt sayfası ─────────────────────────
  {
    slug: 'wisc',
    parent: 'psikolojik-testler',
    kosullu: true,
    name: 'WISC-IV zeka testi',
    h1: 'WISC-IV zeka testi',
    title: 'WISC-IV Zeka Testi, Beylikdüzü',
    description:
      'Beylikdüzü’nde 6-16 yaş çocuklar için WISC-IV zeka testi. Test ne ölçer, ne zaman istenir, süreç nasıl işler ve sonuçlar nasıl okunur?',
    lead: 'WISC-IV, 6-16 yaş çocukların bilişsel güçlü yanlarını ve desteğe ihtiyaç duyduğu alanları ayrıntılı biçimde gösteren bir değerlendirme aracıdır.',
    img: '/svg/04-hakkimda-sistemik-terapi.svg',
    imgAlt: 'Masada kağıtlar ve kalem',
    sections: [
      {
        h: 'WISC-IV ne ölçer?',
        p: [
          'Wechsler Çocuklar İçin Zeka Ölçeği’nin dördüncü sürümü dört alanda puan verir: sözel kavrama, algısal akıl yürütme, çalışma belleği ve işlem hızı. Tek bir “zeka puanı” yerine bu alanlar arasındaki farklar, çocuğun nasıl öğrendiğine dair daha anlamlı bir resim sunar.',
        ],
      },
      {
        h: 'Ne zaman istenir?',
        ul: ['Okuldan gelen bir değerlendirme önerisi', 'Öğrenme güçlüğü şüphesi', 'Üstün yetenek değerlendirmesi', 'Dikkat eksikliği değerlendirmesinin bir parçası olarak'],
      },
      {
        h: 'WISC-R ve WISC-IV',
        p: [
          'WISC-R testin daha eski sürümüdür ve hâlâ sıkça bu adla aranır. Güncel değerlendirmelerde WISC-IV kullanılır.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Çocuğumu teste nasıl hazırlamalıyım?',
        a: 'Özel bir hazırlık gerekmez, hatta önerilmez. Çocuğunuzun iyi uyumuş ve tok olması yeterlidir. Ona “bilmece ve bulmacalar çözeceğiz” demeniz yeterli.',
      },
      {
        q: 'Sonuçlar ne zaman çıkar?',
        a: 'Yazılı rapor ve geri bildirim görüşmesi, uygulamadan sonraki bir hafta içinde yapılır.',
      },
    ],
  },
]

// ───────────────────────── Yardımcılar ─────────────────────────

const isOn = (s: Service): boolean => {
  if (s.kosullu && !KOSULLU_SAYFALAR_YAYINDA) return false
  if (s.cocuk && !COCUK_ERGEN_YAYINDA) return false
  if (s.parent) {
    const p = all.find((x) => x.slug === s.parent)
    return !!p && isOn(p)
  }
  return true
}

/** Kapalı hizmet sayfalarının adresleri: bunları besleyen blog yazıları da yayından kalkar */
export const offPaths = new Set(all.filter((s) => !isOn(s)).map((s) => (s.parent ? `/${s.parent}/${s.slug}` : `/${s.slug}`)))

export const services = all.filter(isOn)
export const topServices = services.filter((s) => !s.parent)
export const subServices = services.filter((s) => !!s.parent)

export const servicePath = (s: Service) => (s.parent ? `/${s.parent}/${s.slug}` : `/${s.slug}`)
export const getTop = (slug: string) => topServices.find((s) => s.slug === slug)
export const getSub = (parent: string, slug: string) => subServices.find((s) => s.parent === parent && s.slug === slug)
export const childrenOf = (slug: string) => subServices.filter((s) => s.parent === slug)
