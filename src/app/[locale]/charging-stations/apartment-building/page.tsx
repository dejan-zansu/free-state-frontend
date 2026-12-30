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
    pathname: '/charging-stations/apartment-building',
    title: t('chargingStationsApartment.title') || '',
    description: t('chargingStationsApartment.description') || '',
  })
}

const ApartmentBuildingPage = async () => {
  const t = await getTranslations('chargingStationsApartmentBuilding')
  const tKit = await getTranslations('pageKit')

  return (
    <>
      <JsonLdFaqFromNamespace namespace="chargingStationsApartmentBuilding" />
      <LightHero title={t('hero.title')} description={t('hero.description')}>
        <LinkButton href={{ pathname: '/contact', hash: 'formular' }}>
          {tKit('offer')}
        </LinkButton>
      </LightHero>
      <IconSection
        namespace="chargingStationsApartmentBuilding.parts"
        icons={{ base: 'apartment', load: 'grid', billing: 'meter' }}
      />
      <PageSection title={t('who.title')} tone="sage">
        <DataTable
          headers={t.raw('who.headers') as string[]}
          rows={t.raw('who.rows') as { label: string; cells: string[] }[]}
          note={t('who.note')}
        />
      </PageSection>
      <PhotoText
        title={t('solar.title')}
        paragraphs={t.raw('solar.paragraphs') as string[]}
        image="/images/photography/meter-cabinet-electricity-meters-open-door-0809.webp"
        portrait
        photoRight
      >
        <LinkButton
          href="/ratgeber/energiegemeinschaften"
          variant="outline-primary"
        >
          {t('solar.cta')}
        </LinkButton>
      </PhotoText>
      <AdvisorSection namespace="chargingStationsApartmentBuilding" />
      <PageFaq namespace="chargingStationsApartmentBuilding" />
    </>
  )
}

export default ApartmentBuildingPage
