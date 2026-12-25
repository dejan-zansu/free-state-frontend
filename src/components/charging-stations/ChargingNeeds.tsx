'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import FigureTiles from '@/components/page/FigureTiles'
import RangeField from '@/components/page/RangeField'
import { chf } from '@/lib/pricing/public-cost-figures'

const KWH_PER_100_KM = 18
const CHARGING_KW = 11
const YIELD_KWH_PER_KWP = 1000
const M2_PER_KWP = 5

const ChargingNeeds = () => {
  const t = useTranslations('chargingStations.needs')
  const [km, setKm] = useState(40)

  const kwhPerDay = (km * KWH_PER_100_KM) / 100
  const minutes = Math.round((kwhPerDay / CHARGING_KW) * 60)
  const hours = Math.floor(minutes / 60)
  const kwhPerYear = Math.round((kwhPerDay * 365) / 100) * 100
  const roof = Math.ceil((kwhPerYear / YIELD_KWH_PER_KWP) * M2_PER_KWP)

  return (
    <>
      <div className="mx-auto max-w-[760px]">
        <RangeField
          label={t('distance')}
          value={km}
          display={`${km} km`}
          min={10}
          max={200}
          step={5}
          onChange={setKm}
        />
      </div>
      <FigureTiles
        items={[
          {
            icon: 'wallbox',
            value:
              hours > 0
                ? t('hours', { hours, minutes: minutes % 60 })
                : t('minutes', { minutes }),
            label: t('results.time'),
          },
          {
            icon: 'meter',
            value: `${chf(kwhPerYear)} kWh`,
            label: t('results.year'),
          },
          { icon: 'roof', value: `${roof} m²`, label: t('results.roof') },
        ]}
        note={t('note')}
      />
    </>
  )
}

export default ChargingNeeds
