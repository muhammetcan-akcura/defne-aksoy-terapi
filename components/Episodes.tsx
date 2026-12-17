'use client'

import { useState } from 'react'
import { podcast } from '@/lib/content'

export default function Episodes() {
  const [on, setOn] = useState<number | null>(null)

  return (
    <div>
      {podcast.episodes.map((e, i) => (
        <article key={e.title} className={`ep${on === i ? ' on' : ''}`}>
          <button className="play" type="button" aria-label={`${e.title} bölümünü oynat`} aria-pressed={on === i} onClick={() => setOn(on === i ? null : i)}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M6 4l10 6-10 6z" />
            </svg>
          </button>
          <div>
            <h3>{e.title}</h3>
            <p>{e.text}</p>
            <div className="meta">
              <span>{e.date}</span>
              <span>{e.length}</span>
            </div>
            <p className="now">Demo: bu bölüm için ses dosyası yok.</p>
          </div>
        </article>
      ))}
    </div>
  )
}
