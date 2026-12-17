import Image from 'next/image'
import Link from 'next/link'
import { imgSize } from '@/lib/images'
import { clusters, formatDate, type Post } from '@/lib/blog'

export default function PostCards({ items, heading }: { items: Post[]; heading?: string }) {
  if (!items.length) return null
  return (
    <section className="posts">
      {heading && <h2>{heading}</h2>}
      <div className="pgrid">
        {items.map((p) => (
          <article key={p.slug} className="pcard2">
            <Link href={`/blog/${p.slug}`}>
              <Image src={p.img} alt="" {...imgSize(p.img)} sizes="(max-width: 700px) 100vw, 380px" />
              <span className="k">{clusters[p.cluster]}</span>
              <h3>{p.title}</h3>
              <small>
                {formatDate(p.date)} · {p.minutes} dk okuma
              </small>
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
