import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import AdvisorSection from '@/components/page/AdvisorSection'
import IconSection from '@/components/page/IconSection'
import LightHero from '@/components/page/LightHero'
import PageFaq from '@/components/page/PageFaq'
import PhotoText from '@/components/page/PhotoText'
import { JsonLd } from '@/components/seo/JsonLd'
import { JsonLdFaqFromNamespace } from '@/components/seo/JsonLdFaqFromNamespace'
import { LinkButton } from '@/components/ui/link-button'
import { buildServiceJsonLd } from '@/lib/seo/structured-data'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return generateSEOMetadata({
    locale: locale as SiteLocale,
    pathname: '/battery-storage',
    title: t('batteryStorage.title') || '',
    description: t('batteryStorage.description') || '',
  })
}

const BatteryStoragePage = async () => {
  const t = await getTranslations('batteryStorage')
  const tKit = await getTranslations('pageKit')

  return (
    <>
      <JsonLd
        data={buildServiceJsonLd({
          name: 'Batteriespeicher für Unternehmen',
          description:
            'Batteriespeicher für Betriebe in der Deutschschweiz: Lastspitzen, Eigenverbrauch und Ersatzstrom.',
          url: 'https://www.freestate.ch/batteriespeicher',
          serviceType: 'Battery Storage Installation',
        })}
      />
      <JsonLdFaqFromNamespace namespace="batteryStorage" />
      <LightHero title={t('hero.title')} description={t('hero.description')}>
        <LinkButton href={{ pathname: '/contact', hash: 'formular' }}>
          {tKit('offer')}
        </LinkButton>
        <LinkButton href="/energy-storage" variant="outline-primary">
          {t('hero.home')}
        </LinkButton>
      </LightHero>
      <IconSection
        namespace="batteryStorage.uses"
        icons={{
          peak: 'meter',
          solar: 'sun',
          backup: 'battery',
          market: 'grid',
        }}
      />
      <PhotoText
        title={t('example.title')}
        paragraphs={t.raw('example.paragraphs') as string[]}
        bullets={t.raw('example.bullets') as string[]}
        image="/images/photography/commercial-flat-roof-pv-array-portrait-0774.webp"
        portrait
        tone="sage"
      >
        <LinkButton
          href={{
            pathname: '/portfolio/[slug]',
            params: { slug: 'bowling-five-thayngen' },
          }}
          variant="outline-primary"
        >
          {t('example.cta')}
        </LinkButton>
      </PhotoText>
      <IconSection
        namespace="batteryStorage.check"
        icons={{ profile: 'meter', size: 'plan', site: 'hall' }}
        numbered
      />
      <AdvisorSection namespace="batteryStorage" advisor="ivan" />
      <PageFaq namespace="batteryStorage" />
    </>
  )
}

export default BatteryStoragePage
