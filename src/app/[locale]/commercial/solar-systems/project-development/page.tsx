import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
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
    pathname: '/commercial/solar-systems/project-development',
    title: t('commercialSolarSystemsProjectDev.title') || '',
    description: t('commercialSolarSystemsProjectDev.description') || '',
  })
}

const ProjectDevelopmentPage = async () => {
  const t = await getTranslations('projectDevelopment')
  const tKit = await getTranslations('pageKit')

  return (
    <>
      <LightHero title={t('hero.title')} description={t('hero.description')}>
        <LinkButton href={{ pathname: '/contact', hash: 'formular' }}>
          {tKit('offer')}
        </LinkButton>
      </LightHero>
      <IconSection
        namespace="projectDevelopment.epc"
        icons={{ e: 'plan', p: 'module', c: 'helmet' }}
      />
      <PageSection title={t('entry.title')} tone="sage">
        <DataTable
          headers={t.raw('entry.headers') as string[]}
          rows={t.raw('entry.rows') as { label: string; cells: string[] }[]}
        />
      </PageSection>
      <IconSection
        namespace="projectDevelopment.steps"
        icons={{
          site: 'roof',
          ready: 'contract',
          build: 'scaffold',
          handover: 'grid',
        }}
        numbered
      />
      <PhotoText
        title={t('owner.title')}
        paragraphs={t.raw('owner.paragraphs') as string[]}
        image="/images/photography/commercial-flat-roof-pv-array-portrait-0774.webp"
        portrait
        photoRight
        tone="sage"
      >
        <LinkButton
          href="/commercial/solar-systems/contracting"
          variant="outline-primary"
        >
          {t('owner.cta')}
        </LinkButton>
      </PhotoText>
      <AdvisorSection namespace="projectDevelopment" advisor="ivan" />
    </>
  )
}

export default ProjectDevelopmentPage
