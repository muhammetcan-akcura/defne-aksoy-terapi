import Image from 'next/image'
import Link from 'next/link'
import { postsFor } from '@/lib/blog'
import { formatTL, site } from '@/lib/content'
import { imgSize } from '@/lib/images'
import { abs } from '@/lib/routes'
import { childrenOf, getTop, servicePath, subServices, type Service } from '@/lib/services'
import AuthorBox from './AuthorBox'
import Breadcrumbs from './Breadcrumbs'
import FaqList from './FaqList'
import JsonLdScript from './JsonLdScript'
import PostCards from './PostCards'
import Sections from './Sections'

// Hizmet ve alt hizmet sayfalarının ortak şablonu (Topical Map, bölüm 6: iç linkleme kuralları burada uygulanır).
export default function ServicePage({ s }: { s: Service }) {
  const parent = s.parent ? getTop(s.parent) : undefined
  const path = servicePath(s)
  const price = s.price ?? parent?.price
  const length = s.length ?? parent?.length
  const kids = childrenOf(s.slug)
  const siblings = (s.siblings ?? []).map((slug) => subServices.find((x) => x.parent === s.parent && x.slug === slug)).filter((x): x is Service => !!x)
  // Hizmet sayfası: kendi yazıları + alt sayfalarını besleyen yazılar. Alt sayfa: yalnızca kendi yazıları.
  const related = [...postsFor(path), ...kids.flatMap((k) => postsFor(servicePath(k)))].slice(0, 3)

  const crumbs = parent ? [{ name: parent.name, path: servicePath(parent) }, { name: s.name, path }] : [{ name: s.name, path }]

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <JsonLdScript
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: s.name,
          description: s.description,
          url: abs(path),
          serviceType: s.name,
          areaServed: ['Beylikdüzü', 'Esenyurt', 'Büyükçekmece', 'Avcılar', 'İstanbul'],
          provider: { '@id': `${abs('/')}#practice` },
          ...(price ? { offers: { '@type': 'Offer', price, priceCurrency: 'TRY' } } : {}),
        }}
      />

      <section className="phero">
        <div className="w">
          <div>
            {parent && (
              <Link className="kicker" href={servicePath(parent)}>
                {parent.name}
              </Link>
            )}
            <h1>{s.h1}</h1>
            <p className="lead">{s.lead}</p>
            <div className="acts">
              <a className="pill" href="#randevu" data-topic={s.name}>
                Ücretsiz ön görüşme
              </a>
              <a className="pill ol" href={`tel:${site.phoneIntl}`}>
                {site.phone}
              </a>
            </div>
          </div>
          <div className="ph">
            <Image src={s.img} alt={s.imgAlt} {...imgSize(s.img)} priority sizes="(max-width: 1000px) 100vw, 520px" />
          </div>
        </div>
      </section>

      <div className="w doc">
        <article className="prose">
          <Sections items={s.sections} />

          {kids.length > 0 && (
            <section>
              <h2>{s.name} kapsamında çalıştığım konular</h2>
              <ul className="links">
                {kids.map((k) => (
                  <li key={k.slug}>
                    <Link href={servicePath(k)}>{k.name}</Link>
                    <span>{k.lead}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <FaqList faqs={s.faqs} />
          <AuthorBox />
        </article>

        <aside className="side">
          <div className="box">
            {price ? (
              <>
                <b>{formatTL(price)}</b>
                <span>{length}</span>
              </>
            ) : null}
            <p>İlk adım olarak 15 dakikalık ücretsiz ön görüşme. Beylikdüzü’ndeki ofiste ya da online.</p>
            <a className="pill" href="#randevu" data-topic={s.name}>
              Randevu al
            </a>
            <Link className="more" href="/ucretler">
              Tüm ücretler →
            </Link>
          </div>
          {(siblings.length > 0 || parent) && (
            <nav className="box" aria-label="İlgili sayfalar">
              <h3>İlgili sayfalar</h3>
              <ul>
                {parent && (
                  <li>
                    <Link href={servicePath(parent)}>{parent.name}</Link>
                  </li>
                )}
                {siblings.map((x) => (
                  <li key={x.slug}>
                    <Link href={servicePath(x)}>{x.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </aside>
      </div>

      {related.length > 0 && (
        <div className="w">
          <PostCards items={related} heading="İlgili yazılar" />
        </div>
      )}
    </>
  )
}
