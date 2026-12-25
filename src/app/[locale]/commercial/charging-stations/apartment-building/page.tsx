import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import LoadSharing from '@/components/charging-stations/LoadSharing'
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
    pathname: '/commercial/charging-stations/apartment-building',
    title: t('commercialChargingApartment.title') || '',
    description: t('commercialChargingApartment.description') || '',
  })
}

const ApartmentBuildingPage = async () => {
  const t = await getTranslations('apartmentBuilding')
  const tKit = await getTranslations('pageKit')

  return (
    <>
      <JsonLdFaqFromNamespace namespace="apartmentBuilding" />
      <LightHero title={t('hero.title')} description={t('hero.description')}>
        <LinkButton href={{ pathname: '/contact', hash: 'formular' }}>
          {tKit('offer')}
        </LinkButton>
      </LightHero>
      <PageSection
        title={t('stages.title')}
        description={t('stages.description')}
      >
        <DataTable
          headers={t.raw('stages.headers') as string[]}
          rows={t.raw('stages.rows') as { label: string; cells: string[] }[]}
          note={t('stages.note')}
        />
      </PageSection>
      <PageSection title={t('load.title')} tone="sage">
        <LoadSharing />
      </PageSection>
      <IconSection
        namespace="apartmentBuilding.process"
        icons={{
          survey: 'plan',
          compare: 'apartment',
          build: 'wallbox',
          bill: 'meter',
        }}
        numbered
      />
      <AdvisorSection namespace="apartmentBuilding" advisor="ivan" />
      <PageFaq namespace="apartmentBuilding" />
    </>
  )
}

export default ApartmentBuildingPage
