import { TaxonomyManager } from '@/ui/admin/taxonomy'
import { mockMomentCategories, mockMoments } from '@/mock/data'

export async function generateMetadata({ params }) {
  const { locale } = await params
  return { title: locale === 'en' ? 'Moment categories' : 'Danh mục moment' }
}

export default function Page() {
  return <TaxonomyManager kind="categories" initial={mockMomentCategories} momentSeed={mockMoments} />
}
