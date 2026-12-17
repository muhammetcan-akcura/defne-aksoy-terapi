import type { Post } from './types'

// A kümesi: Terapiye başlamak
export const postsA: Post[] = [
  {
    slug: 'terapi-kac-seans-surer',
    title: 'Terapi kaç seans sürer, ne zaman biter?',
    description:
      'Terapinin süresi neye göre değişir? Kısa süreli ve uzun süreli terapi farkı, seans sıklığı ve terapinin bittiğini gösteren işaretler.',
    cluster: 'A',
    supports: '/bireysel-terapi',
    date: '2026-10-05',
    updated: '2026-10-05',
    minutes: 5,
    img: '/svg/05-bireysel-terapi.svg',
    imgAlt: 'Terapi odasında koltuk ve sehpa illüstrasyonu',
    body: [
      { p: 'Ön görüşmelerde en sık duyduğum sorulardan biri: “Kaç seans sürer?” Kesin bir sayı vermek mümkün değil, ama sürenin neye bağlı olduğunu anlatmak mümkün. Bu yazıda terapinin süresini belirleyen etkenleri ve terapinin ne zaman bitebileceğini anlatıyorum.' },
      { h: 'Süreyi belirleyen etkenler' },
      {
        ul: [
          '**Konunun ne kadar odaklı olduğu:** Belirli bir fobi ya da panik atak gibi tanımlı bir sorun, yıllardır tekrar eden ilişki örüntülerinden daha kısa sürede çalışılır.',
          '**Sorunun ne zamandır sürdüğü:** Birkaç aydır süren bir kaygı ile çocukluktan beri taşınan bir kaygı aynı sürede ele alınmaz.',
          '**Eşlik eden durumlar:** Depresyon, travma ya da madde kullanımı gibi eşlik eden konular süreci uzatabilir.',
          '**Görüşmelerin düzenliliği:** Haftalık ve düzenli görüşmeler, aralıklı görüşmelere göre daha hızlı ilerler.',
        ],
      },
      { h: 'Ortalama süreler' },
      { p: 'Bilişsel davranışçı terapide panik bozukluk, belirli fobiler ve uyku sorunları gibi konular çoğunlukla 8-16 seansta ele alınır. Kaygı ve depresyon çalışmaları genellikle 12-24 seans sürer. İlişki örüntüleri, çocukluk dönemi yaşantıları ve kişilik özellikleri üzerinde yapılan çalışmalar ise bir yıl ve üzeri sürebilir.' },
      { p: 'Bu sayılar ortalamadır. Bazı danışanlar birkaç görüşmede ihtiyaç duyduğu netliğe ulaşır. Bazıları ise yıllarca, aralıklarla terapiye döner.' },
      { h: 'Seans sıklığı' },
      { p: 'Başlangıçta haftada bir görüşme önerilir. Bu sıklık, görüşmeler arasındaki bağın kopmamasını sağlar. Belirgin bir iyileşme olduğunda görüşmeler iki haftada bire, ardından ayda bire seyrekleşebilir.' },
      { h: 'Terapinin bittiğini nasıl anlarız?' },
      {
        ul: [
          'Terapiye getirdiğiniz konu artık hayatınızı yönetmiyorsa',
          'Zor bir an geldiğinde ne yapacağınızı biliyorsanız',
          'Görüşmelerde konuşacak yeni bir şey bulmakta zorlanıyorsanız',
          'Terapide öğrendiklerinizi kendi başınıza uygulayabiliyorsanız',
        ],
      },
      { p: 'Terapinin sonu ani olmamalıdır. Bitişi birlikte planlar, son görüşmelerde neyin değiştiğini ve zorlandığınızda neler yapabileceğinizi gözden geçiririz. İhtiyaç duyduğunuzda her zaman geri dönebilirsiniz.' },
      { p: 'Bireysel görüşmelerin nasıl ilerlediğini [Beylikdüzü’nde bireysel terapi](/bireysel-terapi) sayfasında anlattım. İlk görüşmeyi merak ediyorsanız [ilk terapi seansı yazısına](/blog/ilk-terapi-seansi) göz atabilirsiniz.' },
    ],
  },
  {
    slug: 'psikologa-anlattiklarim-gizli-kalir-mi',
    title: 'Psikoloğa anlattıklarım gizli kalır mı?',
    description:
      'Terapide gizlilik nasıl işler? Psikoloğun bilgi paylaşmak zorunda olduğu istisnai durumlar, aileler, çiftler ve ergenlerle çalışırken gizlilik kuralları.',
    cluster: 'A',
    supports: '/',
    date: '2026-09-21',
    updated: '2026-09-21',
    minutes: 5,
    img: '/img/p3.webp',
    imgAlt: 'Birbirinin elini tutan iki kişi',
    body: [
      { p: 'Terapiye gelmeyi düşünen birçok kişinin aklındaki ilk soru gizlilik. “Anlattıklarımı birine söyler mi?”, “Bir kayıt tutuluyor mu?”, “İşyerim öğrenir mi?” Bu soruların her biri çok yerinde. Terapi ancak güvenli bir alanda işe yarar.' },
      { h: 'Temel kural: konuşulanlar sizinle terapist arasında kalır' },
      { p: 'Psikologlar meslek etiği gereği görüşmelerde konuşulanları gizli tutar. Kişisel verileriniz de Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında korunur. Görüşme notları kilitli ve şifreli tutulur, aileniz, eşiniz ya da işvereniniz dahil hiç kimseyle sizin yazılı onayınız olmadan paylaşılmaz.' },
      { h: 'Gizliliğin istisnaları' },
      { p: 'Gizlilik çok güçlü bir kuraldır ama mutlak değildir. Aşağıdaki durumlarda terapist bilgi paylaşmak zorunda kalabilir:' },
      {
        ul: [
          'Sizin hayatınızın ciddi ve yakın bir tehlikede olduğu durumlar',
          'Bir başkasının hayatının ciddi tehlikede olduğu durumlar',
          'Bir çocuğa ya da korunmaya muhtaç birine yönelik istismar ya da şiddet şüphesi gibi yasal bildirim zorunluluğu olan durumlar',
          'Mahkeme kararıyla bilgi istenmesi',
        ],
      },
      { p: 'Bu durumlarda bile yalnızca gerekli olan bilgi paylaşılır ve mümkünse bu adım önceden sizinle konuşulur.' },
      { h: 'Çift ve aile görüşmelerinde gizlilik' },
      { p: 'Çift terapisinde birinizle yaptığım bireysel görüşmede anlatılanların ortak görüşmelere nasıl taşınacağını en başta birlikte belirleriz. Genel ilke, çift terapisini zedeleyecek sırların uzun süre saklanmamasıdır. Aile görüşmelerinde de her bireyin kendi alanı korunur.' },
      { h: 'Ergenlerle çalışırken' },
      { p: 'Ergen bir danışanın anlattıklarını ebeveynleriyle ayrıntılı olarak paylaşmam. Ebeveynlere genel gidişatı ve evde neler yapabileceklerini aktarırım. Gencin güvenliği risk altındaysa bu kural değişir ve bunu ilk görüşmede herkese açıkça söylerim.' },
      { h: 'Online görüşmelerde gizlilik' },
      { p: 'Online görüşmeler uçtan uca şifreli platformlar üzerinden yapılır ve kaydedilmez. Sizin tarafınızda da kulaklık kullanmanız ve başkalarının duyamayacağı bir oda seçmeniz gizliliğin önemli bir parçasıdır.' },
      { p: 'Gizlilikle ilgili her sorunuzu ilk görüşmede sormanızı öneririm. Beylikdüzü’ndeki [psikolog ofisimizde](/) ve online yaptığım görüşmelerin çalışma ilkelerini [hakkımda sayfasında](/hakkimda) da bulabilirsiniz.' },
    ],
    sources: [{ name: 'Türk Psikologlar Derneği, Etik Yönetmelik', url: 'https://www.psikolog.org.tr' }],
  },
  {
    slug: 'online-terapi-ise-yarar-mi',
    title: 'Online terapi işe yarar mı? Yüz yüze terapiyle farkı',
    description:
      'Online terapi yüz yüze terapi kadar etkili mi? Kimler için uygun, kimler için değil? Online görüşmeden en iyi verimi almak için pratik öneriler.',
    cluster: 'A',
    supports: '/online-terapi',
    date: '2026-08-17',
    updated: '2026-08-17',
    minutes: 5,
    img: '/svg/08-online-seans.svg',
    imgAlt: 'Ekran üzerinden görüntülü görüşme illüstrasyonu',
    body: [
      { p: 'Pandemiyle birlikte online terapi hayatımıza hızla girdi ve birçok kişi için kalıcı bir seçenek oldu. Yine de “Ekran üzerinden gerçekten aynı şey olur mu?” sorusu sıkça soruluyor.' },
      { h: 'Araştırmalar ne söylüyor?' },
      { p: 'Kaygı bozuklukları, depresyon ve travma sonrası stres gibi birçok konuda yapılan karşılaştırmalı çalışmalar, online yürütülen bilişsel davranışçı terapinin yüz yüze terapiye benzer sonuçlar verdiğini gösteriyor. Terapinin işe yaramasında en belirleyici etken, terapistle kurulan güven ilişkisi. Bu ilişki ekran üzerinden de kurulabiliyor.' },
      { h: 'Online terapinin avantajları' },
      {
        ul: [
          'Yol ve trafik yok: İstanbul’da bu, bir görüşme için bir buçuk saat kazanmak demek.',
          'Yurt dışında yaşayanlar kendi dillerinde terapi alabiliyor.',
          'Çocuk bakımı, yoğun iş temposu ya da hareket kısıtlılığı olanlar için daha erişilebilir.',
          'Taşınma ya da seyahat sırasında terapiye ara vermek gerekmiyor.',
        ],
      },
      { h: 'Kimler için yüz yüze görüşme daha uygun?' },
      {
        ul: [
          'Kendine zarar verme riskinin yüksek olduğu dönemler',
          'Evde özel ve güvenli bir alan bulmanın mümkün olmadığı durumlar',
          'Ekran karşısında belirgin biçimde zorlanan ya da kopukluk hisseden kişiler',
          'Küçük çocuklarla oyun terapisi',
        ],
      },
      { h: 'Online görüşmeden en iyi verimi almak için' },
      {
        ul: [
          'Görüşme saatini bir randevu gibi koruyun, arada başka bir iş yapmayın.',
          'Kulaklık kullanın ve kimsenin duyamayacağı bir oda seçin.',
          'Görüşmeden önce birkaç dakika kendinize ayırın, sonrasında hemen işe dönmeyin.',
          'Bağlantı koparsa ne yapacağınızı baştan konuşun.',
        ],
      },
      { p: 'Görüşmeleri yüz yüze ve online arasında da değiştirebilirsiniz. Birçok danışanım çoğunlukla Beylikdüzü’ndeki ofise gelip yoğun dönemlerde online devam ediyor. Ayrıntılar için [online terapi](/online-terapi) sayfasına göz atabilirsiniz.' },
    ],
  },
]
