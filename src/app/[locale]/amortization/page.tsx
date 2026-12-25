import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import PaybackCalculator from '@/components/amortization/PaybackCalculator'
import AdvisorSection from '@/components/page/AdvisorSection'
import DataTable from '@/components/page/DataTable'
import IconSection from '@/components/page/IconSection'
import LightHero from '@/components/page/LightHero'
import PageSection from '@/components/page/PageSection'
import PhotoText from '@/components/page/PhotoText'
import { LinkButton } from '@/components/ui/link-button'
import {
  buildExamples,
  chf,
  getCostFigures,
} from '@/lib/pricing/public-cost-figures'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return generateSEOMetadata({
    locale: locale as SiteLocale,
    pathname: '/amortization',
    title: t('amortization.title') || '',
    description: t('amortization.description') || '',
  })
}

const AmortizationPage = async () => {
  const t = await getTranslations('amortization')
  const figures = await getCostFigures()
  const examples = buildExamples(figures, [6, 10, 15])
  const range = (min: number, max: number) =>
    t('examples.range', { min: chf(min), max: chf(max) })

  return (
    <>
      <LightHero title={t('hero.title')} description={t('hero.description')} />
      <PageSection
        title={t('calculator.title')}
        description={t('calculator.description')}
      >
        <PaybackCalculator figures={figures} />
      </PageSection>
      <IconSection
        namespace="amortization.levers"
        icons={{ use: 'house', size: 'roof', tax: 'coins' }}
        tone="sage"
      />
      <PageSection
        title={t('examples.title')}
        description={t('examples.description')}
      >
        <DataTable
          headers={t.raw('examples.headers') as string[]}
          rows={examples.map(example => ({
            label: `${example.kwp} kWp`,
            cells: [
              range(example.grossInclVatMin, example.grossInclVatMax),
              `CHF ${chf(example.subsidy)}`,
              range(example.netMin, example.netMax),
            ],
          }))}
          strongLast
        />
        <div className="mt-10">
          <LinkButton href="/cost" variant="outline-primary">
            {t('examples.cta')}
          </LinkButton>
        </div>
      </PageSection>
      <PhotoText
        title={t('none.title')}
        paragraphs={t.raw('none.paragraphs') as string[]}
        image="/images/photography/pv-modules-dark-tile-roof-corner-white-house-1140.webp"
        tone="sage"
      >
        <LinkButton href="/solar-free">{t('none.cta')}</LinkButton>
      </PhotoText>
      <AdvisorSection namespace="amortization" />
    </>
  )
}

export default AmortizationPage
