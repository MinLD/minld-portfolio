import { notFound } from 'next/navigation'
import { mockProjects } from '@/mock/data'
import { LegacyRoute } from '@/ui/legacy-route'

export const metadata = { robots: { index: false } }
export const dynamicParams = false

export function generateStaticParams() {
  return mockProjects.map(({ slug }) => ({ slug }))
}

export default async function Page({ params }) {
  const { slug } = await params
  if (!mockProjects.some(item => item.slug === slug)) notFound()
  return <LegacyRoute path={`/projects/${slug}/`} />
}
