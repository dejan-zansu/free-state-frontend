import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import SubsidyCalculator from '@/components/foerderung/SubsidyCalculator'
import GuideContentSection from '@/components/guide/GuideContentSection'
import AdvisorSection from '@/components/page/AdvisorSection'
import LightHero from '@/components/page/LightHero'
import PageSection from '@/components/page/PageSection'
import { FOERDERUNG_CANTONS } from '@/data/foerderung-cantons'
import { Link } from '@/i18n/navigation'
import { getCostFigures } from '@/lib/pricing/public-cost-figures'
import { siteConfig } from '@/lib/seo/site-config'

const rate = (value: number) => value.toLocaleString('de-CH')

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const localePrefix = locale === siteConfig.defaultLocale ? '' : `/${locale}`
  const canonical = `${siteConfig.url}${localePrefix}/foerderung`
  const t = await getTranslations({ locale, namespace: 'foerderung' })
  return {
    title: `${t('metaTitle')} | Free State AG`,
    description: t('metaDescription'),
    alternates: { canonical },
  }
}

const FoerderungHubPage = async () => {
  const t = await getTranslations('foerderung')
  const { subsidy } = await getCostFigures()

  return (
    <>
      <LightHero title={t('hubTitle')} description={t('hubSubheading')} />

      <PageSection
        title={t('calculator.title')}
        description={t('calculator.description')}
      >
        <SubsidyCalculator rates={subsidy} />
      </PageSection>

      <PageSection
        title={t('cantons.title')}
        description={t('cantons.description')}
        tone="sage"
      >
        <ul className="border-t border-foreground/20">
          {FOERDERUNG_CANTONS.map(canton => {
            const rates = canton.einspeiseTariffsByEvu.map(
              row => row.tariffRpKwh
            )
            const min = Math.min(...rates)
            const max = Math.max(...rates)
            return (
              <li key={canton.code} className="border-b border-foreground/20">
                <Link
                  href={{
                    pathname: '/foerderung/[kanton]',
                    params: { kanton: canton.nameSlug },
                  }}
                  className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 py-6"
                >
                  <span className="grid gap-x-8 gap-y-1 sm:grid-cols-2 sm:items-baseline">
                    <span className="text-[22px] lg:text-[28px] font-medium underline-offset-4 group-hover:underline group-focus-visible:underline">
                      {canton.name}
                    </span>
                    <span className="text-lg tracking-[-0.02em] text-foreground/80 tabular-nums">
                      {min === max
                        ? t('cantons.rate', { rate: rate(min) })
                        : t('cantons.rates', {
                            min: rate(min),
                            max: rate(max),
                          })}
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden
                    strokeWidth={1.75}
                    className="size-6 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
                  />
                </Link>
              </li>
            )
          })}
        </ul>
      </PageSection>

      <GuideContentSection namespace="foerderung" layout="split" />
      <AdvisorSection namespace="foerderung" />
    </>
  )
}

export default FoerderungHubPage
