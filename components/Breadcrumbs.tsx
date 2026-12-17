import Link from 'next/link'
import { abs } from '@/lib/routes'
import JsonLdScript from './JsonLdScript'

export type Crumb = { name: string; path: string }

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: 'Ana sayfa', path: '/' }, ...items]
  return (
    <>
      <nav className="crumbs" aria-label="Sayfa yolu">
        <ol>
          {all.map((c, i) => (
            <li key={c.path}>{i < all.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}</li>
          ))}
        </ol>
      </nav>
      <JsonLdScript
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
        }}
      />
    </>
  )
}
