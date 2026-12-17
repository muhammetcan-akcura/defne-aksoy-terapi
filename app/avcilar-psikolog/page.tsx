import LocationPage from '@/components/LocationPage'
import { locations } from '@/lib/locations'
import { pageMeta } from '@/lib/routes'

const l = locations.find((x) => x.slug === 'avcilar-psikolog')!

export const metadata = pageMeta({ title: l.title, description: l.description, path: '/avcilar-psikolog' })

export default function Page() {
  return <LocationPage l={l} />
}
