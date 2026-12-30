import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import LatestPostsSection from '@/components/blog/LatestPostsSection'
import GuideContentSection from '@/components/guide/GuideContentSection'
import AdvisorSection from '@/components/page/AdvisorSection'
import DataTable from '@/components/page/DataTable'
import EnergyDay from '@/components/page/EnergyDay'
import LightHero from '@/components/page/LightHero'
import PageSection from '@/components/page/PageSection'
import PhotoText from '@/components/page/PhotoText'
import RangeBars from '@/components/page/RangeBars'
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
    pathname: '/energy-storage',
    title: t('energyStorage.title') || '',
    description: t('energyStorage.description') || '',
  })
}

const EnergyStoragePage = async () => {
  const t = await getTranslations('energyStorage')
  const tKit = await getTranslations('pageKit')

  return (
    <>
      <LightHero
        title={t('hero.title')}
        description={t('hero.description')}
        image="/images/photography/sigenergy-battery-closeup-led-ring-1158.webp"
      >
        <LinkButton href={{ pathname: '/contact', hash: 'formular' }}>
          {tKit('offer')}
        </LinkButton>
        <LinkButton href="#preise" variant="outline-primary">
          {t('hero.prices')}
        </LinkButton>
      </LightHero>
      <PageSection title={t('day.title')} description={t('day.description')}>
        <EnergyDay />
      </PageSection>
      <PageSection title={t('share.title')} tone="sage">
        <RangeBars
          items={[
            {
              label: t('share.without'),
              value: t('share.withoutValue'),
              from: 30,
              to: 30,
            },
            {
              label: t('share.with'),
              value: t('share.withValue'),
              from: 55,
              to: 70,
            },
          ]}
        />
        <p className="mt-10 max-w-[860px] text-base tracking-[-0.02em] text-foreground/80">
          {t('share.note')}
        </p>
      </PageSection>
      <PageSection
        id="preise"
        title={t('prices.title')}
        description={t('prices.description')}
      >
        <DataTable
          headers={t.raw('prices.headers') as string[]}
          rows={t.raw('prices.rows') as { label: string; cells: string[] }[]}
          note={t('prices.note')}
          strongLast
        />
        <div className="mt-10">
          <LinkButton href="/solar-direct" variant="outline-primary">
            {t('prices.cta')}
          </LinkButton>
        </div>
      </PageSection>
      <PageSection title={t('brands.title')} tone="sage">
        <DataTable
          headers={t.raw('brands.headers') as string[]}
          rows={t.raw('brands.rows') as { label: string; cells: string[] }[]}
        />
        <div className="mt-10">
          <LinkButton href="/products" variant="outline-primary">
            {t('brands.cta')}
          </LinkButton>
        </div>
      </PageSection>
      <PhotoText
        title={t('place.title')}
        paragraphs={t.raw('place.paragraphs') as string[]}
        bullets={t.raw('place.bullets') as string[]}
        image="/images/photography/sigenergy-battery-storage-basement-portrait-1159.webp"
        portrait
        photoRight
      />
      <AdvisorSection namespace="energyStorage" />
      <GuideContentSection namespace="energyStorage" layout="split" />
      <LatestPostsSection
        topic="storage"
        className="bg-[#FDFFF5] px-4 sm:px-6 py-16 md:py-24"
      />
    </>
  )
}

export default EnergyStoragePage
