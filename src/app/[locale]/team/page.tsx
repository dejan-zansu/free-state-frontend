import ExperienceTimeline from '@/components/ExperienceTimeline'
import TeamHero from '@/components/team/TeamHero'
import TeamSteps from '@/components/team/TeamSteps'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return generateSEOMetadata({
    locale: locale as SiteLocale,
    pathname: '/team',
    title: t('team.title') || '',
    description: t('team.description') || '',
  })
}

const TeamPage = () => {
  return (
    <div>
      <TeamHero />
      <ExperienceTimeline />
      <TeamSteps />
    </div>
  )
}
export default TeamPage
