import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import HeatPumpCycle from '@/components/heat-pumps/HeatPumpCycle'
import AdvisorSection from '@/components/page/AdvisorSection'
import DataTable from '@/components/page/DataTable'
import IconSection from '@/components/page/IconSection'
import LightHero from '@/components/page/LightHero'
import PageSection from '@/components/page/PageSection'
import PhotoText from '@/components/page/PhotoText'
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
    pathname: '/heat-pumps/how-it-works',
    title: t('heatPumpsHowItWorks.title') || '',
    description: t('heatPumpsHowItWorks.description') || '',
  })
}

const HeatPumpsHowItWorksPage = async () => {
  const t = await getTranslations('heatPumpsHowItWorks')

  return (
    <>
      <LightHero title={t('hero.title')} description={t('hero.description')} />
      <PageSection
        title={t('cycle.title')}
        description={t('cycle.description')}
      >
        <HeatPumpCycle />
      </PageSection>
      <IconSection
        namespace="heatPumpsHowItWorks.types"
        icons={{ air: 'heatPump', ground: 'layers', water: 'boiler' }}
        tone="sage"
      />
      <PageSection
        title={t('place.title')}
        description={t('place.description')}
      >
        <DataTable
          headers={t.raw('place.headers') as string[]}
          rows={t.raw('place.rows') as { label: string; cells: string[] }[]}
        />
      </PageSection>
      <PhotoText
        title={t('fit.title')}
        paragraphs={t.raw('fit.paragraphs') as string[]}
        bullets={t.raw('fit.bullets') as string[]}
        image="/images/photography/house-roof-black-pv-two-faces-clouds-0709.webp"
        tone="sage"
      >
        <LinkButton href="/heat-pumps/products" variant="outline-primary">
          {t('fit.products')}
        </LinkButton>
      </PhotoText>
      <PageSection title={t('comparison.title')}>
        <DataTable
          headers={t.raw('comparison.headers') as string[]}
          rows={
            t.raw('comparison.rows') as { label: string; cells: string[] }[]
          }
          note={t('comparison.note')}
        />
        <div className="mt-10">
          <LinkButton href="/heat-pumps/cost" variant="outline-primary">
            {t('comparison.cta')}
          </LinkButton>
        </div>
      </PageSection>
      <AdvisorSection namespace="heatPumps" />
    </>
  )
}

export default HeatPumpsHowItWorksPage
