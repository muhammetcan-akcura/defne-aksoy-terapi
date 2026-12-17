import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import FaqList from '@/components/FaqList'
import { formatTL, workshop } from '@/lib/content'
import { pageMeta } from '@/lib/routes'
import { servicePath, topServices } from '@/lib/services'

// "beylikdüzü psikolog fiyatları" ve "psikolog seans ücreti" sorgularının sahibi bu sayfadır (Topical Map, bölüm 5).
export const metadata = pageMeta({
  title: 'Beylikdüzü Psikolog Seans Ücretleri 2027',
  description: 'Bireysel terapi, çift terapisi, aile terapisi, online terapi ve psikolojik test ücretleri. Seans süreleri, iptal koşulları ve ücretsiz ön görüşme.',
  path: '/ucretler',
})

const faqs = [
  { q: 'Ön görüşme gerçekten ücretsiz mi?', a: 'Evet. 15 dakikalık telefon ya da görüntülü görüşmede beklentilerinizi dinler, birlikte çalışmanın uygun olup olmadığına karar veririz. Herhangi bir yükümlülüğü yoktur.' },
  { q: 'İptal koşulları nelerdir?', a: 'Görüşmeden en az 24 saat önce yapılan iptaller ücretlendirilmez. Daha geç iptallerde seans ücreti alınır.' },
  { q: 'Ödeme nasıl yapılıyor?', a: 'Banka havalesi, kredi kartı ya da nakit. Online görüşmelerde ödeme görüşmeden önce yapılır.' },
  { q: 'Özel sağlık sigortası seansları karşılıyor mu?', a: 'Çoğu poliçe psikolog seanslarını karşılamaz ya da kısmen karşılar. Poliçenizdeki psikoterapi maddesini sigorta şirketinize sormanızı öneririm. İsterseniz her seans için fatura düzenlenir.' },
  { q: 'İndirimli seans var mı?', a: 'Öğrenciler ve düşük gelirli danışanlar için her hafta sınırlı sayıda indirimli seans ayırıyorum. Uygunluğu ön görüşmede konuşabiliriz.' },
]

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Ücretler', path: '/ucretler' }]} />
      <section className="phero short">
        <div className="w">
          <div>
            <h1>Seans ücretleri</h1>
            <p className="lead">
              Ücretleri açıkça paylaşıyorum, çünkü terapiye başlarken belirsizliğin olabildiğince az olması gerektiğine inanıyorum. Tüm görüşmeler Beylikdüzü’ndeki ofiste ya da online yapılabilir ve aynı ücrete tabidir.
            </p>
          </div>
        </div>
      </section>
      <div className="w doc">
        <article className="prose">
          <table className="prices">
            <thead>
              <tr>
                <th>Hizmet</th>
                <th>Süre</th>
                <th>Ücret</th>
              </tr>
            </thead>
            <tbody>
              {topServices.map((s) => (
                <tr key={s.slug}>
                  <td>
                    <Link href={servicePath(s)}>{s.name}</Link>
                  </td>
                  <td>{s.length}</td>
                  <td>{s.price ? formatTL(s.price) : '—'}</td>
                </tr>
              ))}
              <tr>
                <td>
                  <Link href="/#atolye">Grup atölyesi: {workshop.title}</Link>
                </td>
                <td>3 hafta, 90 dk</td>
                <td>{formatTL(workshop.price)}</td>
              </tr>
              <tr>
                <td>Ön görüşme</td>
                <td>15 dk</td>
                <td>Ücretsiz</td>
              </tr>
            </tbody>
          </table>
          <p className="note">Ücretler 2027 yılı için geçerlidir ve KDV dahildir. Demo sitedir, ücretler örnektir.</p>
          <section>
            <h2>Ücreti neler belirliyor?</h2>
            <p>
              Çift ve aile görüşmeleri birden fazla kişiyle yapıldığı ve daha uzun sürdüğü için bireysel seanslardan farklı ücretlendirilir. Psikolojik testlerde ücrete test uygulaması, puanlama, yazılı rapor ve geri bildirim görüşmesi dahildir. Seans ücretlerini etkileyen genel etkenleri{' '}
              <Link href="/blog/psikolog-seans-ucretleri">psikolog seans ücretleri yazısında</Link> anlattım.
            </p>
          </section>
          <FaqList faqs={faqs} />
        </article>
        <aside className="side">
          <div className="box">
            <b>Ücretsiz</b>
            <span>15 dk ön görüşme</span>
            <p>Hangi görüşmenin size uygun olduğundan emin değilseniz önce kısa bir ön görüşme yapalım.</p>
            <a className="pill" href="#randevu">
              Ön görüşme talep et
            </a>
          </div>
        </aside>
      </div>
    </>
  )
}
