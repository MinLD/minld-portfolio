import { LegacyRoute } from '@/ui/legacy-route'

export const metadata = { robots: { index: false } }

export default function Page() {
  return <LegacyRoute section="about" anchors={['story', 'experience', 'skills']} />
}
