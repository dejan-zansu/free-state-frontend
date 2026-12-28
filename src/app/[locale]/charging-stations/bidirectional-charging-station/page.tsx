import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import AdvisorSection from '@/components/page/AdvisorSection'
import DataTable from '@/components/page/DataTable'
import IconSection from '@/components/page/IconSection'
import LightHero from '@/components/page/LightHero'
import PageFaq from '@/components/page/PageFaq'
import PageSection from '@/components/page/PageSection'
import PhotoText from '@/components/page/PhotoText'
import RangeBars from '@/components/page/RangeBars'
import { JsonLdFaqFromNamespace } from '@/components/seo/JsonLdFaqFromNamespace'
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
    pathname: '/charging-stations/bidirectional-charging-station',
    title: t('chargingStationsBidirectional.title') || '',
    description: t('chargingStationsBidirectional.description') || '',
  })
}

const BidirectionalChargingStationPage = async () => {
  const t = await getTranslations('bidirectionalChargingStation')
  const tKit = await getTranslations('pageKit')

  return (
    <>
      <JsonLdFaqFromNamespace namespace="bidirectionalChargingStation" />
      <LightHero title={t('hero.title')} description={t('hero.description')}>
        <LinkButton href={{ pathname: '/contact', hash: 'formular' }}>
          {tKit('offer')}
        </LinkButton>
      </LightHero>
      <PageSection title={t('size.title')} description={t('size.description')}>
        <RangeBars
          items={[
            {
              label: t('size.home'),
              value: '10–20 kWh',
              from: 10,
              to: 20,
            },
            { label: t('size.car'), value: '50–100 kWh', from: 50, to: 100 },
          ]}
        />
        <p className="mt-10 max-w-[860px] text-base tracking-[-0.02em] text-foreground/80">
          {t('size.note')}
        </p>
      </PageSection>
      <IconSection
        namespace="bidirectionalChargingStation.needs"
        icons={{ car: 'car', station: 'wallbox', control: 'inverter' }}
        tone="sage"
      />
      <PageSection title={t('types.title')}>
        <DataTable
          headers={t.raw('types.headers') as string[]}
          rows={t.raw('types.rows') as { label: string; cells: string[] }[]}
        />
      </PageSection>
      <PageSection title={t('vehicles.title')} tone="sage">
        <DataTable
          headers={t.raw('vehicles.headers') as string[]}
          rows={t.raw('vehicles.rows') as { label: string; cells: string[] }[]}
          note={t('vehicles.note')}
        />
      </PageSection>
      <PhotoText
        title={t('funding.title')}
        paragraphs={t.raw('funding.paragraphs') as string[]}
        icon="coins"
      >
        <LinkButton href="/foerderung" variant="outline-primary">
          {t('funding.cta')}
        </LinkButton>
      </PhotoText>
      <AdvisorSection namespace="bidirectionalChargingStation" />
      <PageFaq namespace="bidirectionalChargingStation" />
    </>
  )
}

export default BidirectionalChargingStationPage
