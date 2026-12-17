import Link from 'next/link'
import { Fragment } from 'react'
import { isLive } from '@/lib/routes'

// Metin içindeki [link metni](/adres) ve **kalın** işaretlerini işler.
const RE = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g

export default function Rich({ text }: { text: string }) {
  const out: React.ReactNode[] = []
  let last = 0
  for (const m of text.matchAll(RE)) {
    const i = m.index ?? 0
    if (i > last) out.push(text.slice(last, i))
    if (m[3]) out.push(<strong key={i}>{m[3]}</strong>)
    else if (!isLive(m[2])) out.push(m[1])
    else if (m[2].startsWith('/')) out.push(<Link key={i} href={m[2]}>{m[1]}</Link>)
    else out.push(<a key={i} href={m[2]} target="_blank" rel="noopener noreferrer">{m[1]}</a>)
    last = i + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return <Fragment>{out}</Fragment>
}
