import Image from 'next/image'
import Link from 'next/link'
import { site } from '@/lib/content'
import { imgSize } from '@/lib/images'
import type { Location } from '@/lib/locations'
import { getTop, servicePath, type Service } from '@/lib/services'
import Breadcrumbs from './Breadcrumbs'
import FaqList from './FaqList'
import Sections from './Sections'

// Lokasyon sayfası: ana sayfaya ve en çok aranan 3 hizmete link verir (Topical Map, bölüm 6).
export default function LocationPage({ l }: { l: Location }) {
  const svcs = l.services.map(getTop).filter((x): x is Service => !!x)
  return (
    <>
      <Breadcrumbs items={[{ name: `${l.district} psikolog`, path: `/${l.slug}` }]} />
      <section className="phero">
        <div className="w">
          <div>
            <h1>{l.h1}</h1>
            <p className="lead">{l.lead}</p>
            <div className="acts">
              <a className="pill" href="#randevu">
                Ücretsiz ön görüşme
              </a>
              <a className="pill ol" href={`tel:${site.phoneIntl}`}>
                {site.phone}
              </a>
            </div>
          </div>
          <div className="ph">
            <Image src={l.img} alt={l.imgAlt} {...imgSize(l.img)} priority sizes="(max-width: 1000px) 100vw, 520px" />
          </div>
        </div>
      </section>
      <div className="w doc">
        <article className="prose">
          <Sections items={l.sections} />
          <section>
            <h2>{l.from} en çok başvurulan hizmetler</h2>
            <ul className="links">
              {svcs.map((s) => (
                <li key={s.slug}>
                  <Link href={servicePath(s)}>{s.name}</Link>
                  <span>{s.lead}</span>
                </li>
              ))}
            </ul>
            <p>
              Ofisin adresi, çalışma saatleri ve diğer hizmetler için <Link href="/">ofis ana sayfasına</Link> göz atabilirsiniz.
            </p>
          </section>
          <FaqList faqs={l.faqs} />
        </article>
        <aside className="side">
          <div className="box">
            <p>
              Ofis: {site.address.street}, {site.address.district}. Metrobüs hattına yürüme mesafesinde.
            </p>
            <a className="pill" href="#randevu">
              Randevu al
            </a>
            <Link className="more" href="/#ulasim">
              Ulaşım bilgileri →
            </Link>
          </div>
        </aside>
      </div>
    </>
  )
}
