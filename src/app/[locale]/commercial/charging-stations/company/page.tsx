import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import LoadSharing from '@/components/charging-stations/LoadSharing'
import AdvisorSection from '@/components/page/AdvisorSection'
import DataTable from '@/components/page/DataTable'
import LightHero from '@/components/page/LightHero'
import PageFaq from '@/components/page/PageFaq'
import PageSection from '@/components/page/PageSection'
import PhotoText from '@/components/page/PhotoText'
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
    pathname: '/commercial/charging-stations/company',
    title: t('commercialChargingCompany.title') || '',
    description: t('commercialChargingCompany.description') || '',
  })
}

const CompanyPage = async () => {
  const t = await getTranslations('chargingStationsCompany')
  const tKit = await getTranslations('pageKit')

  return (
    <>
      <JsonLdFaqFromNamespace namespace="chargingStationsCompany" />
      <LightHero title={t('hero.title')} description={t('hero.description')}>
        <LinkButton href={{ pathname: '/contact', hash: 'formular' }}>
          {tKit('offer')}
        </LinkButton>
      </LightHero>
      <PageSection title={t('load.title')} description={t('load.description')}>
        <LoadSharing />
      </PageSection>
      <PageSection title={t('who.title')} tone="sage">
        <DataTable
          headers={t.raw('who.headers') as string[]}
          rows={t.raw('who.rows') as { label: string; cells: string[] }[]}
        />
      </PageSection>
      <PhotoText
        title={t('solar.title')}
        paragraphs={t.raw('solar.paragraphs') as string[]}
        image="/images/photography/sigenergy-wallbox-closeup-concrete-wall-1174.webp"
        portrait
      >
        <LinkButton
          href="/commercial/solar-systems/solar-carport"
          variant="outline-primary"
        >
          {t('solar.cta')}
        </LinkButton>
      </PhotoText>
      <AdvisorSection namespace="commercialChargingStations" advisor="ivan" />
      <PageFaq namespace="chargingStationsCompany" />
    </>
  )
}

export default CompanyPage
