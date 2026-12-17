import Image from 'next/image'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import JsonLdScript from '@/components/JsonLdScript'
import { about, site } from '@/lib/content'
import { abs, pageMeta } from '@/lib/routes'
import { COCUK_ERGEN_YAYINDA, KOSULLU_SAYFALAR_YAYINDA } from '@/lib/services'

// E-E-A-T sayfası: eğitim, sertifikalar, yaklaşımlar ve çalışma ilkeleri. Tüm yazar kutuları buraya link verir.
export const metadata = pageMeta({
  title: 'Hakkımda: Klinik Psikolog Defne Aksoy',
  description: 'Klinik psikolog Defne Aksoy’un eğitimi, sertifikaları, terapi yaklaşımları ve çalışma ilkeleri. Beylikdüzü’nde ve online bireysel, çift ve aile terapisi.',
  path: '/hakkimda',
})

const education = ['Psikoloji lisansı (2011)', 'Klinik psikoloji yüksek lisansı (2014)', 'Sistemik aile terapisi eğitimi, 2 yıl (2017)', 'Duygu odaklı çift terapisi (EFT) temel ve ileri eğitim (2019)', 'Bilişsel davranışçı terapi eğitimi ve süpervizyonu (2016)']
const conditional = ['EMDR I. ve II. düzey eğitimi (2020)', 'Cinsel terapi eğitimi (2022)', ...(COCUK_ERGEN_YAYINDA ? ['Çocuk ve ergenlerle çalışma ve oyun terapisi eğitimi (2021)', 'WISC-IV uygulayıcı sertifikası (2018)'] : [])]

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Hakkımda', path: '/hakkimda' }]} />
      <JsonLdScript
        data={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url: abs('/hakkimda'),
          mainEntity: { '@id': `${abs('/')}#person`, '@type': 'Person', name: site.name, jobTitle: site.jobTitle, knowsLanguage: site.languages },
        }}
      />
      <section className="phero">
        <div className="w">
          <div>
            <h1>{site.name}, {site.jobTitle}</h1>
            <p className="lead">{about.text}</p>
            <div className="acts">
              <a className="pill" href="#randevu">
                Ücretsiz ön görüşme
              </a>
            </div>
          </div>
          <div className="ph">
            <Image src="/svg/04-hakkimda-sistemik-terapi.svg" alt="Terapi odasında karşılıklı oturan terapist ve danışan illüstrasyonu" width={800} height={640} priority sizes="(max-width: 1000px) 100vw, 520px" />
          </div>
        </div>
      </section>
      <div className="w doc">
        <article className="prose">
          <section>
            <h2>Neden bu işi yapıyorum?</h2>
            <p>
              Terapi odasında en sık duyduğum cümle “Bunu ilk kez birine anlatıyorum.” Ailemizden, eşimizden ya da kendimizden bile saklı tuttuğumuz şeylerin güvenli bir yerde söylenebilmesi, değişimin çoğu zaman ilk adımı. On yılı aşkın süredir bireyler, çiftler ve ailelerle bu alanı birlikte kurmaya çalışıyorum.
            </p>
            <p>
              Özellikle geniş aile ilişkileri, evlilik ve ebeveynlik üzerine çalışıyorum. Türkiye’de aile, hem en büyük destek kaynağımız hem de en çok zorlandığımız yer. Bu iki gerçeği birlikte tutabilmek benim için terapinin merkezinde.
            </p>
          </section>
          <section>
            <h2>Eğitim ve sertifikalar</h2>
            <ul>
              {[...education, ...(KOSULLU_SAYFALAR_YAYINDA ? conditional : [])].map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2>Çalışma ilkelerim</h2>
            <ul>
              <li>
                <strong>Gizlilik:</strong> Görüşmelerde konuşulanlar meslek etiği ve KVKK kapsamında gizlidir.
              </li>
              <li>
                <strong>Yönlendirme:</strong> İlaç tedavisi gerektiğini düşündüğümde sizi bir psikiyatriste yönlendirir ve onunla iletişim halinde çalışırım.
              </li>
              <li>
                <strong>Süpervizyon:</strong> Çalışmalarımı düzenli olarak deneyimli meslektaşlarımla süpervizyonda değerlendiririm.
              </li>
              <li>
                <strong>Şeffaflık:</strong> Ücretlerimi ve iptal koşullarımı <Link href="/ucretler">ücretler sayfasında</Link> açıkça paylaşırım.
              </li>
            </ul>
          </section>
          <section>
            <h2>Nerede ve nasıl çalışıyorum?</h2>
            <p>
              Görüşmeleri {site.address.district}’ndeki ofisimde ve online yapıyorum. Seanslar Türkçe ve İngilizce. Hangi konularda çalıştığımı <Link href="/bireysel-terapi">bireysel terapi</Link>, <Link href="/cift-terapisi">çift terapisi</Link> ve{' '}
              <Link href="/aile-terapisi">aile terapisi</Link> sayfalarında bulabilirsiniz.
            </p>
          </section>
          <p className="note">Demo sitedir: kişi, eğitim bilgileri ve sertifikalar örnektir.</p>
        </article>
      </div>
    </>
  )
}
