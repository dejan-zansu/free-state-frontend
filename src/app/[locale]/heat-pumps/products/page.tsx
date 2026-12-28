import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import AdvisorSection from '@/components/page/AdvisorSection'
import DataTable from '@/components/page/DataTable'
import IconSection from '@/components/page/IconSection'
import LightHero from '@/components/page/LightHero'
import PageSection from '@/components/page/PageSection'
import { LinkButton } from '@/components/ui/link-button'

const GROUPS = [
  {
    key: 'air',
    families: [
      ['NIBE S2125', '4.7–12.0 kW', '75 °C', '5.0–5.3', 'R290'],
      ['NIBE F2120', '10.1–13.5 kW', '65 °C', '5.1', 'R410A'],
      ['Viessmann Vitocal 250-A', '9.7–12.3 kW', '70 °C', '4.9–5.0', 'R290'],
      [
        'Viessmann Vitocal 150-A / 151-A',
        '4.0–12.4 kW',
        '70 °C',
        '4.4–4.8',
        'R290',
      ],
    ],
  },
  {
    key: 'ground',
    families: [
      ['NIBE S1156 / S1256', '8.0–18.0 kW', '65 °C', '5.7–5.9', 'R454B'],
      ['NIBE S1157 / S1257', '5–18 kW', '70 °C', '–', 'R290'],
      ['Viessmann Vitocal 300-G', '5.7–17.2 kW', '60 °C', '5.1–5.6', 'R410A'],
    ],
  },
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
    pathname: '/heat-pumps/products',
    title: t('heatPumpsProducts.title') || '',
    description: t('heatPumpsProducts.description') || '',
  })
}

const HeatPumpsProductsPage = async () => {
  const t = await getTranslations('heatPumpsProducts')
  const tKit = await getTranslations('pageKit')

  return (
    <>
      <LightHero title={t('hero.title')} description={t('hero.description')}>
        <LinkButton href={{ pathname: '/contact', hash: 'formular' }}>
          {tKit('offer')}
        </LinkButton>
      </LightHero>
      {GROUPS.map(({ key, families }, index) => (
        <PageSection
          key={key}
          title={t(`${key}.title`)}
          description={t(`${key}.description`)}
          tone={index === 0 ? 'cream' : 'sage'}
        >
          <DataTable
            headers={t.raw('headers') as string[]}
            rows={families.map(([label, ...cells]) => ({ label, cells }))}
            note={t('note')}
          />
        </PageSection>
      ))}
      <IconSection
        namespace="heatPumpsProducts.choose"
        icons={{ output: 'heatPump', flow: 'thermometer', scop: 'meter' }}
      />
      <AdvisorSection namespace="heatPumpsProducts" />
    </>
  )
}

export default HeatPumpsProductsPage
