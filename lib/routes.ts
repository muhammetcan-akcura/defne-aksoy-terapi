import type { Metadata } from 'next'
import { posts } from './blog'
import { site } from './content'
import { locations } from './locations'
import { servicePath, services } from './services'

export const baseUrl = site.url.replace(/\/$/, '')
export const abs = (path: string) => `${baseUrl}${path === '/' ? '/' : path}`

/** Sitede yayında olan tüm sayfaların adresleri (sitemap ve iç link kontrolü için) */
export const allPaths: string[] = [
  '/',
  ...services.map(servicePath),
  '/ucretler',
  '/hakkimda',
  '/blog',
  ...posts.map((p) => `/blog/${p.slug}`),
  ...locations.map((l) => `/${l.slug}`),
]

const pathSet = new Set(allPaths)
/** Yayında olmayan sayfaya giden linkler düz metne çevrilir (ör. koşullu sayfalar kapatıldığında) */
export const isLive = (href: string) => !href.startsWith('/') || pathSet.has(href.split('#')[0] || '/')

/** Her sayfa için başlık, açıklama, canonical ve paylaşım kartı */
export function pageMeta({ title, description, path, type = 'website' }: { title: string; description: string; path: string; type?: 'website' | 'article' }): Metadata {
  const full = `${title} | ${site.name}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: 'tr_TR',
      url: path,
      siteName: site.name,
      title: full,
      description,
      images: [{ url: '/og.jpg', width: 1200, height: 630, alt: `${site.name}, ${site.jobTitle}` }],
    },
    twitter: { card: 'summary_large_image', title: full, description, images: ['/og.jpg'] },
  }
}
