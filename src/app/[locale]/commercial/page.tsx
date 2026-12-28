import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import FeaturedProject from '@/components/about-us/FeaturedProject'
import AdvisorSection from '@/components/page/AdvisorSection'
import DataTable from '@/components/page/DataTable'
import IconSection from '@/components/page/IconSection'
import PageFaq from '@/components/page/PageFaq'
import PageSection from '@/components/page/PageSection'
import TopicSection from '@/components/page/TopicSection'
import RoofFinder from '@/components/roof-finder/RoofFinder'
import { JsonLdFaqFromNamespace } from '@/components/seo/JsonLdFaqFromNamespace'
import { LinkButton } from '@/components/ui/link-button'
import {
  COMMERCIAL_SEGMENTS,
  COMMERCIAL_SOLAR_FREE_HREF,
  type CommercialSegmentKey,
} from '@/lib/commercial-solar-free'
import { pvServiceVisible } from '@/lib/pv-service-gate'
import { roofRenovationVisible } from '@/lib/roof-renovation-gate'

const BUILDINGS: CommercialSegmentKey[] = [
  'industry',
  'farm',
  'multiFamily',
  'public',
]

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return generateSEOMetadata({
    locale: locale as SiteLocale,
    pathname: '/commercial',
    title: t('commercial.title') || '',
    description: t('commercial.description') || '',
  })
}

const CommercialPage = async () => {
  const t = await getTranslations('businessPage')

  return (
    <>
      <JsonLdFaqFromNamespace namespace="businessPage" />
      <RoofFinder
        kind="business"
        title={t('hero.title')}
        description={t('hero.description')}
        image="/images/photography/commercial-flat-roof-pv-rows-walkway-landscape-crop-0774.webp"
        imageClassName="object-[50%_60%]"
      />
      <TopicSection
        namespace="businessPage.buildings"
        topics={BUILDINGS.map(key => ({
          key,
          href: COMMERCIAL_SEGMENTS[key].href,
          image: COMMERCIAL_SEGMENTS[key].image,
        }))}
      />
      <PageSection
        title={t('models.title')}
        description={t('models.description')}
        tone="sage"
      >
        <DataTable
          headers={t.raw('models.headers') as string[]}
          rows={t.raw('models.rows') as { label: string; cells: string[] }[]}
        />
        <div className="mt-10 flex flex-wrap gap-3">
          <LinkButton href={COMMERCIAL_SOLAR_FREE_HREF} variant="primary">
            {t('models.free')}
          </LinkButton>
          <LinkButton
            href="/commercial/solar-systems/contracting"
            variant="outline-primary"
          >
            {t('models.compare')}
          </LinkButton>
        </div>
      </PageSection>
      <FeaturedProject />
      <IconSection
        namespace="businessPage.steps"
        icons={{
          check: 'roof',
          offer: 'contract',
          build: 'module',
          run: 'service',
        }}
        numbered
        tone="sage"
      />
      <TopicSection
        namespace="businessPage.more"
        topics={[
          {
            key: 'charging',
            href: '/commercial/charging-stations',
            icon: 'wallbox',
          },
          { key: 'battery', href: '/battery-storage', icon: 'battery' },
          {
            key: 'carport',
            href: '/commercial/solar-systems/solar-carport',
            icon: 'car',
          },
          { key: 'heatPump', href: '/heat-pumps', icon: 'heatPump' },
          ...(roofRenovationVisible
            ? [
                {
                  key: 'roof',
                  href: '/roof-renovation',
                  icon: 'layers' as const,
                },
              ]
            : []),
          ...(pvServiceVisible
            ? [
                {
                  key: 'service',
                  href: '/service',
                  icon: 'warranty' as const,
                },
              ]
            : []),
        ]}
      />
      <AdvisorSection namespace="businessPage" advisor="ivan" />
      <PageFaq namespace="businessPage" />
    </>
  )
}

export default CommercialPage
