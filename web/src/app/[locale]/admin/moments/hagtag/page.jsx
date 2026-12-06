import { TaxonomyManager } from '@/ui/admin/taxonomy'
import { mockMomentTags, mockMoments } from '@/mock/data'

export async function generateMetadata({ params }) {
  const { locale } = await params
  return { title: locale === 'en' ? 'Moment hashtags' : 'Thẻ ảnh' }
}

export default function Page() {
  return <TaxonomyManager kind="tags" initial={mockMomentTags} momentSeed={mockMoments} />
}
