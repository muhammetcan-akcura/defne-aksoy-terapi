import { podcast, site, workshop } from '@/lib/content'
import { topServices } from '@/lib/services'

// Google'ın yerel işletme, kişi ve etkinlik zengin sonuçları için schema.org verisi.
export default function JsonLd() {
  const base = site.url.replace(/\/$/, '')
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${base}/#website`,
        url: `${base}/`,
        name: site.name,
        inLanguage: 'tr-TR',
      },
      {
        '@type': 'Person',
        '@id': `${base}/#person`,
        name: site.name,
        jobTitle: site.jobTitle,
        knowsLanguage: site.languages,
        url: `${base}/`,
        image: `${base}/og.jpg`,
        worksFor: { '@id': `${base}/#practice` },
      },
      {
        '@type': ['MedicalBusiness', 'LocalBusiness'],
        '@id': `${base}/#practice`,
        name: `${site.name}, ${site.jobTitle}`,
        description: site.description,
        url: `${base}/`,
        image: `${base}/og.jpg`,
        telephone: site.phoneIntl,
        priceRange: '₺₺',
        currenciesAccepted: 'TRY',
        address: {
          '@type': 'PostalAddress',
          streetAddress: site.address.street,
          addressLocality: site.address.locality,
          addressRegion: site.address.region,
          addressCountry: site.address.country,
        },
        areaServed: [
          ...['Beylikdüzü', 'Esenyurt', 'Büyükçekmece', 'Avcılar'].map((name) => ({ '@type': 'AdministrativeArea', name })),
          { '@type': 'City', name: 'İstanbul' },
          { '@type': 'Country', name: 'Türkiye' },
        ],
        openingHoursSpecification: site.hours.map((h) => ({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: h.days,
          opens: h.opens,
          closes: h.closes,
        })),
        founder: { '@id': `${base}/#person` },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Terapi hizmetleri',
          itemListElement: topServices.filter((s) => s.price).map((s) => ({
            '@type': 'Offer',
            price: s.price,
            priceCurrency: 'TRY',
            itemOffered: { '@type': 'Service', name: s.name, description: s.description },
          })),
        },
      },
      {
        '@type': 'Event',
        name: workshop.title,
        description: workshop.text,
        startDate: workshop.startDate,
        endDate: workshop.endDate,
        eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
        eventStatus: 'https://schema.org/EventScheduled',
        location: { '@type': 'VirtualLocation', url: `${base}/#atolye` },
        organizer: { '@id': `${base}/#person` },
        offers: {
          '@type': 'Offer',
          price: workshop.price,
          priceCurrency: 'TRY',
          availability: 'https://schema.org/LimitedAvailability',
          url: `${base}/#atolye`,
        },
      },
      {
        '@type': 'PodcastSeries',
        name: podcast.name,
        description: podcast.text,
        url: `${base}/#divan`,
        author: { '@id': `${base}/#person` },
        inLanguage: 'tr-TR',
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      // XSS'e karşı "<" karakteri kaçırılır (Next.js dokümanındaki öneri).
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
