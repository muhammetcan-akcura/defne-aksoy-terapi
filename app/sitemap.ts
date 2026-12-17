import type { MetadataRoute } from 'next'
import { posts } from '@/lib/blog'
import { abs, allPaths } from '@/lib/routes'

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Map(posts.map((p) => [`/blog/${p.slug}`, new Date(`${p.updated}T12:00:00+03:00`)]))
  return allPaths.map((path) => ({
    url: abs(path),
    lastModified: updated.get(path) ?? new Date(),
    changeFrequency: path.startsWith('/blog/') ? 'monthly' : 'weekly',
    priority: path === '/' ? 1 : path.split('/').length === 2 ? 0.8 : 0.6,
  }))
}
