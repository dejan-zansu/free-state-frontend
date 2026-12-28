import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import type { ComponentProps } from 'react'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import AdvisorSection from '@/components/page/AdvisorSection'
import IconSection from '@/components/page/IconSection'
import OfferRequestForm from '@/components/offer-request/OfferRequestForm'
import { Link } from '@/i18n/navigation'
import {
  buildExamples,
  chf,
  getCostFigures,
} from '@/lib/pricing/public-cost-figures'

const CALCULATOR_HREF = '/calculator' as ComponentProps<typeof Link>['href']

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  const figures = await getCostFigures()
  return generateSEOMetadata({
    locale: locale as SiteLocale,
    pathname: '/offer-request',
    title: t('offerRequest.title') || '',
    description:
      t('offerRequest.description', {
        min: chf(figures.minChfPerKwp),
        max: chf(figures.maxChfPerKwp),
      }) || '',
  })
}

const OfferRequestPage = async () => {
  const t = await getTranslations('offerRequest.page')
  const figures = await getCostFigures()
  const ten = buildExamples(figures, [10])[0]

  return (
    <>
      <section className="relative z-20 rounded-b-[40px] bg-[#F2F4E8] pt-28 pb-14 text-foreground lg:pt-[140px] lg:pb-20">
        <div className="mx-auto grid max-w-[1440px] gap-x-20 gap-y-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-[106px]">
          <div className="lg:pt-6">
            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-medium text-balance">
              {t('title', {
                min: chf(figures.minChfPerKwp),
                max: chf(figures.maxChfPerKwp),
              })}
            </h1>
            <p className="mt-5 text-lg tracking-[-0.02em] text-foreground/80">
              {t('priceLabel')}
            </p>
            {ten && (
              <p className="mt-6 text-lg lg:text-[22px] tracking-[-0.02em]">
                {t('example', {
                  tenNetMin: chf(Math.round(ten.netMin / 100) * 100),
                  tenNetMax: chf(Math.round(ten.netMax / 100) * 100),
                  tenSubsidy: chf(ten.subsidy),
                })}
              </p>
            )}
            <p className="mt-6 text-lg tracking-[-0.02em] text-foreground/80">
              {t('calculatorPrompt')}{' '}
              <Link
                href={CALCULATOR_HREF}
                className="font-medium text-foreground underline underline-offset-4"
              >
                {t('calculatorLink')}
              </Link>
            </p>
          </div>
          <OfferRequestForm placement="page" />
        </div>
      </section>
      <IconSection
        namespace="offerRequest.page.contents"
        icons={{
          plan: 'plan',
          parts: 'battery',
          price: 'coins',
          model: 'contract',
        }}
      />
      <IconSection
        namespace="offerRequest.page.next"
        icons={{ call: 'phone', visit: 'roof', offer: 'contract' }}
        numbered
        tone="sage"
      />
      <AdvisorSection namespace="offerRequest" />
    </>
  )
}

export default OfferRequestPage
