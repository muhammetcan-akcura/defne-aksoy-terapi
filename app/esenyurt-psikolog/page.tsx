import LocationPage from '@/components/LocationPage'
import { locations } from '@/lib/locations'
import { pageMeta } from '@/lib/routes'

const l = locations.find((x) => x.slug === 'esenyurt-psikolog')!

export const metadata = pageMeta({ title: l.title, description: l.description, path: '/esenyurt-psikolog' })

export default function Page() {
  return <LocationPage l={l} />
}
