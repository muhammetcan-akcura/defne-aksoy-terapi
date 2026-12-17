// Lokasyon sayfaları (Topical Map: bölüm 4). Doorway sayfa riskine karşı her sayfanın en az yarısı o ilçeye özgü olmalı.
// Title ve H1'de "Beylikdüzü" geçmez; bu sorgunun sahibi ana sayfadır.

import type { Faq, Section } from './services'

export type Location = {
  slug: string
  district: string
  /** Ayrılma hâli: Esenyurt’tan, Avcılar’dan */
  from: string
  h1: string
  title: string
  description: string
  lead: string
  img: string
  imgAlt: string
  sections: Section[]
  faqs: Faq[]
  /** Bu ilçeden en çok aranan hizmetler */
  services: string[]
}

export const locations: Location[] = [
  {
    slug: 'esenyurt-psikolog',
    district: 'Esenyurt',
    from: 'Esenyurt’tan',
    h1: 'Esenyurt’ta yaşayanlar için psikolojik destek',
    title: 'Esenyurt Psikolog: Yüz Yüze ve Online Terapi',
    description:
      'Esenyurt’tan kısa bir yolculukla ulaşabileceğiniz klinik psikolog. Bireysel, çift ve aile terapisi; ulaşım bilgileri ve online görüşme seçeneği.',
    lead: 'Esenyurt’tan gelen danışanlarım ofise çoğunlukla metrobüs ya da kısa bir araç yolculuğuyla ulaşıyor. Yolun uzun geldiği haftalarda görüşmelere online devam etmek de mümkün.',
    img: '/img/goc.webp',
    imgAlt: 'Bekleme salonunda pencereden dışarı bakan bir kişi',
    sections: [
      {
        h: 'Esenyurt’tan ulaşım',
        p: [
          'Ofis, Esenyurt sınırına yakın bir noktada, E-5 üzerindeki metrobüs hattına yürüme mesafesinde. Esenyurt’un E-5’e yakın mahallelerinden metrobüs ya da minibüsle ulaşım trafiğe göre genellikle 15-30 dakika sürüyor. Araçla gelenler için binanın yakınında otopark var.',
          'Akşam saatlerinde E-5 trafiği yoğunlaştığı için Esenyurt’tan gelen danışanlarıma çoğunlukla hafta içi gündüz ya da cumartesi saatlerini öneriyorum.',
        ],
      },
      {
        h: 'Esenyurt’tan gelen danışanların sık getirdiği konular',
        p: [
          'Kalabalık aile evlerinde yaşamak, geniş aileyle sınırlar, uzun iş yolculuklarının yarattığı yorgunluk ve İstanbul’a yeni taşınmış olmanın getirdiği yalnızlık, Esenyurt’tan gelen danışanlarımın en sık konuştuğu konular arasında. Genç ailelerin çoğunlukta olduğu ilçede ebeveynlik ve çift ilişkisi de sık çalıştığımız alanlar.',
        ],
      },
      {
        h: 'Online seçenek',
        p: [
          'Yolun ve trafiğin terapiye devam etmenin önünde bir engel olmasını istemem. Görüşmelerin bir kısmını ya da tamamını [online terapi](/online-terapi) olarak sürdürebilirsiniz.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Esenyurt’ta ofisiniz var mı?',
        a: 'Hayır. Tek ofisim Beylikdüzü’nde, Esenyurt sınırına yakın. Esenyurt’tan gelemediğiniz haftalarda online görüşebiliriz.',
      },
      {
        q: 'Ücretler Esenyurt’tan gelenler için farklı mı?',
        a: 'Hayır. Tüm görüşmeler için aynı ücretler geçerli. Güncel ücretleri ücretler sayfasında bulabilirsiniz.',
      },
    ],
    services: ['cift-terapisi', 'aile-terapisi', 'bireysel-terapi'],
  },
  {
    slug: 'avcilar-psikolog',
    district: 'Avcılar',
    from: 'Avcılar’dan',
    h1: 'Avcılar’da yaşayanlar için psikolojik destek',
    title: 'Avcılar Psikolog: Yüz Yüze ve Online Terapi',
    description:
      'Avcılar’dan metrobüsle kısa sürede ulaşabileceğiniz klinik psikolog. Kaygı, deprem kaygısı, travma ve öğrencilere yönelik destek; online görüşme seçeneği.',
    lead: 'Avcılar’dan ofise E-5 üzerindeki metrobüs hattıyla aktarmasız ulaşabilirsiniz. Üniversite öğrencileri ve deprem kaygısıyla başvuran danışanlar Avcılar’dan en sık gelen gruplar arasında.',
    img: '/img/bogaz.webp',
    imgAlt: 'Denizden İstanbul silueti',
    sections: [
      {
        h: 'Avcılar’dan ulaşım',
        p: [
          'Avcılar, metrobüs hattının üzerinde olduğu için ofise ulaşım çoğunlukla aktarmasız. Avcılar merkezden metrobüsle yolculuk trafiğe göre genellikle 15-25 dakika sürüyor ve ofis metrobüs durağına yürüme mesafesinde.',
        ],
      },
      {
        h: 'Deprem kaygısı',
        p: [
          'Avcılar 1999 depreminde en çok etkilenen ilçelerden biriydi ve bu deneyim birçok ailenin hafızasında hâlâ canlı. İstanbul için beklenen deprem ve zemin tartışmaları, Avcılar’dan gelen danışanlarımın sık konuştuğu bir kaygı kaynağı. Hazırlığı kaygıdan ayırmak için [deprem kaygısı yazısına](/blog/deprem-kaygisi), yaşanmış bir deprem sonrası travma belirtileri için [travma terapisi](/bireysel-terapi/travma) sayfasına göz atabilirsiniz.',
        ],
      },
      {
        h: 'Üniversite öğrencileri',
        p: [
          'Avcılar’daki üniversite kampüsü nedeniyle ilçede çok sayıda öğrenci yaşıyor. Şehir değiştirmek, yalnızlık, sınav dönemleri ve gelecek kaygısı öğrencilerle en sık çalıştığım konular. Öğrencilere ayrılmış sınırlı sayıda indirimli seans için [ücretler](/ucretler) sayfasına bakabilirsiniz.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Avcılar’da ofisiniz var mı?',
        a: 'Hayır. Tek ofisim Beylikdüzü’nde ve Avcılar’dan metrobüsle aktarmasız ulaşılabiliyor.',
      },
      {
        q: 'Öğrenci indirimi var mı?',
        a: 'Her hafta öğrencilere ayrılmış sınırlı sayıda indirimli seans var. Ön görüşmede uygunluğu konuşabiliriz.',
      },
    ],
    services: ['bireysel-terapi', 'online-terapi', 'cift-terapisi'],
  },
]
