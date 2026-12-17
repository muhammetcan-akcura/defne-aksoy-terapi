// Blog yazılarının ortak tipleri. Yazılar konu kümelerine göre bu klasördeki dosyalarda.
// Metinlerde [link metni](/adres) ve **kalın** yazılabilir.

export type Block = { h: string } | { p: string } | { ul: string[] } | { note: string }

export type Post = {
  slug: string
  title: string
  description: string
  cluster: string
  /** Bu yazının beslediği sayfanın adresi */
  supports: string
  date: string
  updated: string
  minutes: number
  img: string
  imgAlt: string
  body: Block[]
  sources?: { name: string; url: string }[]
}

export const taniUyarisi = 'Bu yazı bilgilendirme amaçlıdır ve tanı koymaz. Kendinize ya da bir başkasına zarar verme düşünceniz varsa hemen 112 Acil Çağrı Merkezi’ni arayın.'
