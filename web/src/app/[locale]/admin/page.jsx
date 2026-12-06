import { Dashboard } from '@/ui/admin/dashboard'
import { mockProjects, mockMoments } from '@/mock/data'

export async function generateMetadata({ params }) {
  const { locale } = await params
  return { title: locale === 'en' ? 'Demo admin' : 'Quản trị demo' }
}

export default function Page() {
  return <Dashboard projectSeed={mockProjects} momentSeed={mockMoments} />
}
