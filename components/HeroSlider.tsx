'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { slides } from '@/lib/content'

export default function HeroSlider() {
  const ref = useRef<HTMLDivElement>(null)
  const [cur, setCur] = useState(0)
  const [auto, setAuto] = useState(true)
  const n = slides.length

  const go = useCallback(
    (i: number) => {
      const el = ref.current
      if (!el) return
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
      el.scrollTo({ left: (((i % n) + n) % n) * el.clientWidth, behavior: reduce ? 'auto' : 'smooth' })
    },
    [n],
  )

  useEffect(() => {
    if (!auto || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => go(cur + 1), 7000)
    return () => clearInterval(t)
  }, [auto, cur, go])

  const onScroll = () => {
    const el = ref.current
    if (el) setCur(Math.round(el.scrollLeft / el.clientWidth))
  }
  const manual = (i: number) => {
    setAuto(false)
    go(i)
  }

  return (
    <section className="hero" aria-label="Öne çıkanlar">
      <div className="slides" ref={ref} onScroll={onScroll} onPointerDown={() => setAuto(false)}>
        {slides.map((s, i) => {
          const H = i === 0 ? 'h1' : 'h2'
          return (
            <article key={s.heading} className={`slide ${s.tone}`} aria-roledescription="slayt" aria-label={`${i + 1} / ${n}`}>
              <div className="w">
                <div>
                  <span className="tag">
                    <i>{s.tag}</i> {s.tagNote}
                  </span>
                  <H>{s.heading}</H>
                  <p className="sub">{s.text}</p>
                  <a className={`pill${s.cta.light ? ' lt' : ''}`} href={s.cta.href} tabIndex={i === cur ? 0 : -1}>
                    {s.cta.label}
                  </a>
                </div>
                <div className="arch">
                  <Image src={s.img.src} alt={s.img.alt} width={s.img.w} height={s.img.h} priority={i === 0} sizes="(max-width: 1000px) 320px, 440px" />
                </div>
              </div>
            </article>
          )
        })}
      </div>
      <div className="hnav">
        <div className="w">
          <div className="dots" role="group" aria-label="Slayt seç">
            {slides.map((s, i) => (
              <button key={s.heading} type="button" aria-label={`Slayt ${i + 1}`} aria-current={i === cur} onClick={() => manual(i)} />
            ))}
          </div>
          <div className="arr">
            <button className="round" aria-label="Önceki slayt" onClick={() => manual(cur - 1)}>
              ←
            </button>
            <button className="round" aria-label="Sonraki slayt" onClick={() => manual(cur + 1)}>
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
