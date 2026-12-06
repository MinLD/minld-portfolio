import { ContentManager } from '@/ui/admin/content-manager'
import { mockProjects, mockProjectTags, mockTechnologies } from '@/mock/data'

export async function generateMetadata({ params }) {
  const { locale } = await params
  return { title: locale === 'en' ? 'Manage projects' : 'Quản lý dự án' }
}

export default function Page() {
  return <ContentManager type="projects" initial={mockProjects} sourceTags={mockProjectTags} sourceRelated={mockTechnologies} />
}
