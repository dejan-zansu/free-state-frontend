import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import LightHero from '@/components/page/LightHero'
import PhotoText from '@/components/page/PhotoText'
import TopicSection from '@/components/page/TopicSection'
import { LinkButton } from '@/components/ui/link-button'
import HistoryTimeline from '@/components/history/HistoryTimeline'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return generateSEOMetadata({
    locale: locale as SiteLocale,
    pathname: '/history',
    title: t('history.title') || '',
    description: t('history.description') || '',
  })
}

const HistoryPage = async () => {
  const t = await getTranslations('history')

  return (
    <>
      <LightHero title={t('hero.title')} description={t('hero.description')} />
      <HistoryTimeline />
      <PhotoText
        title={t('name.title')}
        paragraphs={t.raw('name.paragraphs') as string[]}
        image="/images/photography/pv-house-gable-green-hills-countryside-1151.webp"
        imageClassName="object-[70%_50%]"
        photoRight
        tone="sage"
      >
        <LinkButton href="/calculator" variant="outline-primary">
          {t('name.cta')}
        </LinkButton>
      </PhotoText>
      <TopicSection
        namespace="history.topics"
        topics={[
          { key: 'team', href: '/team', icon: 'team' },
          { key: 'projects', href: '/portfolio', icon: 'module' },
          { key: 'about', href: '/about-us', icon: 'place' },
        ]}
      />
    </>
  )
}

export default HistoryPage
