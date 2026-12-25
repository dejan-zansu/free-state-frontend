import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import LatestPostsSection from '@/components/blog/LatestPostsSection'
import GuideContentSection from '@/components/guide/GuideContentSection'
import AdvisorSection from '@/components/page/AdvisorSection'
import IconSection from '@/components/page/IconSection'
import LightHero from '@/components/page/LightHero'
import PageSection from '@/components/page/PageSection'
import TopicCards from '@/components/page/TopicCards'
import { JsonLd } from '@/components/seo/JsonLd'
import { LinkButton } from '@/components/ui/link-button'
import { buildServiceJsonLd } from '@/lib/seo/structured-data'

const TOPICS = [
  { key: 'how', href: '/heat-pumps/how-it-works', icon: 'heatPump' },
  { key: 'cost', href: '/heat-pumps/cost', icon: 'coins' },
  { key: 'products', href: '/heat-pumps/products', icon: 'boiler' },
  {
    key: 'solar',
    href: '/heat-pumps/heat-pumps-with-solar-system',
    icon: 'sun',
  },
  { key: 'service', href: '/heat-pumps/service', icon: 'service' },
] as const

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return generateSEOMetadata({
    locale: locale as SiteLocale,
    pathname: '/heat-pumps',
    title: t('heatPumps.title') || '',
    description: t('heatPumps.description') || '',
  })
}

const HeatPumpsPage = async () => {
  const t = await getTranslations('heatPumps')
  const tKit = await getTranslations('pageKit')

  return (
    <>
      <JsonLd
        data={buildServiceJsonLd({
          name: 'Wärmepumpen Installation',
          description: 'Luft/Wasser und Sole/Wasser Wärmepumpen.',
          url: 'https://www.freestate.ch/waermepumpen',
          serviceType: 'Heat Pump Installation',
        })}
      />
      <LightHero
        title={t('hero.title')}
        description={t('hero.description')}
        image="/images/photography/pv-roof-white-house-trees-skylights-1153.webp"
      >
        <LinkButton href={{ pathname: '/contact', hash: 'formular' }}>
          {tKit('offer')}
        </LinkButton>
        <LinkButton href="/heat-pumps/cost" variant="outline-primary">
          {t('hero.costs')}
        </LinkButton>
      </LightHero>
      <IconSection
        namespace="heatPumps.facts"
        icons={{
          price: 'coins',
          power: 'meter',
          life: 'heatPump',
          solar: 'sun',
        }}
      />
      <PageSection title={t('topics.title')} tone="sage">
        <TopicCards
          cta={tKit('more')}
          items={TOPICS.map(({ key, href, icon }) => ({
            title: t(`topics.items.${key}.title`),
            body: t(`topics.items.${key}.body`),
            href,
            icon,
          }))}
        />
      </PageSection>
      <GuideContentSection namespace="heatPumps" layout="split" />
      <AdvisorSection namespace="heatPumps" />
      <LatestPostsSection
        topic="heatPumps"
        className="bg-[#FDFFF5] px-4 sm:px-6 py-16 md:py-24"
      />
    </>
  )
}

export default HeatPumpsPage
