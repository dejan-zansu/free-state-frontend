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
    pathname: '/charging-stations/single-family-home',
    title: t('chargingStationsSingleFamily.title') || '',
    description: t('chargingStationsSingleFamily.description') || '',
  })
}

const SingleFamilyHomePage = async () => {
  const t = await getTranslations('chargingStationsSingleFamilyHome')
  const tKit = await getTranslations('pageKit')

  return (
    <>
      <JsonLdFaqFromNamespace namespace="chargingStationsSingleFamilyHome" />
      <LightHero title={t('hero.title')} description={t('hero.description')}>
        <LinkButton href={{ pathname: '/contact', hash: 'formular' }}>
          {tKit('offer')}
        </LinkButton>
      </LightHero>
      <PageSection
        title={t('speed.title')}
        description={t('speed.description')}
      >
        <DataTable
          headers={t.raw('speed.headers') as string[]}
          rows={t.raw('speed.rows') as { label: string; cells: string[] }[]}
        />
      </PageSection>
      <PhotoText
        title={t('solar.title')}
        paragraphs={t.raw('solar.paragraphs') as string[]}
        bullets={t.raw('solar.bullets') as string[]}
        image="/images/photography/sigenergy-wallbox-closeup-concrete-wall-1174.webp"
        portrait
        tone="sage"
      />
      <IconSection
        namespace="chargingStationsSingleFamilyHome.steps"
        icons={{ check: 'meter', notify: 'contract', install: 'wallbox' }}
        numbered
      />
      <AdvisorSection namespace="chargingStations" />
      <PageFaq namespace="chargingStationsSingleFamilyHome" />
    </>
  )
}

export default SingleFamilyHomePage
