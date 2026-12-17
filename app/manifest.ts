import type { MetadataRoute } from 'next'
import { site } from '@/lib/content'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name}, ${site.jobTitle}`,
    short_name: site.name,
    description: site.description,
    lang: 'tr',
    start_url: '/',
    display: 'standalone',
    background_color: '#f4efe8',
    theme_color: '#2b2546',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  }
}
