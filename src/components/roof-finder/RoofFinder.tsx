'use client'

import { useLocale, useTranslations } from 'next-intl'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useRef, useState } from 'react'

import AddressSearch from '@/components/calculator/AddressSearch'
import { ArrowButton } from '@/components/ui/arrow-button'
import { getPathname, useRouter } from '@/i18n/navigation'
import type { AddressCandidate } from '@/lib/address/suggest-addresses'
import { cn } from '@/lib/utils'

import type { FoundRoof, RoofFinderKind } from './types'

const RoofScene = dynamic(() => import('./RoofScene'), { ssr: false })
const loadLookup = () => import('./roof-lookup')

type Href = Parameters<ReturnType<typeof useRouter>['push']>[0]

const CALCULATORS: Record<RoofFinderKind, Href> = {
  home: '/calculator' as Href,
  business: '/commercial/calculator',
}

const MIN_CHARS = 3

type Status = 'idle' | 'searching' | 'found' | 'noRoof' | 'noAddress' | 'error'

interface RoofFinderProps {
  title: string
  description: string
  image: string
  imageClassName?: string
  kind?: RoofFinderKind
}

const RoofFinder = ({
  title,
  description,
  image,
  imageClassName = 'object-center',
  kind = 'home',
}: RoofFinderProps) => {
  const t = useTranslations('roofFinder')
  const locale = useLocale()
  const router = useRouter()
  const [picked, setPicked] = useState<AddressCandidate | null>(null)
  const [roof, setRoof] = useState<FoundRoof | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const pictureRef = useRef<HTMLDivElement>(null)
  const runRef = useRef(0)

  const calculator = CALCULATORS[kind]
  const area = roof && Math.round(roof.areaM2).toLocaleString('de-CH')
  const rounded = (value: number) =>
    Number(value.toPrecision(3)).toLocaleString('de-CH')

  const pick = async (candidate: AddressCandidate) => {
    const run = ++runRef.current
    setPicked(candidate)
    setRoof(null)
    setStatus('searching')
    pictureRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    try {
      const lookup = await loadLookup()
      const found = await lookup.findRoof(kind, candidate)
      if (run !== runRef.current) return
      setRoof(found)
      setStatus(found ? 'found' : 'noRoof')
    } catch {
      if (run === runRef.current) setStatus('error')
    }
  }

  const toCalculator = async () => {
    const lookup = await loadLookup()
    if (status === 'found') lookup.continueFromRoof(kind)
    router.push(calculator)
  }

  return (
    <section className="relative z-20 rounded-b-[40px] bg-[#F2F4E8] pt-32 text-foreground lg:pt-[140px]">
      <div className="mx-auto max-w-[1440px] px-4 pb-10 sm:px-6 lg:px-[106px] lg:pb-14">
        <div className="flex flex-col items-center text-center">
          <h1 className="max-w-[1000px] text-4xl font-medium text-balance sm:text-5xl md:text-6xl lg:text-[70px]">
            {title}
          </h1>
          <p className="mt-5 max-w-[720px] text-lg tracking-[-0.02em] text-foreground/80 lg:text-[22px]">
            {description}
          </p>
        </div>

        <AddressSearch
          label={t('label')}
          placeholder={t('placeholder')}
          submitLabel={t('submit')}
          action={getPathname({ href: calculator, locale })}
          busy={status === 'searching'}
          done={status === 'found'}
          errorId={status === 'noAddress' ? 'roof-finder-message' : undefined}
          className="mx-auto mt-8 max-w-[640px]"
          onEdit={text => {
            runRef.current++
            setPicked(null)
            setStatus('idle')
            if (text.length >= MIN_CHARS) {
              void loadLookup().then(lookup => lookup.trackAddressTyped(kind))
            }
          }}
          onPick={candidate => void pick(candidate)}
          onMiss={reason =>
            setStatus(reason === 'error' ? 'error' : 'noAddress')
          }
        />
        <p
          id="roof-finder-message"
          role="status"
          className={cn(
            'mx-auto mt-4 max-w-[640px] text-center text-base',
            status === 'noAddress' || (status === 'error' && !picked)
              ? 'text-red-700'
              : 'text-foreground/80'
          )}
        >
          {status === 'noAddress' || (status === 'error' && !picked)
            ? t(`messages.${status}`)
            : t('note')}
        </p>

        <div
          ref={pictureRef}
          className="relative mt-10 overflow-hidden rounded-[20px] bg-[#062E25] lg:mt-12 lg:aspect-[2.4/1]"
        >
          <div
            className={cn(
              'relative aspect-[4/3] sm:aspect-[2/1] lg:absolute lg:inset-0 lg:aspect-auto',
              picked && 'lg:left-[360px]'
            )}
          >
            <Image
              src={image}
              alt=""
              fill
              priority
              sizes="(min-width: 1440px) 1228px, 100vw"
              className={cn('object-cover', imageClassName)}
            />
            {picked && (
              <>
                <RoofScene
                  key={picked.label}
                  origin={{ e: picked.row.e, n: picked.row.n }}
                  building={roof?.building ?? null}
                  segmentIds={roof?.segmentIds ?? []}
                  modules={roof?.modules ?? []}
                />
                <p className="absolute right-3 bottom-3 rounded-full bg-[#062E25]/85 px-3 py-1 text-base text-white">
                  {t('credit')}
                </p>
              </>
            )}
          </div>

          <div aria-live="polite">
            {picked && (
              <div className="flex flex-col p-6 text-white lg:absolute lg:inset-y-0 lg:left-0 lg:w-[360px] lg:justify-center lg:p-8 motion-safe:animate-[module-in_0.5s_ease-out_both]">
                {status === 'found' && roof ? (
                  <>
                    <p className="text-base text-white/80">{t('moduleFit')}</p>
                    <p className="mt-2 text-4xl font-medium text-solar tabular-nums lg:text-[45px]">
                      {t('modules', { count: rounded(roof.moduleCount) })}
                    </p>
                    <dl className="mt-6 border-t border-white/20 tabular-nums">
                      {[
                        ['area', `${area} m²`],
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
        </div>
      </div>
    </section>
  )
}

export default RoofFinder
