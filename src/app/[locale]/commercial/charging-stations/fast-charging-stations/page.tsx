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
    pathname: '/commercial/charging-stations/fast-charging-stations',
    title: t('commercialChargingFast.title') || '',
    description: t('commercialChargingFast.description') || '',
  })
}

const FastChargingStationsPage = async () => {
  const t = await getTranslations('fastChargingStations')
  const tKit = await getTranslations('pageKit')

  return (
    <>
      <JsonLdFaqFromNamespace namespace="fastChargingStations" />
      <LightHero title={t('hero.title')} description={t('hero.description')}>
        <LinkButton href={{ pathname: '/contact', hash: 'formular' }}>
          {tKit('offer')}
        </LinkButton>
      </LightHero>
      <PageSection title={t('time.title')} description={t('time.description')}>
        <RangeBars
          items={[
            { label: t('time.dc'), value: t('time.dcValue'), from: 30, to: 60 },
            {
              label: t('time.hpc'),
              value: t('time.hpcValue'),
              from: 15,
              to: 30,
            },
          ]}
        />
      </PageSection>
      <IconSection
        namespace="fastChargingStations.sites"
        icons={{ station: 'wallbox', shop: 'shop', fleet: 'car' }}
        tone="sage"
      />
      <PageSection title={t('grid.title')}>
        <DataTable
          headers={t.raw('grid.headers') as string[]}
          rows={t.raw('grid.rows') as { label: string; cells: string[] }[]}
        />
      </PageSection>
      <PhotoText
        title={t('battery.title')}
        paragraphs={t.raw('battery.paragraphs') as string[]}
        image="/images/photography/sigenergy-battery-closeup-led-ring-1158.webp"
        photoRight
        tone="sage"
      >
        <LinkButton href="/battery-storage" variant="outline-primary">
          {t('battery.cta')}
        </LinkButton>
      </PhotoText>
      <AdvisorSection namespace="fastChargingStations" advisor="ivan" />
      <PageFaq namespace="fastChargingStations" />
    </>
  )
}

export default FastChargingStationsPage
