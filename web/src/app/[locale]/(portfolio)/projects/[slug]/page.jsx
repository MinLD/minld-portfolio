import { notFound } from 'next/navigation'
import { localeAlternates } from '@/lib/locale-routing'
import { mockProjects } from '@/mock/data'
import { projectCopy } from '@/mock/public-copy'
import { ProjectDetail } from '@/ui/projects-detail'

export const dynamicParams = false

export function generateStaticParams() {
  return mockProjects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug, locale } = await params
  const project = mockProjects.find(item => item.slug === slug)
  if (!project) return {}
  const { title, summary } = projectCopy(project, locale)
  return {
    title,
    description: summary,
    alternates: localeAlternates(locale, `/projects/${slug}/`),
    openGraph: { title, description: summary, images: [project.thumbnailUrl] },
  }
}

export default async function Page({ params }) {
  const { slug } = await params
  if (!mockProjects.some(item => item.slug === slug)) notFound()
  return <ProjectDetail slug={slug} />
}
