'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useState } from 'react'
import FigureTiles from '@/components/page/FigureTiles'
import RangeField from '@/components/page/RangeField'
import { chf } from '@/lib/pricing/public-cost-figures'

const USABLE_KWH_PER_CAR = 30
const KW_PER_STATION = 10
const BASE_LOAD_KW = 40

const FleetBattery = () => {
  const t = useTranslations('commercialBidirectional.fleet')
  const locale = useLocale()
  const [cars, setCars] = useState(8)
  const energy = cars * USABLE_KWH_PER_CAR
  const power = cars * KW_PER_STATION
  const hours = energy / Math.min(BASE_LOAD_KW, power)

  return (
    <>
      <div className="mx-auto max-w-[760px]">
        <RangeField
          label={t('cars')}
          value={cars}
          display={String(cars)}
          min={4}
          max={50}
          step={1}
          onChange={setCars}
        />
      </div>
      <FigureTiles
        items={[
          { icon: 'car', value: `${chf(energy)} kWh`, label: t('energy') },
          { icon: 'wallbox', value: `${power} kW`, label: t('power') },
          {
            icon: 'hall',
            value: t('hours', {
              hours: hours.toLocaleString(
                locale === 'en' ? 'en' : `${locale}-CH`,
                {
                  maximumFractionDigits: 1,
                }
              ),
            }),
            label: t('time'),
          },
        ]}
        note={t('note')}
      />
    </>
  )
}

export default FleetBattery
