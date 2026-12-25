import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import GuideContentSection from '@/components/guide/GuideContentSection'
import AdvisorSection from '@/components/page/AdvisorSection'
import DataTable from '@/components/page/DataTable'
import IconSection from '@/components/page/IconSection'
import LightHero from '@/components/page/LightHero'
import PageSection from '@/components/page/PageSection'
import RangeBars from '@/components/page/RangeBars'
import { LinkButton } from '@/components/ui/link-button'

const SYSTEMS = [
  { key: 'airToWater', from: 75, to: 75 },
  { key: 'groundSource', from: 78, to: 78 },
  { key: 'oilHeating', from: 78, to: 103 },
] as const

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return generateSEOMetadata({
    locale: locale as SiteLocale,
    pathname: '/heat-pumps/cost',
    title: t('heatPumpsCost.title') || '',
    description: t('heatPumpsCost.description') || '',
  })
}

const HeatPumpsCostPage = async () => {
  const t = await getTranslations('heatPumpsCost')
  const tKit = await getTranslations('pageKit')

  return (
    <>
      <LightHero title={t('hero.title')} description={t('hero.description')}>
        <LinkButton href={{ pathname: '/contact', hash: 'formular' }}>
          {tKit('offer')}
        </LinkButton>
      </LightHero>
      <PageSection title={t('comparison.title')}>
        <DataTable
          headers={[
            t('comparison.headers.system'),
            t('comparison.headers.purchase'),
            t('comparison.headers.energy'),
            t('comparison.headers.maintenance'),
          ]}
          rows={SYSTEMS.map(({ key }) => ({
            label: t(`comparison.rows.${key}.label`),
            cells: [
              t(`comparison.rows.${key}.purchase`),
              t(`comparison.rows.${key}.energy`),
              t(`comparison.rows.${key}.maintenance`),
            ],
          }))}
        />
      </PageSection>
      <PageSection
        title={t('years.title')}
        description={t('years.description')}
        tone="sage"
      >
        <RangeBars
          items={SYSTEMS.map(({ key, from, to }) => ({
            label: t(`comparison.rows.${key}.label`),
            value: t(`comparison.rows.${key}.total`),
            from,
            to,
          }))}
        />
        <p className="mt-10 max-w-[860px] text-base tracking-[-0.02em] text-foreground/80">
          {t('comparison.caption')}
        </p>
      </PageSection>
      <IconSection
        namespace="heatPumpsCost.less"
        icons={{ subsidy: 'coins', tax: 'contract', solar: 'sun' }}
      >
        <LinkButton href="/foerderung" variant="outline-primary">
          {t('guide.sections.3.links.0.label')}
        </LinkButton>
      </IconSection>
      <GuideContentSection namespace="heatPumpsCost" layout="split" />
      <AdvisorSection namespace="heatPumpsCost" />
    </>
  )
}

export default HeatPumpsCostPage
