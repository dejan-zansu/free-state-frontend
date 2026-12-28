import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import GuideContentSection from '@/components/guide/GuideContentSection'
import AdvisorSection from '@/components/page/AdvisorSection'
import DataTable from '@/components/page/DataTable'
import IconSection from '@/components/page/IconSection'
import PageFaq from '@/components/page/PageFaq'
import PageSection from '@/components/page/PageSection'
import RoofFinder from '@/components/roof-finder/RoofFinder'
import { JsonLdFaqFromNamespace } from '@/components/seo/JsonLdFaqFromNamespace'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return generateSEOMetadata({
    locale: locale as SiteLocale,
    pathname: '/solar-calculator',
    title: t('solarCalculator.title') || '',
    description: t('solarCalculator.description') || '',
  })
}

const SolarCalculatorPage = async () => {
  const t = await getTranslations('solarCalculator')

  return (
    <>
      <JsonLdFaqFromNamespace namespace="solarCalculator" />
      <RoofFinder
        title={t('hero.title')}
        description={t('hero.description')}
        image="/images/photography/pv-house-gable-green-hills-countryside-1151.webp"
        imageClassName="object-[50%_100%]"
      />
      <IconSection
        namespace="solarCalculator.steps"
        icons={{
          address: 'place',
          roof: 'roof',
          usage: 'meter',
          result: 'coins',
        }}
        numbered
      />
      <PageSection title={t('sources.title')} tone="sage">
        <DataTable
          headers={t.raw('sources.headers') as string[]}
          rows={t.raw('sources.rows') as { label: string; cells: string[] }[]}
          note={t('sources.note')}
        />
      </PageSection>
      <GuideContentSection
        namespace="solarCalculator"
        withFaq={false}
        layout="split"
      />
      <AdvisorSection namespace="solarCalculator" />
      <PageFaq namespace="solarCalculator" />
    </>
  )
}

export default SolarCalculatorPage
