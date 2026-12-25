'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import RangeBars from '@/components/page/RangeBars'
import RangeField from '@/components/page/RangeField'

const CHARGING_KW = 11
const KWH_PER_CAR = 7.2
const HOURS = 8

const LoadSharing = () => {
  const t = useTranslations('chargingStations.load')
  const [cars, setCars] = useState(20)

  const atOnce = cars * CHARGING_KW
  const shared = Math.ceil((cars * KWH_PER_CAR) / HOURS)

  return (
    <>
      <div className="mx-auto mb-14 max-w-[760px]">
        <RangeField
          label={t('cars')}
          value={cars}
          display={String(cars)}
          min={4}
          max={100}
          step={2}
          onChange={setCars}
        />
      </div>
      <div aria-live="polite">
        <RangeBars
          items={[
            {
              label: t('atOnce'),
              value: `${atOnce} kW`,
              from: atOnce,
              to: atOnce,
            },
            {
              label: t('shared'),
              value: `${shared} kW`,
              from: shared,
              to: shared,
            },
          ]}
        />
      </div>
      <p className="mt-10 max-w-[860px] text-base tracking-[-0.02em] text-foreground/80">
        {t('note')}
      </p>
    </>
  )
}

export default LoadSharing
