import { LegacyRoute } from '@/ui/legacy-route'

export const metadata = {
  alternates: { canonical: '/', languages: { vi: '/vi/', en: '/en/' } },
}

export default function Page() {
  return <LegacyRoute />
}
