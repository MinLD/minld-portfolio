'use client'

import { Download } from 'lucide-react'
import { usePreferences } from '@/lib/preferences'
import { Media } from './public-primitives'

const resumeUrl = '/CV_Do_Dang_Minh_Luan_Fullstack.pdf'
const downloadName = 'CV_DoDangMinhLuan.pdf'

export function Resume() {
  const { t } = usePreferences()
  return <section id="resume" aria-labelledby="resume-heading" className="container-page max-w-5xl py-10 sm:py-16">
    <h2 id="resume-heading" className="sr-only">{t('resume.title')}</h2>
    <div className="mb-7 flex justify-end">
      <a href={resumeUrl} download={downloadName} className="button-primary"><Download size={17} />{t('resume.download')}</a>
    </div>
    <Media src="/media/cv-preview.webp" width={1350} height={1909}
      srcSet="/media/cv-preview-720.webp 720w, /media/cv-preview.webp 1350w"
      sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1024px) calc(100vw - 64px), 960px"
      alt={t('resume.preview')} className="block h-auto w-full rounded-2xl bg-white" />
  </section>
}
