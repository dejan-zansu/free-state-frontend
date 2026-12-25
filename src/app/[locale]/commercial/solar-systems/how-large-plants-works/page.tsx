import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import AdvisorSection from '@/components/page/AdvisorSection'
import DataTable from '@/components/page/DataTable'
import LightHero from '@/components/page/LightHero'
import PageSection from '@/components/page/PageSection'
import PhotoCards from '@/components/page/PhotoCards'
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
    pathname: '/commercial/solar-systems/how-large-plants-works',
    title: t('commercialSolarSystemsHow.title') || '',
    description: t('commercialSolarSystemsHow.description') || '',
  })
}

const PATH = [
  { key: 'roof', image: 'commercial-flat-roof-pv-array-portrait-0774' },
  { key: 'dc', image: 'dc-string-combiner-box-mpp-wiring-0796' },
  { key: 'inverter', image: 'sofar-string-inverter-dc-cabling-canopy-0780' },
  { key: 'meter', image: 'pv-production-meter-landis-gyr-eks-0811' },
]

const HowLargePlantsWorkPage = async () => {
  const t = await getTranslations('howLargePlantsWorks')
  const tKit = await getTranslations('pageKit')

  return (
    <>
      <LightHero
        title={t('hero.title')}
        description={t('hero.description')}
        image="/images/photography/commercial-flat-roof-pv-rows-walkway-landscape-crop-0774.webp"
      >
        <LinkButton href={{ pathname: '/contact', hash: 'formular' }}>
          {tKit('offer')}
        </LinkButton>
      </LightHero>
      <PageSection title={t('path.title')}>
        <PhotoCards
          items={PATH.map(({ key, image }) => ({
            title: t(`path.items.${key}.title`),
            body: t(`path.items.${key}.body`),
            image: `/images/photography/${image}.webp`,
          }))}
        />
      </PageSection>
      <PageSection title={t('difference.title')} tone="sage">
        <DataTable
          headers={t.raw('difference.headers') as string[]}
          rows={
            t.raw('difference.rows') as { label: string; cells: string[] }[]
          }
        />
      </PageSection>
      <PhotoText
        title={t('control.title')}
        paragraphs={t.raw('control.paragraphs') as string[]}
        bullets={t.raw('control.bullets') as string[]}
        image="/images/photography/rooftop-distribution-cabinet-open-canopy-0764.webp"
      >
        <LinkButton href="/battery-storage" variant="outline-primary">
          {t('control.cta')}
        </LinkButton>
      </PhotoText>
      <PhotoText
        title={t('care.title')}
        paragraphs={t.raw('care.paragraphs') as string[]}
        image="/images/photography/sofar-inverter-housing-blue-sky-detail-0797.webp"
        photoRight
        tone="sage"
      >
        <LinkButton href="/service" variant="outline-primary">
          {t('care.cta')}
        </LinkButton>
      </PhotoText>
      <AdvisorSection namespace="commercialSolarSystems" advisor="ivan" />
    </>
  )
}

export default HowLargePlantsWorkPage
