import { LegacyRoute } from '@/ui/legacy-route'

export const metadata = { robots: { index: false } }

export default function Page() {
  return <LegacyRoute path="/projects/preview/" />
}
