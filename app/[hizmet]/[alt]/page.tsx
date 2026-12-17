import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ServicePage from '@/components/ServicePage'
import { pageMeta } from '@/lib/routes'
import { getSub, servicePath, subServices } from '@/lib/services'

type Props = { params: Promise<{ hizmet: string; alt: string }> }

export const dynamicParams = false
export const generateStaticParams = () => subServices.map((s) => ({ hizmet: s.parent!, alt: s.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { hizmet, alt } = await params
  const s = getSub(hizmet, alt)
  return s ? pageMeta({ title: s.title, description: s.description, path: servicePath(s) }) : {}
}

export default async function Page({ params }: Props) {
  const { hizmet, alt } = await params
  const s = getSub(hizmet, alt)
  if (!s) notFound()
  return <ServicePage s={s} />
}
