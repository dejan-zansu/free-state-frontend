'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import RangeField from '@/components/page/RangeField'
import {
  chf,
  subsidyForKwp,
  VAT_RATE,
  type CostFigures,
} from '@/lib/pricing/public-cost-figures'

const YIELD_KWH_PER_KWP = 1000
const RUNNING_CHF_PER_KWP = 20

const PaybackCalculator = ({ figures }: { figures: CostFigures }) => {
  const t = useTranslations('amortization.calculator')
  const [kwp, setKwp] = useState(10)
  const [ownUse, setOwnUse] = useState(55)
  const [tariff, setTariff] = useState(28)

  const pricePerKwp = (figures.minChfPerKwp + figures.maxChfPerKwp) / 2
  const net =
    kwp * pricePerKwp * (1 + VAT_RATE) - subsidyForKwp(kwp, figures.subsidy)
  const production = kwp * YIELD_KWH_PER_KWP
  const saved = (production * (ownUse / 100) * tariff) / 100
  const fedIn = (production * (1 - ownUse / 100) * figures.feedInRpPerKwh) / 100
  const running = kwp * RUNNING_CHF_PER_KWP
  const years = Math.round(net / (saved + fedIn - running))

  const rows = [
    { key: 'net', value: net },
    { key: 'saved', value: saved },
    { key: 'fedIn', value: fedIn },
    { key: 'running', value: -running },
  ]

  return (
    <div className="grid items-stretch gap-x-20 gap-y-12 lg:grid-cols-2">
      <div className="flex flex-col justify-center gap-10">
        <RangeField
          label={t('size')}
          value={kwp}
          display={`${kwp} kWp`}
          min={4}
          max={30}
          step={1}
          onChange={setKwp}
        />
        <RangeField
          label={t('ownUse')}
          value={ownUse}
          display={`${ownUse} %`}
          min={25}
          max={80}
          step={5}
          onChange={setOwnUse}
        />
        <RangeField
          label={t('tariff')}
          value={tariff}
          display={t('tariffValue', { value: tariff })}
          min={20}
          max={40}
          step={1}
          onChange={setTariff}
        />
      </div>

      <div className="rounded-[20px] bg-[#062E25] p-6 text-white sm:p-10">
        <p className="text-lg tracking-[-0.02em] text-white/80">
          {t('result')}
        </p>
        <p
          className="mt-2 text-[56px] sm:text-[72px] font-medium tabular-nums text-solar"
          aria-live="polite"
        >
          {t('years', { years })}
        </p>
        <dl className="mt-6 border-t border-white/25">
          {rows.map(({ key, value }) => (
            <div
              key={key}
              className="flex items-baseline justify-between gap-6 border-b border-white/25 py-4"
            >
              <dt className="text-base text-white/80">{t(`rows.${key}`)}</dt>
              <dd className="whitespace-nowrap text-lg font-medium tabular-nums">
                {value < 0 ? '−' : ''}CHF {chf(Math.abs(value))}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="max-w-[900px] text-base tracking-[-0.02em] text-foreground/80 lg:col-span-2">
        {t('note', {
          price: chf(pricePerKwp),
          subsidy: chf(figures.subsidy.tier1ChfPerKwp),
          feedIn: figures.feedInRpPerKwh,
          running: RUNNING_CHF_PER_KWP,
        })}
      </p>
    </div>
  )
}

export default PaybackCalculator
