import type { Metadata } from 'next'

import LatestPostsSection from '@/components/blog/LatestPostsSection'
import LightHero from '@/components/page/LightHero'
import PageSection from '@/components/page/PageSection'
import TopicCards from '@/components/page/TopicCards'
import { JsonLd } from '@/components/seo/JsonLd'
import { RATGEBER_INDEX } from '@/data/energiegemeinschaften'
import { LinkButton } from '@/components/ui/link-button'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import { buildBreadcrumbsFromPath } from '@/lib/seo/structured-data'

const DE_ONLY = ['de'] as const

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  return generateSEOMetadata({
    locale: locale as SiteLocale,
    pathname: '/ratgeber',
    title: RATGEBER_INDEX.seo.title,
    description: RATGEBER_INDEX.seo.description,
    availableLocales: DE_ONLY,
  })
}

export default async function RatgeberIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const prefix = locale === 'de' ? '' : `/${locale}`

  return (
    <>
      <JsonLd
        data={buildBreadcrumbsFromPath([
          { name: 'Home', href: prefix || '/' },
          { name: 'Ratgeber', href: `${prefix}/ratgeber` },
        ])}
      />
      <LightHero
        title={RATGEBER_INDEX.title}
        description={RATGEBER_INDEX.lead}
      />
      {RATGEBER_INDEX.groups.map((group, index) => (
        <PageSection
          key={group.title}
          title={group.title}
          description={group.description}
          tone={index % 2 === 0 ? 'cream' : 'sage'}
        >
          <TopicCards items={group.cards} cta="Lesen" />
        </PageSection>
      ))}
      <LatestPostsSection className="bg-[#FDFFF5] px-4 py-16 sm:px-6 md:py-24" />
      <PageSection
        title={RATGEBER_INDEX.cta.title}
        description={RATGEBER_INDEX.cta.description}
        tone="sage"
      >
        <div className="flex justify-center">
          <LinkButton href="/commercial/calculator">
            {RATGEBER_INDEX.cta.button}
          </LinkButton>
        </div>
      </PageSection>
    </>
  )
}
