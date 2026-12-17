import type { Post } from './types'

// G kümesi: Yerel ve güven
export const postsG: Post[] = [
  {
    slug: 'beylikduzunde-ucretsiz-psikolojik-destek',
    title: 'Beylikdüzü’nde ücretsiz psikolojik destek nereden alınır?',
    description:
      'Beylikdüzü ve çevresinde ücretsiz ya da düşük ücretli psikolojik destek seçenekleri: devlet hastaneleri, TRSM, belediye hizmetleri, üniversite klinikleri ve acil hatlar.',
    cluster: 'G',
    supports: '/',
    date: '2026-12-14',
    updated: '2026-12-14',
    minutes: 5,
    img: '/img/cay.webp',
    imgAlt: 'Masada iki bardak çay',
    body: [
      { p: 'Psikolojik destek almak herkesin hakkı, ama özel seans ücretleri herkes için ulaşılabilir değil. İyi haber şu: ücretsiz ya da düşük ücretli seçenekler sanıldığından fazla. Bir özel psikolog olarak bu yazıyı yazmamın nedeni basit: doğru yere yönlendirilmek, beklemekten iyidir.' },
      { h: 'Acil durumlarda' },
      {
        ul: [
          '**112 Acil Çağrı:** Kendinize ya da başkasına zarar verme riski varsa, vakit kaybetmeden arayın ya da en yakın hastanenin acil servisine gidin.',
          '**ALO 183:** Aile, kadın, çocuk ve sosyal hizmetler danışma hattı. Şiddet ve istismar durumlarında da yönlendirme yapar.',
          '**ALO 155:** Polis imdat hattı.',
        ],
      },
      { h: 'Devlet hastaneleri ve TRSM' },
      { p: 'Devlet hastanelerinin psikiyatri poliklinikleri, SGK kapsamında muayene ve tedavi sunar. Randevuyu **MHRS** üzerinden (182, e-Nabız ya da MHRS uygulaması) alabilirsiniz. Bazı hastanelerde klinik psikologlar da görev yapar ve psikiyatristin yönlendirmesiyle terapi ya da test hizmeti sunabilir.' },
      { p: '**Toplum Ruh Sağlığı Merkezleri (TRSM)** ise özellikle uzun süreli ruhsal rahatsızlıkları olan kişilere ve ailelerine ücretsiz takip ve psikososyal destek sağlar. Size en yakın merkezi İl Sağlık Müdürlüğü’nden ya da aile hekiminizden öğrenebilirsiniz.' },
      { h: 'Belediye hizmetleri' },
      { p: 'İstanbul’da birçok ilçe belediyesi ve İstanbul Büyükşehir Belediyesi, sosyal hizmet birimleri ya da aile danışma merkezleri aracılığıyla ücretsiz psikolojik danışmanlık sunuyor. Hizmetlerin kapsamı ve başvuru koşulları dönem dönem değişebildiği için Beylikdüzü Belediyesi’nin ve İBB’nin sosyal hizmet birimlerine ya da çağrı merkezlerine güncel bilgiyi sormanızı öneririm.' },
      { h: 'Üniversite klinikleri' },
      { p: 'Psikoloji bölümü olan bazı üniversitelerin uygulama merkezleri, süpervizyon altındaki psikologlarla düşük ücretli ya da ücretsiz terapi hizmeti verir. Bekleme süreleri olabilir ama nitelikli bir seçenektir. Avrupa yakasındaki üniversitelerin psikolojik danışmanlık merkezlerini araştırmanızı öneririm.' },
      { h: 'Öğrenciler ve çalışanlar için' },
      {
        ul: [
          'Öğrenciyseniz okulunuzun rehberlik servisi ya da üniversitenizin psikolojik danışmanlık merkezi ilk başvuru noktanız olabilir.',
          'Çalıştığınız kurumun çalışan destek programı (EAP) varsa, belirli sayıda ücretsiz seans hakkınız olabilir. İnsan kaynaklarına sormaya değer.',
          'Özel sağlık sigortanız varsa, poliçenizin psikolojik danışmanlığı kapsayıp kapsamadığını kontrol edin.',
        ],
      },
      { note: 'Kurumların hizmetleri, adresleri ve başvuru koşulları değişebilir. Başvurmadan önce güncel bilgiyi ilgili kurumdan teyit etmenizi öneririm.' },
      { p: 'Seans ücretlerini ve bu ücretin neye göre belirlendiğini [ücretler](/ucretler) sayfasında açıkça paylaştım. Beylikdüzü’ndeki muayenehaneme nasıl ulaşabileceğinizi ise [ana sayfada](/) bulabilirsiniz.' },
    ],
    sources: [
      { name: 'T.C. Sağlık Bakanlığı', url: 'https://www.saglik.gov.tr' },
      { name: 'MHRS', url: 'https://www.mhrs.gov.tr' },
    ],
  },
  {
    slug: 'psikolog-secerken-sorulacak-sorular',
    title: 'Psikolog seçerken sorulacak 10 soru',
    description:
      'Doğru psikoloğu nasıl seçersiniz? Eğitim, uzmanlık alanı, yöntem, ücret ve gizlilik hakkında ilk görüşmede sorabileceğiniz 10 soru ve dikkat edilmesi gereken işaretler.',
    cluster: 'G',
    supports: '/',
    date: '2026-10-19',
    updated: '2026-10-19',
    minutes: 6,
    img: '/img/p2.webp',
    imgAlt: 'Aydınlık bir terapi odası',
    body: [
      { p: 'Terapinin işe yaramasında en önemli etkenlerden biri, terapistle kurulan ilişkidir. Bu yüzden doğru psikoloğu seçmek için biraz zaman ayırmaya değer. İlk görüşmeden önce ya da ilk görüşmede sorabileceğiniz 10 soruyu bir araya getirdim. İyi bir psikolog bu sorulardan rahatsız olmaz, tersine memnun olur.' },
      { h: 'Eğitim ve uzmanlık' },
      {
        ul: [
          '**1. Hangi eğitimi aldınız?** Psikoloji lisansı, klinik psikoloji yüksek lisansı ya da doktorası, hangi yöntemlerde sertifikalı eğitim alındığı.',
          '**2. Hangi konularda çalışıyorsunuz?** Her konuda uzman olduğunu söyleyen biri yerine, sınırlarını açıkça söyleyen birini tercih edin.',
          '**3. Benim yaşadığım sorunla daha önce çalıştınız mı?**',
          '**4. Süpervizyon alıyor musunuz?** Düzenli süpervizyon, terapistin kendi çalışmasını denetlettiğini gösterir.',
        ],
      },
      { h: 'Yöntem ve süreç' },
      {
        ul: [
          '**5. Hangi yöntemle çalışıyorsunuz ve neden bu yöntem?**',
          '**6. Süreç nasıl ilerleyecek, ne kadar sürmesini bekliyorsunuz?** Kesin bir sayı beklemeyin ama kabaca bir çerçeve istemek hakkınız.',
          '**7. İlerlediğimizi nasıl anlayacağız?**',
        ],
      },
      { h: 'Pratik konular' },
      {
        ul: [
          '**8. Seans ücreti ne kadar, iptal koşullarınız neler?**',
          '**9. Gizlilik nasıl korunuyor ve sınırları neler?**',
          '**10. Psikiyatriste yönlendirme gerekirse nasıl bir yol izliyorsunuz?**',
        ],
      },
      { h: 'Dikkat edilmesi gereken işaretler' },
      {
        ul: [
          'Kesin sonuç ya da belirli seans sayısında “iyileşme” garantisi vermek',
          'Eğitimini ve unvanını açıkça paylaşmaktan kaçınmak',
          'Seansta kendi hayatından uzun uzun bahsetmek',
          'Terapi dışında arkadaşlık, iş ya da başka bir ilişki önermek',
          'Size yargılandığınızı ya da küçümsendiğinizi hissettirmek',
        ],
      },
      { h: 'Uyum da önemli' },
      { p: 'Doğru sorulara doğru yanıtlar almak her şey değildir. İlk birkaç görüşmenin sonunda kendinize şunu sorun: “Bu kişinin yanında kendimi anlaşılmış ve güvende hissediyor muyum?” Yanıt hayırsa, başka bir terapistle denemek tamamen normaldir ve iyi bir terapist bu kararınıza saygı duyar.' },
      { p: 'Psikolog ile psikiyatrist arasındaki farkı merak ediyorsanız [psikolog mu, psikiyatrist mi](/blog/psikolog-psikiyatrist-farki) yazısına göz atabilirsiniz. Kendi eğitimimi ve çalışma biçimimi [hakkımda](/hakkimda) sayfasında, ücretlerimi [ücretler](/ucretler) sayfasında paylaştım. Sorularınız için Beylikdüzü’ndeki muayenehaneme [ana sayfadan](/) ulaşabilirsiniz.' },
    ],
  },
]
