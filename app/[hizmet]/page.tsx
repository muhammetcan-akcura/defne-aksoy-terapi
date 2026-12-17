import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ServicePage from '@/components/ServicePage'
import { pageMeta } from '@/lib/routes'
import { getTop, servicePath, topServices } from '@/lib/services'

type Props = { params: Promise<{ hizmet: string }> }

// Yalnızca lib/services.ts'teki hizmetler üretilir; diğer adresler 404 döner.
export const dynamicParams = false
export const generateStaticParams = () => topServices.map((s) => ({ hizmet: s.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getTop((await params).hizmet)
  return s ? pageMeta({ title: s.title, description: s.description, path: servicePath(s) }) : {}
}

export default async function Page({ params }: Props) {
  const s = getTop((await params).hizmet)
  if (!s) notFound()
  return <ServicePage s={s} />
}
