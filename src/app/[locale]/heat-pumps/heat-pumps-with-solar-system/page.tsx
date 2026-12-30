import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import AdvisorSection from '@/components/page/AdvisorSection'
import IconSection from '@/components/page/IconSection'
import LightHero from '@/components/page/LightHero'
import PageFaq from '@/components/page/PageFaq'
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
    pathname: '/heat-pumps/heat-pumps-with-solar-system',
    title: t('heatPumpsWithSolarSystem.title') || '',
    description: t('heatPumpsWithSolarSystem.description') || '',
  })
}

const HeatPumpsWithSolarSystemPage = async () => {
  const t = await getTranslations('heatPumpsWithSolarSystem')
  const tKit = await getTranslations('pageKit')

  return (
    <>
      <JsonLdFaqFromNamespace namespace="heatPumpsWithSolarSystem" />
      <LightHero
        title={t('hero.title')}
        description={t('hero.description')}
        image="/images/photography/swiss-house-pv-two-roof-faces-fir-trees-0717.webp"
      >
        <LinkButton href="/calculator">{tKit('calculator')}</LinkButton>
      </LightHero>
      <IconSection
        namespace="heatPumpsWithSolarSystem.facts"
        icons={{ need: 'meter', share: 'sun', heat: 'heatPump' }}
      />
      <IconSection
        namespace="heatPumpsWithSolarSystem.flow"
        icons={{
          house: 'house',
          pump: 'boiler',
          storage: 'battery',
          grid: 'grid',
        }}
        numbered
        tone="sage"
      />
      <PhotoText
        title={t('year.title')}
        paragraphs={t.raw('year.paragraphs') as string[]}
        bullets={t.raw('year.bullets') as string[]}
        image="/images/photography/pv-modules-snow-guard-skylight-detail-1149.webp"
        portrait
      />
      <AdvisorSection namespace="heatPumpsWithSolarSystem" />
      <PageFaq namespace="heatPumpsWithSolarSystem" />
    </>
  )
}

export default HeatPumpsWithSolarSystemPage
