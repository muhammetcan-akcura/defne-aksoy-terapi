import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Episodes from '@/components/Episodes'
import HeroSlider from '@/components/HeroSlider'
import JsonLd from '@/components/JsonLd'
import Newsletter from '@/components/Newsletter'
import PostCards from '@/components/PostCards'
import { mapsUrl } from '@/components/SiteFooter'
import TopicRail from '@/components/TopicRail'
import { latestPosts } from '@/lib/blog'
import { about, cardText, formatTL, mahalleler, podcast, site, workshop } from '@/lib/content'
import { imgSize } from '@/lib/images'
import { locations } from '@/lib/locations'
import { servicePath, topServices } from '@/lib/services'

// Ana sayfa "Beylikdüzü psikolog" sorgusunun tek sahibidir (Topical Map, bölüm 5).
export const metadata: Metadata = {
  title: { absolute: site.title },
  alternates: { canonical: '/' },
  openGraph: { url: '/', type: 'website', locale: 'tr_TR', siteName: site.name, title: site.title, description: site.description, images: [{ url: '/og.jpg', width: 1200, height: 630 }] },
}

export default function Home() {
  const seatPct = Math.round((workshop.taken / workshop.seats) * 100)

  return (
    <>
      <JsonLd />
      <HeroSlider />
      <TopicRail />

      <section className="svc" id="hizmetler">
        <div className="w">
          <div className="top">
            <h2>Beylikdüzü’nde birlikte çalışmanın yolları</h2>
            <Link className="more" href="/ucretler">
              Tüm ücretler →
            </Link>
          </div>
          <div className="cards c3">
            {topServices.map((s) => (
              <article key={s.slug} className="card">
                <Image src={s.img} alt="" {...imgSize(s.img)} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 400px" />
                <div className="in">
                  <h3>
                    <Link href={servicePath(s)}>{s.name}</Link>
                  </h3>
                  <p>{cardText[s.slug]}</p>
                  {s.price && (
                    <div className="pr">
                      <b>{formatTL(s.price)}</b>
                      <span>{s.length}</span>
                    </div>
                  )}
                  <Link className="pill ol" href={servicePath(s)}>
                    Ayrıntılar
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about" id="hakkimda">
        <div className="w">
          <div className="ph">
            <Image src="/img/p1.webp" alt="Terapi odasında karşılıklı oturan terapist ve danışan" width={1200} height={675} sizes="(max-width: 1000px) 100vw, 600px" />
          </div>
          <div>
            <h2>{about.heading}</h2>
            <p>{about.text}</p>
            <Link className="pill" href="/hakkimda">
              Hakkımda daha fazlası
            </Link>
          </div>
        </div>
        <div className="w">
          <div className="ways">
            {about.ways.map((w) => (
              <div key={w.title}>
                <b>{w.title}</b>
                <span>{w.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="loc" id="ulasim">
        <div className="w">
          <div>
            <h2>Beylikdüzü ofisine ulaşım</h2>
            <p className="lead">
              Ofis {site.address.street} {site.address.district}’nde, E-5 üzerindeki metrobüs hattına yürüme mesafesinde. Binanın yakınında otopark var.
            </p>
            <a className="pill ol" href={mapsUrl} target="_blank" rel="noopener noreferrer">
              Haritada aç
            </a>
          </div>
          <div>
            <h3>Beylikdüzü’nün tüm mahallelerinden</h3>
            <p>{mahalleler.join(', ')} mahallelerinden gelen danışanlar ofise çoğunlukla yürüyerek, metrobüsle ya da kısa bir araç yolculuğuyla ulaşıyor.</p>
            <h3>Çevre ilçelerden</h3>
            <p>
              {locations.map((l, i) => (
                <span key={l.slug}>
                  <Link href={`/${l.slug}`}>{l.from} ulaşım</Link>
                  {i < locations.length - 1 ? ' · ' : ''}
                </span>
              ))}
              . Büyükçekmece’den araçla gelen danışanlar için de otopark var. Uzak semtlerden ve yurt dışından <Link href="/online-terapi">online terapi</Link> ile görüşebiliriz.
            </p>
          </div>
        </div>
      </section>

      <section className="pod" id="divan" aria-labelledby="divan-baslik">
        <div className="w">
          <div className="pcard">
            <Image src="/svg/03-divan-podcast.svg" alt="Divan podcast mikrofonu ve ses dalgaları illüstrasyonu" width={960} height={600} sizes="(max-width: 1000px) 100vw, 520px" />
            <div className="in">
              <h2 id="divan-baslik">{podcast.name}</h2>
              <p>{podcast.text}</p>
              <div className="pl">
                {podcast.platforms.map((p) => (
                  <a key={p} href="#divan">
                    {p}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="eps">
            <h3>Son bölümler</h3>
            <Episodes />
            <a className="more" href="#divan">
              Tüm bölümleri görün →
            </a>
          </div>
        </div>
      </section>

      <section className="ws" id="atolye">
        <div className="w">
          <div>
            <span className="tag">
              <i>{workshop.tag}</i> {workshop.dates}
            </span>
            <h2>{workshop.title}</h2>
            <p className="lead">{workshop.text}</p>
            <ul>
              {workshop.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="price">
              <b>{formatTL(workshop.price)}</b>
              <a className="pill" href="#randevu" data-topic={`Atölye: ${workshop.title}`}>
                Yerimi ayırt
              </a>
            </div>
            <p className="seats">
              {workshop.seats} yerden {workshop.taken}’i doldu{' '}
              <i aria-hidden="true" style={{ ['--p' as string]: `${seatPct}%` }} />
            </p>
          </div>
          <div className="ph">
            <Image src="/svg/02-bayram-sofrasi-sinirlar.svg" alt="Bayram sofrasında sınır koymak atölyesi illüstrasyonu" width={800} height={640} sizes="(max-width: 1000px) 320px, 440px" />
          </div>
        </div>
      </section>

      <div className="w home-posts">
        <PostCards items={latestPosts(3)} heading="Son yazılar" />
        <Link className="more" href="/blog">
          Tüm yazılar →
        </Link>
      </div>

      <section className="nl" id="mektup">
        <div className="w">
          <div className="ph">
            <Image src="/svg/15-randevu-pazar-mektubu.svg" alt="Pazar Mektubu zarfı ve 15 dakikalık ön görüşme saati illüstrasyonu" width={800} height={640} sizes="(max-width: 1000px) 100vw, 600px" />
          </div>
          <div>
            <h2>Pazar Mektubu: ilişkiler üzerine haftada bir kısa yazı.</h2>
            <Newsletter />
            <ul>
              <li>Haftanın konusu ve üzerine düşünmek için bir soru</li>
              <li>Divan’ın yeni bölümünden kısa notlar</li>
              <li>Atölye ve etkinlik duyuruları, herkesten önce</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
