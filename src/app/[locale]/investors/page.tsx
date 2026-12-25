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
import InvestorsForm from '@/components/InvestorsForm'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return generateSEOMetadata({
    locale: locale as SiteLocale,
    pathname: '/investors',
    title: t('investors.title') || '',
    description: t('investors.description') || '',
  })
}

const InvestorsPage = async () => {
  const t = await getTranslations('investorsPage')

  return (
    <>
      <LightHero
        title={t('hero.title')}
        description={t('hero.description')}
        image="/images/photography/commercial-flat-roof-pv-rows-walkway-landscape-crop-0774.webp"
      >
        <LinkButton href="#unterlagen">{t('hero.cta')}</LinkButton>
      </LightHero>
      <IconSection
        namespace="investorsPage.model"
        icons={{ roof: 'contract', build: 'module', run: 'meter' }}
        numbered
      />
      <PageSection title={t('income.title')} tone="sage">
        <DataTable
          headers={t.raw('income.headers') as string[]}
          rows={t.raw('income.rows') as { label: string; cells: string[] }[]}
          note={t('income.note')}
        />
      </PageSection>
      <InvestorsForm />
      <AdvisorSection namespace="investorsPage" advisor="ivan" />
    </>
  )
}

export default InvestorsPage
