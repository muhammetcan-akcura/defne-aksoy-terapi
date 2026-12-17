'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'
import { topics } from '@/lib/content'

export default function TopicRail() {
  const ref = useRef<HTMLDivElement>(null)

  const step = (d: number) => {
    const el = ref.current
    const card = el?.firstElementChild as HTMLElement | null
    if (!el || !card) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: d * (card.offsetWidth + 16) * 2, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <section className="topics" id="konular">
      <div className="w">
        <h2>Konuları keşfedin</h2>
      </div>
      <div
        className="rail"
        ref={ref}
        tabIndex={0}
        aria-label="Konular"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
      >
        {topics.map((t) => (
          <Link key={t.title} className="tc" href={t.href}>
            <Image src={t.img} alt="" width={800} height={800} sizes="200px" />
            <b>{t.title}</b>
            <small>{t.sub}</small>
          </Link>
        ))}
      </div>
      <div className="w rnav">
        <button className="round o" aria-label="Önceki konular" onClick={() => step(-1)}>
          ←
        </button>
        <button className="round o" aria-label="Sonraki konular" onClick={() => step(1)}>
          →
        </button>
      </div>
    </section>
  )
}
