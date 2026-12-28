import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import AdvisorSection from '@/components/page/AdvisorSection'
import DataTable from '@/components/page/DataTable'
import EnergyDay from '@/components/page/EnergyDay'
import IconSection from '@/components/page/IconSection'
import LightHero from '@/components/page/LightHero'
import PageFaq from '@/components/page/PageFaq'
import PageSection from '@/components/page/PageSection'
import PhotoText from '@/components/page/PhotoText'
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
    pathname: '/how-it-works',
    title: t('howItWorks.title') || '',
    description: t('howItWorks.description') || '',
  })
}

const HowItWorksPage = async () => {
  const t = await getTranslations('howItWorks')
  const tKit = await getTranslations('pageKit')
  const rows = (key: string) =>
    t.raw(key) as { label: string; cells: string[] }[]

  return (
    <>
      <JsonLdFaqFromNamespace namespace="howItWorks" />
      <LightHero title={t('hero.title')} description={t('hero.description')} />
      <PageSection title={t('day.title')} description={t('day.description')}>
        <EnergyDay />
      </PageSection>
      <IconSection
        namespace="howItWorks.parts"
        icons={{
          modules: 'module',
          inverter: 'inverter',
          battery: 'battery',
          meter: 'meter',
        }}
        tone="sage"
      />
      <PageSection title={t('size.title')} description={t('size.description')}>
        <DataTable
          headers={t.raw('size.headers') as string[]}
          rows={rows('size.rows')}
          note={t('size.note')}
        />
        <div className="mt-10 flex flex-wrap gap-3">
          <LinkButton href="/calculator">{tKit('calculator')}</LinkButton>
          <LinkButton href="/cost" variant="outline-primary">
            {t('size.cost')}
          </LinkButton>
        </div>
      </PageSection>
      <PhotoText
        title={t('roof.title')}
        paragraphs={t.raw('roof.paragraphs') as string[]}
        bullets={t.raw('roof.bullets') as string[]}
        image="/images/photography/pv-installation-in-progress-rails-scaffold-1184.webp"
        tone="sage"
      >
        <LinkButton href="/roof-renovation/solar" variant="outline-primary">
          {t('roof.cta')}
        </LinkButton>
      </PhotoText>
      <PageSection title={t('mounting.title')}>
        <DataTable
          headers={t.raw('mounting.headers') as string[]}
          rows={rows('mounting.rows')}
        />
      </PageSection>
      <IconSection
        namespace="howItWorks.steps"
        icons={{
          plan: 'plan',
          permits: 'contract',
          build: 'helmet',
          start: 'sun',
        }}
        numbered
        tone="sage"
      />
      <AdvisorSection namespace="solarSystems" />
      <PageFaq namespace="howItWorks" />
    </>
  )
}

export default HowItWorksPage
