import { LegacyRoute } from '@/ui/legacy-route'

export const metadata = { robots: { index: false, follow: false } }

export default function Page() {
  return <LegacyRoute path="/admin/moments/category/" />
}
