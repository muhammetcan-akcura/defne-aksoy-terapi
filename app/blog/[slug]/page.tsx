import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import AuthorBox from '@/components/AuthorBox'
import Breadcrumbs from '@/components/Breadcrumbs'
import JsonLdScript from '@/components/JsonLdScript'
import PostCards from '@/components/PostCards'
import Rich from '@/components/Rich'
import { clusters, formatDate, getPost, posts } from '@/lib/blog'
import { site } from '@/lib/content'
import { imgSize } from '@/lib/images'
import { abs, pageMeta } from '@/lib/routes'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug)
  return p ? pageMeta({ title: p.title, description: p.description, path: `/blog/${p.slug}`, type: 'article' }) : {}
}

export default async function Page({ params }: Props) {
  const p = getPost((await params).slug)
  if (!p) notFound()
  const path = `/blog/${p.slug}`
  // Aynı kümedeki diğer yazılar (küme içi linkleme)
  const sameCluster = posts.filter((x) => x.cluster === p.cluster && x.slug !== p.slug).slice(0, 3)

  return (
    <>
      <Breadcrumbs items={[{ name: 'Blog', path: '/blog' }, { name: p.title, path }]} />
      <JsonLdScript
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: p.title,
          description: p.description,
          url: abs(path),
          datePublished: p.date,
          dateModified: p.updated,
          inLanguage: 'tr-TR',
          image: abs('/og.jpg'),
          author: { '@type': 'Person', '@id': `${abs('/')}#person`, name: site.name, jobTitle: site.jobTitle, url: abs('/hakkimda') },
          publisher: { '@id': `${abs('/')}#practice` },
        }}
      />
      <div className="w post">
        <header>
          <span className="kicker">{clusters[p.cluster]}</span>
          <h1>{p.title}</h1>
          <p className="meta">
            {site.name} · {formatDate(p.date)} · {p.minutes} dk okuma
          </p>
          <Image src={p.img} alt={p.imgAlt} {...imgSize(p.img)} priority sizes="(max-width: 800px) 100vw, 760px" />
        </header>
        <article className="prose">
          {p.body.map((b, i) =>
            'h' in b ? (
              <h2 key={i}>{b.h}</h2>
            ) : 'p' in b ? (
              <p key={i}>
                <Rich text={b.p} />
              </p>
            ) : 'ul' in b ? (
              <ul key={i}>
                {b.ul.map((li) => (
                  <li key={li}>
                    <Rich text={li} />
                  </li>
                ))}
              </ul>
            ) : (
              <p key={i} className="callout">
                {b.note}
              </p>
            ),
          )}
          {p.sources && (
            <section className="sources">
              <h2>Kaynaklar</h2>
              <ul>
                {p.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <AuthorBox updated={formatDate(p.updated)} />
          <p>
            <Link className="more" href="/blog">
              ← Tüm yazılar
            </Link>
          </p>
        </article>
      </div>
      {sameCluster.length > 0 && (
        <div className="w">
          <PostCards items={sameCluster} heading="Aynı konudan yazılar" />
        </div>
      )}
    </>
  )
}
