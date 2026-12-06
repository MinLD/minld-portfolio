import { Suspense } from 'react'
import { ProjectPreview } from '@/ui/projects-detail'
import { PageIntro } from '@/ui/public-primitives'

function previewTitle(locale) {
  return locale === 'vi' ? 'Xem trước dự án' : 'Project preview'
}

export async function generateMetadata({ params }) {
  const { locale } = await params
  return { title: previewTitle(locale), robots: { index: false, follow: false } }
}

export default async function Page({ params }) {
  const { locale } = await params

  return <Suspense fallback={<div className="container-page py-16"><PageIntro title={previewTitle(locale)} /></div>}>
    <ProjectPreview />
  </Suspense>
}
