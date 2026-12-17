// Blog yazıları (Topical Map: bölüm 3). Her yazı tek bir sayfayı besler (supports) ve ona metin içinden link verir.
// Metinlerde [link metni](/adres) ve **kalın** yazılabilir.

import { postsA } from './posts/a-terapiye-baslamak'
import { postsB } from './posts/b-kaygi'
import { postsC } from './posts/c-depresyon'
import { postsD } from './posts/d-iliski'
import { postsE } from './posts/e-cocuk-ergen'
import { postsF } from './posts/f-travma-yas'
import { postsG } from './posts/g-yerel'
import { taniUyarisi, type Post } from './posts/types'
import { COCUK_ERGEN_YAYINDA, offPaths } from './services'

export type { Block, Post } from './posts/types'

export const clusters: Record<string, string> = {
  A: 'Terapiye başlamak',
  B: 'Kaygı',
  C: 'Depresyon ve tükenmişlik',
  D: 'İlişki ve evlilik',
  E: COCUK_ERGEN_YAYINDA ? 'Çocuk, ergen ve ebeveynlik' : 'Ebeveynlik',
  F: 'Travma, yas ve deprem',
  G: 'Yerel rehber',
}


const basePosts: Post[] = [
  {
    slug: 'psikolog-psikiyatrist-farki',
    title: 'Psikolog, psikiyatrist, psikolojik danışman: hangisine gitmeliyim?',
    description:
      'Psikolog, klinik psikolog, psikiyatrist ve psikolojik danışman arasındaki farklar. Hangi durumda kime başvurmalı, ilaç ve terapi nasıl birlikte yürür?',
    cluster: 'A',
    supports: '/',
    date: '2026-11-09',
    updated: '2026-12-10',
    minutes: 6,
    img: '/img/p1.webp',
    imgAlt: 'Terapi odasında karşılıklı oturan terapist ve danışan',
    body: [
      { p: 'Psikolojik destek almaya karar vermek başlı başına zor bir adım. Üstüne bir de “kime gitmeliyim?” sorusu eklenince birçok kişi bu adımı erteliyor. Bu yazıda en sık karıştırılan dört unvanı ve hangi durumda hangisine başvurmanın daha doğru olduğunu anlatıyorum.' },
      { h: 'Psikiyatrist' },
      { p: 'Psikiyatrist, tıp fakültesini bitirdikten sonra psikiyatri alanında uzmanlık eğitimi almış bir hekimdir. Tanı koyar, gerekirse ilaç tedavisi başlatır ve izler. Bazı psikiyatristler terapi de yapar, ancak muayeneler çoğunlukla daha kısa sürelidir ve ilaç takibine odaklanır.' },
      { h: 'Psikolog ve klinik psikolog' },
      { p: 'Psikolog, psikoloji lisans eğitimi almış kişidir. **Klinik psikolog** ise bunun üzerine klinik psikoloji yüksek lisansı yapmış, terapi ve psikolojik değerlendirme konusunda süpervizyon altında eğitim almış uzmandır. Psikologlar ilaç yazmaz; konuşma temelli terapi yapar ve psikolojik testler uygular.' },
      { h: 'Psikolojik danışman' },
      { p: 'Psikolojik danışmanlık ve rehberlik (PDR) mezunlarıdır. Okullarda rehber öğretmen olarak çalışırlar, ayrıca kariyer, uyum ve gelişimsel konularda danışmanlık verirler. Unvanları “psikolog” değildir.' },
      { h: 'Hangi durumda kime gitmeli?' },
      {
        ul: [
          '**Gündelik hayatı ciddi biçimde etkileyen belirtiler** (haftalardır uyuyamamak, yemek yiyememek, işe gidememek): önce bir psikiyatrist değerlendirmesi, ardından terapi.',
          '**Kaygı, panik atak, ilişki sorunları, yas, travma, kendilik değeri**: bir klinik psikologla terapi. Gerekirse psikolog sizi psikiyatriste yönlendirir.',
          '**Okul, kariyer seçimi, uyum sorunları**: psikolojik danışman ya da rehber öğretmen.',
          '**Kendinize zarar verme düşüncesi, gerçeklikle bağın koptuğu hissi**: vakit kaybetmeden 112 ya da en yakın acil servis.',
        ],
      },
      { h: 'İlaç ve terapi birlikte' },
      { p: 'Orta ve ağır depresyon ya da kaygı bozukluklarında araştırmalar, ilaç ve terapinin birlikte yürütülmesinin her birinin tek başına uygulanmasından daha etkili olduğunu gösteriyor. Bu yüzden iyi bir psikolog, ihtiyaç olduğunda sizi bir psikiyatriste yönlendirir ve onunla iletişim halinde çalışır.' },
      { p: 'Beylikdüzü’nde ya da online olarak hangi desteğin size uygun olduğundan emin değilseniz, 15 dakikalık ücretsiz ön görüşmede birlikte değerlendirebiliriz. [Beylikdüzü psikolog ofisimizde](/) bireysel, çift ve aile görüşmeleri yapıyorum.' },
      { note: taniUyarisi },
    ],
    sources: [
      { name: 'Türk Psikologlar Derneği', url: 'https://www.psikolog.org.tr' },
      { name: 'American Psychiatric Association, DSM-5-TR', url: 'https://www.psychiatry.org/psychiatrists/practice/dsm' },
    ],
  },
  {
    slug: 'ilk-terapi-seansi',
    title: 'İlk terapi seansında neler olur?',
    description:
      'İlk terapi seansında ne konuşulur, ne kadar sürer, neler sorulur? Terapiye başlamadan önce bilmeniz gerekenler ve hazırlık önerileri.',
    cluster: 'A',
    supports: '/bireysel-terapi',
    date: '2026-11-16',
    updated: '2026-11-16',
    minutes: 5,
    img: '/img/p2.webp',
    imgAlt: 'Gün ışığı alan bir odada koltuk ve fincan',
    body: [
      { p: 'İlk terapi seansı birçok kişi için bilinmezliklerle dolu. “Ne anlatacağım?”, “Ağlarsam ne olur?”, “Ya beğenmezsem?” gibi sorular çok doğal. Bu yazıda ilk görüşmede genellikle neler olduğunu anlatıyorum.' },
      { h: 'Görüşme nasıl başlar?' },
      { p: 'İlk görüşmenin büyük kısmı tanışmaya ayrılır. Sizi terapiye getiren konuyu, bunun ne zamandır sürdüğünü ve hayatınızı nasıl etkilediğini konuşuruz. Ardından aileniz, ilişkileriniz, işiniz ve sağlığınız hakkında bazı sorular sorarım. Hiçbir soruyu yanıtlamak zorunda değilsiniz.' },
      { h: 'Gizlilik' },
      { p: 'Görüşmenin başında gizlilik kurallarını anlatırım. Konuşulanlar sizinle terapist arasında kalır. Tek istisna, sizin ya da başka birinin hayatının ciddi tehlikede olduğu durumlardır.' },
      { h: 'Hazırlık için öneriler' },
      {
        ul: [
          'Neden şimdi terapiye gelmek istediğinizi bir iki cümleyle not alın.',
          'Kullandığınız ilaçlar varsa adlarını yanınızda getirin.',
          'Terapiden ne beklediğinizi düşünün: “Bilmiyorum” da geçerli bir yanıttır.',
          'Online görüşüyorsanız sessiz bir oda ve kulaklık hazırlayın.',
        ],
      },
      { h: 'İlk seanstan sonra' },
      { p: 'İlk görüşmenin sonunda nasıl bir yol izleyebileceğimizi, görüşme sıklığını ve yaklaşık süreyi konuşuruz. Terapistle aranızdaki uyum terapinin başarısında en önemli etkenlerden biridir. İlk iki üç görüşmede kendinizi rahat hissetmiyorsanız bunu söylemeniz ve gerekirse başka bir terapistle devam etmeniz tamamen doğaldır.' },
      { p: 'Bireysel görüşmelerin nasıl ilerlediğini ve hangi konularda çalıştığımı [Beylikdüzü’nde bireysel terapi](/bireysel-terapi) sayfasında bulabilirsiniz. Ücretler için [seans ücretleri](/ucretler) sayfasına göz atabilirsiniz.' },
    ],
  },
  {
    slug: 'psikolog-seans-ucretleri',
    title: 'Psikolog seans ücretleri neye göre değişir?',
    description:
      'Psikolog seans ücretlerini belirleyen etkenler: uzmanlık, seans süresi, görüşme türü ve konum. Seans ücreti sorarken nelere dikkat etmeli?',
    cluster: 'A',
    supports: '/ucretler',
    date: '2026-11-23',
    updated: '2026-12-10',
    minutes: 4,
    img: '/img/cay.webp',
    imgAlt: 'Tabağında bir fincan çay',
    body: [
      { p: 'Psikolog ararken en çok sorulan sorulardan biri seans ücreti. Aynı ilçede bile ücretler arasında büyük farklar görmek mümkün. Bu farkın arkasında birkaç belirleyici etken var.' },
      { h: 'Ücreti belirleyen etkenler' },
      {
        ul: [
          '**Uzmanlık ve deneyim:** Klinik psikoloji yüksek lisansı, ek terapi eğitimleri ve yıllara dayanan deneyim ücreti etkiler.',
          '**Görüşme türü:** Çift ve aile görüşmeleri daha uzun sürdüğü ve birden fazla kişiyle yapıldığı için bireysel seanslardan daha yüksek ücretlendirilir.',
          '**Seans süresi:** Bireysel seanslar genellikle 45-50 dakika, çift görüşmeleri 60-75 dakika, aile görüşmeleri 90 dakikadır.',
          '**Yüz yüze ya da online:** Bazı psikologlar online seanslarda farklı ücret uygular.',
          '**Psikolojik testler:** Test uygulaması, puanlama ve rapor yazımı ayrı bir emek gerektirdiği için ayrıca ücretlendirilir.',
        ],
      },
      { h: 'Ücret sorarken nelere dikkat etmeli?' },
      {
        ul: [
          'Seans süresini sorun: aynı ücret 40 dakika da olabilir, 50 dakika da.',
          'İptal kurallarını öğrenin: kaç saat öncesine kadar ücretsiz iptal yapılabiliyor?',
          'Ön görüşme olup olmadığını sorun: kısa bir ücretsiz görüşme, uyumu görmenin iyi bir yoludur.',
          'Psikoloğun eğitimini ve unvanını sorun: “psikolog” ile “klinik psikolog” aynı şey değildir.',
        ],
      },
      { h: 'Sigorta seansları karşılar mı?' },
      { p: 'Özel sağlık sigortalarının çoğu psikolog seanslarını karşılamaz ya da sınırlı sayıda seansı kısmen karşılar. Poliçenizdeki “psikoterapi” ya da “ayakta tedavi” maddelerini kontrol etmeniz ve sigorta şirketinize sormanız en doğrusu.' },
      { p: 'Güncel ücretlerimi, seans sürelerini ve iptal koşullarını [Beylikdüzü psikolog seans ücretleri](/ucretler) sayfasında açıkça paylaşıyorum.' },
    ],
  },
  {
    slug: 'panik-atak-belirtileri',
    title: 'Panik atak belirtileri ve atak anında ne yapılmalı?',
    description:
      'Panik atak belirtileri nelerdir, ne kadar sürer, kalp krizinden nasıl ayırt edilir? Atak anında uygulayabileceğiniz adımlar.',
    cluster: 'B',
    supports: '/bireysel-terapi/panik-atak',
    date: '2026-11-30',
    updated: '2026-11-30',
    minutes: 6,
    img: '/svg/09-konu-kaygi.svg',
    imgAlt: 'Pencere kenarında oturan bir kişi',
    body: [
      { p: 'Metrobüste, bir toplantıda ya da gece yatağınızdayken birden kalbiniz çarpmaya başlıyor, nefesiniz daralıyor ve bir şeylerin çok kötü gideceği hissine kapılıyorsunuz. Panik atak yaşayanların büyük çoğunluğu ilk atağı kalp krizi sanarak acile gider.' },
      { h: 'Panik atak belirtileri' },
      { p: 'Panik atak, birkaç dakika içinde zirveye ulaşan yoğun bir korku dalgasıdır. Atak sırasında aşağıdaki belirtilerden birkaçı bir arada görülür:' },
      {
        ul: [
          'Kalp çarpıntısı ya da kalbin hızla atması',
          'Terleme, titreme ya da sarsılma',
          'Nefes darlığı ya da boğulma hissi',
          'Göğüste baskı ya da ağrı',
          'Bulantı ya da karın ağrısı',
          'Baş dönmesi, sersemlik, bayılacak gibi olma',
          'Üşüme ya da ateş basması',
          'Uyuşma ya da karıncalanma',
          'Kendini ya da çevreyi gerçek dışı hissetme',
          'Kontrolü kaybetme, çıldırma ya da ölme korkusu',
        ],
      },
      { p: 'Ataklar genellikle 10 dakika içinde zirveye ulaşır ve 20-30 dakika içinde azalır.' },
      { h: 'Panik atak mı, kalp krizi mi?' },
      { p: 'Bu ayrımı kendi başınıza yapmaya çalışmayın. **Göğüs ağrısını ilk kez yaşıyorsanız ya da daha önceki ataklarınızdan farklıysa vakit kaybetmeden 112’yi arayın.** İki durumun neden karıştığını ve hekim kontrolünün neden önemli olduğunu [panik atak mı, kalp krizi mi yazısında](/blog/panik-atak-mi-kalp-krizi-mi) ayrıca anlattım.' },
      { h: 'Atak anında ne yapılmalı?' },
      {
        ul: [
          '**Ne olduğunu adlandırın:** “Bu bir panik atak. Tehlikeli değil ve geçecek.”',
          '**Nefesi yavaşlatın:** Dörde kadar sayarak burundan alın, altıya kadar sayarak ağızdan verin.',
          '**Kaçmayın:** Mümkünse bulunduğunuz yerde kalın. Kaçmak, beyne o yerin tehlikeli olduğunu öğretir.',
          '**Dikkatinizi dışarıya verin:** Etrafınızda gördüğünüz beş nesneyi, duyduğunuz dört sesi sayın.',
          '**Belirtilerle savaşmayın:** Belirtileri durdurmaya çalışmak çoğu zaman onları artırır. Dalganın geçmesine izin verin.',
        ],
      },
      { h: '“Ya yine olursa” korkusu' },
      { p: 'Panik atağı tek başına yaşamak panik bozukluk anlamına gelmez. Asıl sorun, ataklar tekrarladığında ortaya çıkan “ya yine olursa” korkusudur. Bu korku kişiyi metrobüse binmekten, kalabalık yerlere gitmekten ya da tek başına evden çıkmaktan alıkoyabilir.' },
      { p: 'Bu döngü bilişsel davranışçı terapiye çok iyi yanıt verir. Nasıl çalıştığımızı [panik atak terapisi](/bireysel-terapi/panik-atak) sayfasında anlattım. Kaygının daha genel bir örüntüye dönüştüğünü düşünüyorsanız [kaygı ve anksiyete](/bireysel-terapi/kaygi-anksiyete) sayfasına da göz atabilirsiniz.' },
      { note: taniUyarisi },
    ],
    sources: [
      { name: 'Dünya Sağlık Örgütü, Anxiety disorders', url: 'https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders' },
      { name: 'American Psychiatric Association, DSM-5-TR', url: 'https://www.psychiatry.org/psychiatrists/practice/dsm' },
    ],
  },
  {
    slug: 'cift-terapisi-nasil-isler',
    title: 'Çift terapisi nasıl işler, gerçekten işe yarar mı?',
    description:
      'Çift terapisinde ilk görüşmede ne olur, kaç seans sürer, terapist taraf tutar mı? Çift terapisinin ne zaman işe yaradığı ve ne zaman yaramadığı.',
    cluster: 'D',
    supports: '/cift-terapisi',
    date: '2026-12-07',
    updated: '2026-12-07',
    minutes: 6,
    img: '/img/cift.webp',
    imgAlt: 'Yol kenarında yan yana oturan bir çift',
    body: [
      { p: 'Çiftlerin çoğu terapiye ilişkileri ciddi biçimde yıprandıktan sonra gelir. Araştırmalar, çiftlerin sorunlarının başlamasından ortalama birkaç yıl sonra destek aradığını gösteriyor. Bu gecikmenin bir nedeni de çift terapisinin nasıl işlediğinin bilinmemesi.' },
      { h: 'İlk görüşmeler' },
      { p: 'İlk görüşmeyi birlikte yaparız: neden şimdi geldiğinizi, ilişkinizin hikâyesini ve her birinizin ne değişsin istediğini dinlerim. Ardından her biriniz için birer bireysel görüşme yaparım. Bu görüşmeler, partnerinin yanında söylemekte zorlandığı şeyleri anlatabilmesi ve kendi geçmişinin ilişkiye nasıl yansıdığını görebilmesi içindir.' },
      { h: 'Kavganın konusu değil, döngüsü' },
      { p: 'Çiftlerin çoğu aynı kavgayı farklı konular üzerinden tekrar tekrar yaşar: bulaşık, kayınvalide, telefon, para. Duygu odaklı çift terapisinde konuya değil döngüye bakarız. Genellikle bir taraf yakınlık için peşinden gider ve eleştirir, diğeri çatışmadan kaçmak için geri çekilir. İkisi de aslında aynı şeyden korkar: önemsiz olmaktan ya da yetersiz bulunmaktan.' },
      { p: 'Bu döngüyü birlikte görebildiğinizde, kavga “sen ve ben” değil “biz ve döngü” haline gelir. Değişim de çoğu zaman bu noktada başlar.' },
      { h: 'Terapist taraf tutar mı?' },
      { p: 'Hayır. Çift terapisinde danışan ilişkinin kendisidir. Bazı görüşmelerde birinizin daha çok konuştuğunu hissedebilirsiniz; bunu fark ettiğinizde söylemeniz süreç için çok değerlidir.' },
      { h: 'Ne zaman işe yarar, ne zaman yaramaz?' },
      {
        ul: [
          'İki tarafın da ilişki için emek vermeye en azından açık olması gerekir.',
          'İlişki dışında devam eden bir ilişki varsa, çift terapisi genellikle ilerleyemez.',
          'Fiziksel şiddet varsa, önce güvenlik planı ve bireysel destek gerekir; çift terapisi uygun değildir.',
          'Ayrılık kararı verilmiş olsa bile, ayrılığın nasıl olacağını konuşmak için çift görüşmeleri faydalı olabilir.',
        ],
      },
      { h: 'Kaç seans sürer?' },
      { p: 'Çoğu çift 12-20 görüşmede belirgin bir değişim fark eder. Aldatılma sonrası çalışmalar genellikle daha uzun sürer.' },
      { p: 'Beylikdüzü’ndeki ofisimde ya da online çift görüşmeleri yapıyorum. Ayrıntılar için [Beylikdüzü çift terapisi](/cift-terapisi) sayfasına, güven kırılması yaşadıysanız [aldatılma sonrası çift terapisi](/cift-terapisi/aldatilma) sayfasına göz atabilirsiniz.' },
    ],
  },
  {
    slug: 'deprem-kaygisi',
    title: 'Deprem kaygısıyla yaşamak: İstanbul’da hazırlık ve zihin',
    description:
      'İstanbul’da deprem kaygısı ne zaman normal, ne zaman bir soruna dönüşür? Hazırlığı kaygıdan ayırmak için pratik öneriler ve ne zaman destek almak gerektiği.',
    cluster: 'F',
    supports: '/bireysel-terapi/travma',
    date: '2026-12-14',
    updated: '2026-12-14',
    minutes: 6,
    img: '/img/bogaz.webp',
    imgAlt: 'Denizden İstanbul tarihi yarımada silueti',
    body: [
      { p: '6 Şubat 2023 depremlerinden sonra İstanbul’da birçok kişi her küçük sarsıntıda yerinden fırlıyor, gece uyumadan önce kaçış planını zihninde tekrar ediyor. Beylikdüzü, Avcılar ve Büyükçekmece gibi sahil ilçelerinde yaşayanlar için bu kaygı, zemin tartışmalarıyla birlikte daha da yoğun hissediliyor.' },
      { h: 'Deprem kaygısı ne zaman normaldir?' },
      { p: 'Gerçek bir riske karşı kaygı duymak sağlıklıdır; bizi hazırlık yapmaya iter. Deprem çantası hazırlamak, binanızın durumunu öğrenmek ve aile içinde buluşma noktası belirlemek kaygının işlevsel yanıdır.' },
      { h: 'Ne zaman bir soruna dönüşür?' },
      {
        ul: [
          'Haberleri ve deprem uygulamalarını saatlerce, kontrol edemeden takip ediyorsanız',
          'Kamyon geçtiğinde ya da kapı çarptığında yoğun panik yaşıyorsanız',
          'Gece uykuya dalamıyor ya da sık sık uyanıyorsanız',
          'Belirli binalara, katlara ya da toplu taşımaya girmekten kaçınıyorsanız',
          'Hazırlıklarınızı tamamlamanıza rağmen kaygınız hiç azalmıyorsa',
        ],
      },
      { h: 'Hazırlık ile kaygıyı ayırmak' },
      { p: 'Hazırlık bir sona sahiptir: çanta hazırlanır, plan yapılır, bina incelemesi yaptırılır ve iş biter. Kaygı ise hiç bitmez; her yeni haberle yeniden başlar. Kendinize şunu sorabilirsiniz: “Şu an yaptığım şey beni daha güvende mi kılıyor, yoksa yalnızca bir anlığına rahatlatıyor mu?”' },
      {
        ul: [
          '**Hazırlığı bir kez ve tamamen yapın:** Bir hafta sonu belirleyip deprem çantası, buluşma noktası ve önemli belgeler listesini tamamlayın. Resmi önerileri AFAD’ın sitesinden takip edebilirsiniz.',
          '**Haber takibine sınır koyun:** Günde bir ya da iki kez, belirli saatlerde.',
          '**Bedeni sakinleştirin:** Yavaş nefes, düzenli uyku ve hareket, sürekli tetikte olan sinir sistemini dengeler.',
          '**Çocuklarla yaşlarına uygun konuşun:** Kısa, dürüst ve “ne yapacağımızı biliyoruz” vurgusuyla.',
        ],
      },
      { h: 'Ne zaman destek almalı?' },
      { p: 'Deprem yaşamış ya da sevdiklerini depremde kaybetmiş kişilerde kabuslar, olayı tekrar tekrar zihinde yaşama ve hatırlatıcılardan kaçınma görülüyorsa bu travma sonrası stresin işareti olabilir. Bu belirtiler bir aydan uzun sürüyorsa profesyonel destek önerilir. Nasıl çalıştığımızı [travma ve travma sonrası stres terapisi](/bireysel-terapi/travma) sayfasında anlattım.' },
      { note: taniUyarisi },
    ],
    sources: [{ name: 'AFAD, Afet ve Acil Durum Yönetimi Başkanlığı', url: 'https://www.afad.gov.tr' }],
  },
]

/** Beslediği sayfa kapalıysa (ör. çocuk-ergen sayfaları) yazı da yayından kalkar */
export const posts: Post[] = [...basePosts, ...postsA, ...postsB, ...postsC, ...postsD, ...postsE, ...postsF, ...postsG].filter((p) => !offPaths.has(p.supports))

export const getPost = (slug: string) => posts.find((p) => p.slug === slug)
export const postsFor = (path: string) => posts.filter((p) => p.supports === path)
export const latestPosts = (n: number) => [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, n)

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00+03:00`).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
