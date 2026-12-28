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
    pathname: '/commercial/solar-systems/contracting',
    title: t('commercialSolarSystemsContracting.title') || '',
    description: t('commercialSolarSystemsContracting.description') || '',
  })
}

const ContractingPage = async () => {
  const t = await getTranslations('contracting')
  const tKit = await getTranslations('pageKit')

  return (
    <>
      <JsonLdFaqFromNamespace namespace="contracting" />
      <LightHero
        title={t('hero.title')}
        description={t('hero.description')}
        image="/images/photography/commercial-flat-roof-pv-array-halls-landscape-crop-0771.webp"
      >
        <LinkButton href={{ pathname: '/contact', hash: 'formular' }}>
          {tKit('offer')}
        </LinkButton>
      </LightHero>
      <PageSection title={t('compare.title')}>
        <DataTable
          headers={t.raw('compare.headers') as string[]}
          rows={t.raw('compare.rows') as { label: string; cells: string[] }[]}
        />
      </PageSection>
      <IconSection
        namespace="contracting.steps"
        icons={{
          check: 'roof',
          contract: 'contract',
          build: 'module',
          run: 'service',
        }}
        numbered
        tone="sage"
      >
        <LinkButton href="/commercial/solar-free" variant="outline-primary">
          {t('steps.cta')}
        </LinkButton>
      </IconSection>
      <AdvisorSection namespace="contracting" advisor="ivan" />
      <PageFaq namespace="contracting" />
    </>
  )
}

export default ContractingPage
