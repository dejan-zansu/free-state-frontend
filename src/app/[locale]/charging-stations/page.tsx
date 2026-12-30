import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import LatestPostsSection from '@/components/blog/LatestPostsSection'
import ChargingNeeds from '@/components/charging-stations/ChargingNeeds'
import GuideContentSection from '@/components/guide/GuideContentSection'
import AdvisorSection from '@/components/page/AdvisorSection'
import IconSection from '@/components/page/IconSection'
import LightHero from '@/components/page/LightHero'
import PageSection from '@/components/page/PageSection'
import TopicSection from '@/components/page/TopicSection'
import { JsonLd } from '@/components/seo/JsonLd'
import { LinkButton } from '@/components/ui/link-button'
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
    pathname: '/charging-stations',
    title: t('chargingStations.title') || '',
    description: t('chargingStations.description') || '',
  })
}

const ChargingStationsPage = async () => {
  const t = await getTranslations('chargingStations')
  const tKit = await getTranslations('pageKit')

  return (
    <>
      <JsonLd
        data={buildServiceJsonLd({
          name: 'Ladestationen für Elektroautos',
          description: 'Wallbox für zuhause, bidirektionales Laden verfügbar.',
          url: 'https://www.freestate.ch/ladestationen',
          serviceType: 'EV Charging Station Installation',
        })}
      />
      <LightHero
        title={t('hero.title')}
        description={t('hero.description')}
        image="/images/photography/wallbox-charging-cable-concrete-wall-1171.webp"
        imageClassName="object-[50%_17%]"
        imageTall
      >
        <LinkButton href={{ pathname: '/contact', hash: 'formular' }}>
          {tKit('offer')}
        </LinkButton>
      </LightHero>
      <PageSection
        title={t('needs.title')}
        description={t('needs.description')}
      >
        <ChargingNeeds />
      </PageSection>
      <TopicSection
        namespace="chargingStations.topics"
        tone="sage"
        topics={[
          {
            key: 'home',
            href: '/charging-stations/single-family-home',
            icon: 'house',
          },
          {
            key: 'building',
            href: '/charging-stations/apartment-building',
            icon: 'apartment',
          },
          {
            key: 'bidirectional',
            href: '/charging-stations/bidirectional-charging-station',
            icon: 'car',
          },
          {
            key: 'company',
            href: '/commercial/charging-stations/company',
            icon: 'office',
          },
        ]}
      />
      <IconSection
        namespace="chargingStations.facts"
        icons={{ price: 'coins', power: 'wallbox', solar: 'sun' }}
      />
      <AdvisorSection namespace="chargingStations" />
      <GuideContentSection namespace="chargingStations" layout="split" />
      <LatestPostsSection
        topic="charging"
        className="bg-[#FDFFF5] px-4 sm:px-6 py-16 md:py-24"
      />
    </>
  )
}

export default ChargingStationsPage
