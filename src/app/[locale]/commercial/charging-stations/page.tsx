import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import AdvisorSection from '@/components/page/AdvisorSection'
import DataTable from '@/components/page/DataTable'
import LightHero from '@/components/page/LightHero'
import PageSection from '@/components/page/PageSection'
import TopicSection from '@/components/page/TopicSection'
import { LinkButton } from '@/components/ui/link-button'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return generateSEOMetadata({
    locale: locale as SiteLocale,
    pathname: '/commercial/charging-stations',
    title: t('commercialChargingStations.title') || '',
    description: t('commercialChargingStations.description') || '',
  })
}

const CommercialChargingStationsPage = async () => {
  const t = await getTranslations('commercialChargingStations')
  const tKit = await getTranslations('pageKit')

  return (
    <>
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
      <PageSection title={t('types.title')}>
        <DataTable
          headers={t.raw('types.headers') as string[]}
          rows={t.raw('types.rows') as { label: string; cells: string[] }[]}
          note={t('types.note')}
        />
      </PageSection>
      <TopicSection
        namespace="commercialChargingStations.topics"
        topics={[
          {
            key: 'company',
            href: '/commercial/charging-stations/company',
            icon: 'office',
          },
          {
            key: 'building',
            href: '/commercial/charging-stations/apartment-building',
            icon: 'apartment',
          },
          {
            key: 'fast',
            href: '/commercial/charging-stations/fast-charging-stations',
            icon: 'wallbox',
          },
          {
            key: 'bidirectional',
            href: '/commercial/charging-stations/bidirectional-charging-station',
            icon: 'car',
          },
        ]}
        tone="sage"
      />
      <AdvisorSection namespace="commercialChargingStations" advisor="ivan" />
    </>
  )
}

export default CommercialChargingStationsPage
