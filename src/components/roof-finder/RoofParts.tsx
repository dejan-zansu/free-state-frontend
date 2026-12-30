'use client'

import { useLocale, useTranslations } from 'next-intl'
import dynamic from 'next/dynamic'

import AddressSearch from '@/components/calculator/AddressSearch'
import { ArrowButton } from '@/components/ui/arrow-button'
import { getPathname } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

import { CALCULATORS, type RoofFinderState } from './useRoofFinder'

const RoofScene = dynamic(() => import('./RoofScene'), { ssr: false })

const rounded = (value: number) =>
  Number(value.toPrecision(3)).toLocaleString('de-CH')

interface PartProps {
  finder: RoofFinderState
}

export const RoofSearch = ({
  finder,
  label,
  onDark = false,
  className,
}: PartProps & { label?: string; onDark?: boolean; className?: string }) => {
  const t = useTranslations('roofFinder')
  const locale = useLocale()
  const { kind, picked, status, pick, edit, miss } = finder
  const failed = status === 'noAddress' || (status === 'error' && !picked)

  return (
    <div className={className}>
      <AddressSearch
        label={label ?? t('label')}
        placeholder={t('placeholder')}
        submitLabel={t('submit')}
        action={getPathname({ href: CALCULATORS[kind], locale })}
        busy={status === 'searching'}
        done={status === 'found'}
        errorId={status === 'noAddress' ? 'roof-finder-message' : undefined}
        onEdit={edit}
        onPick={candidate => void pick(candidate)}
        onMiss={miss}
      />
      <p
        id="roof-finder-message"
        role="status"
        className={cn(
          'mt-4 text-base',
          onDark ? 'text-white/85' : 'text-foreground/80',
          failed && (onDark ? 'font-medium text-[#FFD2CC]' : 'text-red-700')
        )}
      >
        {failed ? t(`messages.${status as 'noAddress' | 'error'}`) : t('note')}
      </p>
    </div>
  )
}

export const RoofPicture = ({ finder }: PartProps) => {
  const t = useTranslations('roofFinder')
  const { picked, roof } = finder
  if (!picked) return null

  return (
    <>
      <RoofScene
        key={picked.label}
        origin={{ e: picked.row.e, n: picked.row.n }}
        building={roof?.building ?? null}
        segmentIds={roof?.segmentIds ?? []}
        modules={roof?.modules ?? []}
      />
      <p className="absolute bottom-3 left-3 rounded-full bg-[#062E25]/85 px-3 py-1 text-base text-white">
        {t('credit')}
      </p>
    </>
  )
}

export const RoofPanel = ({
  finder,
  className,
}: PartProps & { className?: string }) => {
  const t = useTranslations('roofFinder')
  const { kind, picked, roof, status, toCalculator } = finder

  return (
    <div aria-live="polite">
      {picked && (
        <div
          className={cn(
            'flex flex-col text-white motion-safe:animate-[module-in_0.5s_ease-out_both]',
            className
          )}
        >
          {status === 'found' && roof ? (
            <>
              <p className="text-base text-white/80">{t('moduleFit')}</p>
              <p className="mt-2 text-4xl font-medium text-solar tabular-nums lg:text-[45px]">
                {t('modules', { count: rounded(roof.moduleCount) })}
              </p>
              <dl className="mt-6 border-t border-white/20 tabular-nums">
                {[
                  [
                    'area',
                    `${Math.round(roof.areaM2).toLocaleString('de-CH')} m²`,
                  ],
                  ['yield', t('kwh', { value: rounded(roof.yieldKwh) })],
                ].map(([key, value]) => (
                  <div
                    key={key}
                    className="flex items-baseline justify-between gap-4 border-b border-white/20 py-3"
                  >
                    <dt className="text-base text-white/80">
                      {t(`facts.${key}`)}
                    </dt>
                    <dd className="text-lg font-bold whitespace-nowrap">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <ArrowButton
                variant="primary"
                onClick={toCalculator}
                className="mt-8 w-fit"
              >
                {t(`next.${kind}`)}
              </ArrowButton>
            </>
          ) : status === 'searching' ? (
            <p className="text-lg">{t('searching')}</p>
          ) : (
            <>
              <p className="text-lg">{t(`messages.${status}`)}</p>
              <button
                type="button"
                onClick={toCalculator}
                className="mt-5 w-fit cursor-pointer text-left text-lg font-medium underline underline-offset-4 hover:text-solar"
              >
                {t('toMap')}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}
