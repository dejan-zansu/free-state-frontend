import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import ParkingRoof from '@/components/commercial/ParkingRoof'
import AdvisorSection from '@/components/page/AdvisorSection'
import DataTable from '@/components/page/DataTable'
import IconSection from '@/components/page/IconSection'
import LightHero from '@/components/page/LightHero'
import PageSection from '@/components/page/PageSection'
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
    pathname: '/commercial/solar-systems/solar-carport',
    title: t('commercialSolarSystemsCarport.title') || '',
    description: t('commercialSolarSystemsCarport.description') || '',
  })
}

const SolarCarportPage = async () => {
  const t = await getTranslations('solarCarport')
  const tKit = await getTranslations('pageKit')

  return (
    <>
      <LightHero title={t('hero.title')} description={t('hero.description')}>
        <LinkButton href={{ pathname: '/contact', hash: 'formular' }}>
          {tKit('offer')}
        </LinkButton>
      </LightHero>
      <PageSection title={t('size.title')} description={t('size.description')}>
        <ParkingRoof />
      </PageSection>
      <IconSection
        namespace="solarCarport.reasons"
        icons={{ shop: 'shop', office: 'office', full: 'hall' }}
        tone="sage"
      />
      <PageSection title={t('plan.title')}>
        <DataTable
          headers={t.raw('plan.headers') as string[]}
          rows={t.raw('plan.rows') as { label: string; cells: string[] }[]}
          note={t('plan.note')}
        />
      </PageSection>
      <IconSection
        namespace="solarCarport.steps"
        icons={{
          study: 'plan',
          design: 'contract',
          build: 'helmet',
          run: 'service',
        }}
        numbered
        tone="sage"
      />
      <AdvisorSection namespace="solarCarport" advisor="ivan" />
    </>
  )
}

export default SolarCarportPage
