import { ContentManager } from '@/ui/admin/content-manager'
import { mockMoments, mockMomentTags, mockMomentCategories } from '@/mock/data'

export async function generateMetadata({ params }) {
  const { locale } = await params
  return { title: locale === 'en' ? 'Manage moments' : 'Quản lý khoảnh khắc' }
}

export default function Page() {
  return <ContentManager type="moments" initial={mockMoments} sourceTags={mockMomentTags} sourceRelated={mockMomentCategories} />
}
