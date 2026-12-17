import type { Metadata, Viewport } from 'next'
import { Inter, Newsreader } from 'next/font/google'
import BookingSection from '@/components/BookingSection'
import Header from '@/components/Header'
import SiteFooter from '@/components/SiteFooter'
import { site } from '@/lib/content'
import { servicePath, topServices } from '@/lib/services'
import './globals.css'

const serif = Newsreader({ subsets: ['latin', 'latin-ext'], weight: ['400', '500'], variable: '--font-serif', display: 'swap' })
const sans = Inter({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  keywords: site.keywords,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  category: 'health',
  formatDetection: { telephone: true, email: false, address: false },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: `${site.name}, ${site.jobTitle}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
    images: ['/og.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
}

export const viewport: Viewport = {
  themeColor: '#2b2546',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <div className="ann">
          <div className="w">
            <span>{site.announcement.text}</span>
            <a href={site.announcement.link}>{site.announcement.cta}</a>
          </div>
        </div>
        <Header therapy={topServices.map((s) => ({ href: servicePath(s), label: s.name }))} />
        <main id="ust">{children}</main>
        <BookingSection />
        <SiteFooter />
      </body>
    </html>
  )
}
