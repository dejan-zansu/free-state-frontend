import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import FleetBattery from '@/components/charging-stations/FleetBattery'
import AdvisorSection from '@/components/page/AdvisorSection'
import DataTable from '@/components/page/DataTable'
import IconSection from '@/components/page/IconSection'
import LightHero from '@/components/page/LightHero'
import PageFaq from '@/components/page/PageFaq'
import PageSection from '@/components/page/PageSection'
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
    pathname: '/commercial/charging-stations/bidirectional-charging-station',
    title: t('commercialChargingBidirectional.title') || '',
    description: t('commercialChargingBidirectional.description') || '',
  })
}

const CommercialBidirectionalPage = async () => {
  const t = await getTranslations('commercialBidirectional')
  const tKit = await getTranslations('pageKit')

  return (
    <>
      <JsonLdFaqFromNamespace namespace="commercialBidirectional" />
      <LightHero title={t('hero.title')} description={t('hero.description')}>
        <LinkButton href={{ pathname: '/contact', hash: 'formular' }}>
          {tKit('offer')}
        </LinkButton>
      </LightHero>
      <PageSection
        title={t('fleet.title')}
        description={t('fleet.description')}
      >
        <FleetBattery />
      </PageSection>
      <IconSection
        namespace="commercialBidirectional.uses"
        icons={{ peak: 'meter', solar: 'sun', backup: 'battery' }}
        tone="sage"
      />
      <PageSection title={t('need.title')}>
        <DataTable
          headers={t.raw('need.headers') as string[]}
          rows={t.raw('need.rows') as { label: string; cells: string[] }[]}
        />
        <div className="mt-10">
          <LinkButton
            href="/charging-stations/bidirectional-charging-station"
            variant="outline-primary"
          >
            {t('need.cta')}
          </LinkButton>
        </div>
      </PageSection>
      <AdvisorSection namespace="commercialBidirectional" advisor="ivan" />
      <PageFaq namespace="commercialBidirectional" />
    </>
  )
}

export default CommercialBidirectionalPage
