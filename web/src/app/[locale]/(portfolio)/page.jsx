import { localeAlternates } from '@/lib/locale-routing'
import { About } from '@/ui/about'
import { Gallery } from '@/ui/gallery'
import { Home } from '@/ui/home'
import { IntroLoader } from '@/ui/intro-loader'
import { Projects } from '@/ui/projects'
import { Resume } from '@/ui/resume'

export async function generateMetadata({ params }) {
  const { locale } = await params
  return { alternates: localeAlternates(locale) }
}

export default function Page() {
  return <>
    <IntroLoader />
    <Home />
    <About />
    <Resume />
    <Projects />
    <Gallery />
  </>
}
