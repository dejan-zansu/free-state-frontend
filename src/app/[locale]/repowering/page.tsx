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
import RangeBars from '@/components/page/RangeBars'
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
    pathname: '/repowering',
    title: t('repowering.title') || '',
    description: t('repowering.description') || '',
  })
}

const RepoweringPage = async () => {
  const t = await getTranslations('repowering')
  const tKit = await getTranslations('pageKit')
  const headers = t.raw('example.headers') as string[]
  const rows = t.raw('example.rows') as { label: string; cells: string[] }[]
  const yields = rows[rows.length - 1].cells

  return (
    <>
      <JsonLdFaqFromNamespace namespace="repowering" />
      <LightHero
        title={t('hero.title')}
        description={t('hero.description')}
        image="/images/photography/installer-carrying-module-roof-ridge-scaffold-1219.webp"
      >
        <LinkButton href={{ pathname: '/contact', hash: 'formular' }}>
          {tKit('offer')}
        </LinkButton>
      </LightHero>
      <IconSection
        namespace="repowering.signs"
        icons={{
          yield: 'meter',
          inverter: 'inverter',
          demand: 'car',
          kev: 'calendar',
        }}
      />
      <PageSection
        title={t('example.title')}
        description={t('example.description')}
        tone="sage"
      >
        <RangeBars
          items={[
            { label: headers[1], value: yields[0], from: 19043, to: 19043 },
            { label: headers[2], value: yields[1], from: 29898, to: 29898 },
          ]}
        />
        <div className="mt-14">
          <DataTable
            headers={headers}
            rows={rows.slice(0, -1)}
            note={t('example.note')}
          />
        </div>
      </PageSection>
      <PageSection title={t('parts.title')}>
        <DataTable
          headers={t.raw('parts.headers') as string[]}
          rows={t.raw('parts.rows') as { label: string; cells: string[] }[]}
        />
      </PageSection>
      <AdvisorSection namespace="repowering" />
      <PageFaq namespace="repowering" />
    </>
  )
}

export default RepoweringPage
