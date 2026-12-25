import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import AdvisorSection from '@/components/page/AdvisorSection'
import DataTable from '@/components/page/DataTable'
import LightHero from '@/components/page/LightHero'
import PageSection from '@/components/page/PageSection'
import TopicSection from '@/components/page/TopicSection'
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
    pathname: '/commercial/solar-systems',
    title: t('commercialSolarSystems.title') || '',
    description: t('commercialSolarSystems.description') || '',
  })
}

const CommercialSolarSystemsPage = async () => {
  const t = await getTranslations('commercialSolarSystems')
  const tKit = await getTranslations('pageKit')

  return (
    <>
      <LightHero
        title={t('hero.title')}
        description={t('hero.description')}
        image="/images/photography/commercial-flat-roof-pv-array-halls-landscape-crop-0771.webp"
        imageClassName="object-[50%_60%]"
      >
        <LinkButton href="/commercial/calculator" variant="primary">
          {t('hero.calculator')}
        </LinkButton>
        <LinkButton
          href={{ pathname: '/contact', hash: 'formular' }}
          variant="outline-primary"
        >
          {tKit('offer')}
        </LinkButton>
      </LightHero>
      <PageSection title={t('size.title')}>
        <DataTable
          headers={t.raw('size.headers') as string[]}
          rows={t.raw('size.rows') as { label: string; cells: string[] }[]}
          note={t('size.note')}
        />
      </PageSection>
      <TopicSection
        namespace="commercialSolarSystems.topics"
        topics={[
          { key: 'free', href: '/commercial/solar-free', icon: 'contract' },
          {
            key: 'contracting',
            href: '/commercial/solar-systems/contracting',
            icon: 'coins',
          },
          {
            key: 'how',
            href: '/commercial/solar-systems/how-large-plants-works',
            icon: 'inverter',
          },
          {
            key: 'carport',
            href: '/commercial/solar-systems/solar-carport',
            icon: 'car',
          },
          {
            key: 'development',
            href: '/commercial/solar-systems/project-development',
            icon: 'plan',
          },
          { key: 'battery', href: '/battery-storage', icon: 'battery' },
        ]}
        tone="sage"
      />
      <PageSection title={t('references.title')}>
        <DataTable
          headers={t.raw('references.headers') as string[]}
          rows={
            t.raw('references.rows') as { label: string; cells: string[] }[]
          }
        />
        <div className="mt-10">
          <LinkButton href="/portfolio" variant="outline-primary">
            {t('references.cta')}
          </LinkButton>
        </div>
      </PageSection>
      <AdvisorSection namespace="commercialSolarSystems" advisor="ivan" />
    </>
  )
}

export default CommercialSolarSystemsPage
