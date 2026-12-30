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
    pathname: '/solar-system-carport',
    title: t('solarSystemCarport.title') || '',
    description: t('solarSystemCarport.description') || '',
  })
}

const SolarSystemCarportPage = async () => {
  const t = await getTranslations('solarSystemCarport')
  const tKit = await getTranslations('pageKit')

  return (
    <>
      <JsonLdFaqFromNamespace namespace="solarSystemCarport" />
      <LightHero title={t('hero.title')} description={t('hero.description')}>
        <LinkButton href={{ pathname: '/contact', hash: 'formular' }}>
          {tKit('offer')}
        </LinkButton>
      </LightHero>
      <PageSection title={t('sizes.title')}>
        <DataTable
          headers={t.raw('sizes.headers') as string[]}
          rows={t.raw('sizes.rows') as { label: string; cells: string[] }[]}
          note={t('sizes.note')}
          strongLast
        />
      </PageSection>
      <IconSection
        namespace="solarSystemCarport.reasons"
        icons={{ roof: 'house', full: 'roof', access: 'wallbox' }}
        tone="sage"
      />
      <PhotoText
        title={t('charging.title')}
        paragraphs={t.raw('charging.paragraphs') as string[]}
        bullets={t.raw('charging.bullets') as string[]}
        image="/images/photography/wallbox-charging-cable-concrete-wall-1171.webp"
        portrait
        photoRight
      >
        <LinkButton
          href="/charging-stations/single-family-home"
          variant="outline-primary"
        >
          {t('charging.cta')}
        </LinkButton>
      </PhotoText>
      <IconSection
        namespace="solarSystemCarport.steps"
        icons={{ check: 'place', permit: 'contract', build: 'module' }}
        numbered
        tone="sage"
      />
      <PageFaq namespace="solarSystemCarport" />
      <AdvisorSection namespace="solarSystemCarport" />
    </>
  )
}

export default SolarSystemCarportPage
