import { ArrowLeft, BadgeCheck, Check, Smartphone, Wrench } from 'lucide-react'
import { getTranslations } from 'next-intl/server'

import { Link } from '@/i18n/navigation'
import { LinkButton } from '@/components/ui/link-button'
import { calculatorHref } from '@/lib/solar-models'
import { COMPANY_CALENDLY_URL } from '@/lib/company-contact'
import type { CalculatorPackage } from '@/services/residential-calculator.service'

import PackageGallery from './PackageGallery'
import type { PackageComponentView } from './types'

interface Props {
  pkg: CalculatorPackage
  brand: string | null
  specs: { minKwp: number; maxKwp: number; minKwh: number; maxKwh: number }
  fromPrice: number | null
  models: ('solar-free' | 'solar-direct' | 'solar-abo')[]
  locale: string
  components: PackageComponentView[]
}

const numberLocale = (locale: string) =>
  locale === 'en' ? 'de-CH' : `${locale}-CH`
const fmt1 = (n: number, locale: string) =>
  n.toLocaleString(numberLocale(locale), {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })
const fmt0 = (n: number, locale: string) =>
  n.toLocaleString(numberLocale(locale))

/** Top of the package page: component gallery with the 3D viewer on the left, the package itself on the right. */
export default async function PackageOverview({
  pkg,
  brand,
  specs,
  fromPrice,
  models,
  locale,
  components,
}: Props) {
  const t = await getTranslations('packagePage.hero')
  const tCard = await getTranslations('packageCatalog.card')
  const tIncluded = await getTranslations('packagePage.included')
  const isFree = models.includes('solar-free')
  const kwp =
    specs.minKwp === specs.maxKwp
      ? fmt1(specs.minKwp, locale)
      : `${fmt1(specs.minKwp, locale)}–${fmt1(specs.maxKwp, locale)}`
  const kwh =
    specs.minKwh === specs.maxKwh
      ? fmt0(specs.minKwh, locale)
      : `${fmt0(specs.minKwh, locale)}–${fmt0(specs.maxKwh, locale)}`

  return (
    <>
      <div className="rounded-b-[40px] bg-[#F2F4E8] pt-32 pb-12 text-foreground lg:pt-[140px] lg:pb-16">
        <div className="mx-auto flex max-w-[1000px] flex-col items-center px-4 text-center sm:px-6">
          <Link
            href={{ pathname: '/', hash: 'pakete' }}
            className="inline-flex items-center gap-2 text-base font-medium underline-offset-4 hover:underline"
          >
            <ArrowLeft className="size-4" aria-hidden />
            {t('allPackages')}
          </Link>
          <h1 className="mt-5 text-4xl font-medium text-balance sm:text-5xl md:text-6xl">
            {pkg.name}
          </h1>
          {pkg.description && (
            <p className="mt-5 max-w-[720px] text-lg tracking-[-0.02em] text-foreground/80 lg:text-[22px]">
              {pkg.description}
            </p>
          )}
        </div>
      </div>
      <section className="relative bg-[#FDFFF5]">
        <div className="container mx-auto max-w-[1290px] px-4 pb-14 pt-10 sm:pb-20 sm:pt-14">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-12">
            <div className="min-w-0">
              <PackageGallery components={components} />
              <ul className="mt-6 grid grid-cols-1 gap-3 border-t border-pine/10 pt-5 text-base text-pine/80 sm:grid-cols-3 lg:pl-[104px]">
                <li className="flex items-center gap-2">
                  <BadgeCheck
                    className="h-5 w-5 shrink-0 text-teal-deep"
                    aria-hidden
                  />
                  {tIncluded('quality.title')}
                </li>
                <li className="flex items-center gap-2">
                  <Smartphone
                    className="h-5 w-5 shrink-0 text-teal-deep"
                    aria-hidden
                  />
                  {tIncluded('app.title')}
                </li>
                <li className="flex items-center gap-2">
                  <Wrench
                    className="h-5 w-5 shrink-0 text-teal-deep"
                    aria-hidden
                  />
                  {tIncluded('service.title')}
                </li>
              </ul>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-base text-pine/70">
                {pkg.highlightedFeature ?? t('eyebrow')}
                {brand && <span> · {brand}</span>}
              </p>
              {pkg.features.length > 0 && (
                <ul className="mt-5 flex flex-col gap-2">
                  {pkg.features.slice(0, 6).map(f => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-base text-pine/85"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-teal-deep"
                        strokeWidth={2.5}
                        aria-hidden
                      />
                      {f}
                    </li>
                  ))}
                </ul>
              )}

              <dl className="mt-6 grid grid-cols-2 gap-3">
                {specs.minKwp > 0 && (
                  <>
                    <div className="rounded-[16px] border border-pine/10 p-4">
                      <dt className="text-base text-pine/65">
                        {tCard('capacity')}
                      </dt>
                      <dd className="mt-1 text-xl font-semibold text-pine tabular-nums">
                        {kwp}{' '}
                        <span className="text-base font-medium">
                          {tCard('kwpUnit')}
                        </span>
                      </dd>
                    </div>
                    <div className="rounded-[16px] border border-pine/10 p-4">
                      <dt className="text-base text-pine/65">
                        {tCard('annualProduction')}
                      </dt>
                      <dd className="mt-1 text-xl font-semibold text-pine tabular-nums">
                        ~{kwh}{' '}
                        <span className="text-base font-medium">
                          {tCard('kwhPerYearUnit')}
                        </span>
                      </dd>
                    </div>
                  </>
                )}
                {isFree ? (
                  <div className="col-span-2 rounded-[16px] bg-lime/35 p-4">
                    <dt className="text-base text-pine/70">{t('freeLabel')}</dt>
                    <dd className="mt-1 text-2xl font-semibold text-pine">
                      CHF 0{' '}
                      <span className="text-base font-medium">
                        {t('freeSuffix')}
                      </span>
                    </dd>
                    {fromPrice != null && (
                      <p className="mt-1 text-base text-pine/70">
                        {t('orBuy', { price: fmt0(fromPrice, locale) })}
                      </p>
                    )}
                  </div>
                ) : fromPrice != null ? (
                  <div className="col-span-2 rounded-[16px] bg-sage p-4">
                    <dt className="text-base text-pine/70">
                      {tCard('priceLabels.from')}
                    </dt>
                    <dd className="mt-1 text-2xl font-semibold text-pine tabular-nums">
                      CHF {fmt0(fromPrice, locale)}{' '}
                      <span className="text-base font-medium">
                        {tCard('priceLabels.exclVat')}
                      </span>
                    </dd>
                  </div>
                ) : null}
              </dl>
              {pkg.installerWarrantyYears != null && (
                <p className="mt-3 text-base text-pine/75">
                  {t('installerWarranty', {
                    years: pkg.installerWarrantyYears,
                  })}
                </p>
              )}

              <div className="mt-6 flex flex-col gap-3">
                {models.map(m => (
                  <LinkButton
                    key={m}
                    href={calculatorHref(m, pkg.code)}
                    variant={m === models[0] ? 'tertiary' : 'outline-primary'}
                    className="w-full justify-between"
                  >
                    {t(`order.${m}`)}
                  </LinkButton>
                ))}
                <a
                  href={COMPANY_CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center text-base font-medium text-pine underline-offset-4 hover:underline"
                >
                  {t('consultation')}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
