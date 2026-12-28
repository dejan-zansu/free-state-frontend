import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import LatestPostsSection from '@/components/blog/LatestPostsSection'
import GuideContentSection from '@/components/guide/GuideContentSection'
import AdvisorSection from '@/components/page/AdvisorSection'
import IconSection from '@/components/page/IconSection'
import LightHero from '@/components/page/LightHero'
import TopicSection from '@/components/page/TopicSection'
import { JsonLd } from '@/components/seo/JsonLd'
import { LinkButton } from '@/components/ui/link-button'
import { chf, getCostFigures } from '@/lib/pricing/public-cost-figures'
import { buildServiceJsonLd } from '@/lib/seo/structured-data'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return generateSEOMetadata({
    locale: locale as SiteLocale,
    pathname: '/solar-systems',
    title: t('solarSystems.title') || '',
    description: t('solarSystems.description') || '',
  })
}

const SolarSystemsPage = async () => {
  const t = await getTranslations('solarSystems')
  const tKit = await getTranslations('pageKit')
  const figures = await getCostFigures()

  return (
    <>
      <JsonLd
        data={buildServiceJsonLd({
          name: 'Solaranlagen Installation',
          description:
            'Photovoltaikanlagen für Einfamilienhäuser in der Deutschschweiz. Planung, Installation und Inbetriebnahme.',
          url: 'https://www.freestate.ch/solaranlagen',
          serviceType: 'Solar Energy Installation',
        })}
      />
      <LightHero
        title={t('hero.title')}
        description={t('hero.description')}
        image="/images/photography/tiled-roof-four-black-modules-wooden-gable-0718.webp"
      >
        <LinkButton href="/calculator">{tKit('calculator')}</LinkButton>
        <LinkButton href="/cost" variant="outline-primary">
          {t('hero.costs')}
        </LinkButton>
      </LightHero>
      <IconSection
        namespace="solarSystems.facts"
        icons={{
          area: 'module',
          yield: 'sun',
          price: 'coins',
          subsidy: 'contract',
        }}
        values={{
          min: chf(figures.minChfPerKwp),
          max: chf(figures.maxChfPerKwp),
          subsidy: chf(figures.subsidy.tier1ChfPerKwp),
        }}
      />
      <TopicSection
        namespace="solarSystems.models"
        tone="sage"
        topics={[
          { key: 'free', href: '/solar-free', icon: 'sun' },
          { key: 'abo', href: '/solar-abo', icon: 'calendar' },
          { key: 'direct', href: '/solar-direct', icon: 'house' },
        ]}
      />
      <GuideContentSection namespace="solarSystems" layout="split" />
      <TopicSection
        namespace="solarSystems.topics"
        tone="sage"
        topics={[
          { key: 'how', href: '/how-it-works', icon: 'inverter' },
          { key: 'payback', href: '/amortization', icon: 'coins' },
          { key: 'storage', href: '/energy-storage', icon: 'battery' },
          { key: 'carport', href: '/solar-system-carport', icon: 'car' },
          { key: 'repowering', href: '/repowering', icon: 'module' },
          { key: 'roof', href: '/roof-renovation/solar', icon: 'roof' },
        ]}
      />
      <AdvisorSection namespace="solarSystems" />
      <LatestPostsSection
        topic="cost"
        className="bg-[#FDFFF5] px-4 sm:px-6 py-16 md:py-24"
      />
    </>
  )
}

export default SolarSystemsPage
