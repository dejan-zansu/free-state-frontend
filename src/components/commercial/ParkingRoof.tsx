'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import FigureTiles from '@/components/page/FigureTiles'
import RangeField from '@/components/page/RangeField'
import { chf } from '@/lib/pricing/public-cost-figures'

const KWP_PER_SPACE = 2.7
const KWH_PER_SPACE = 2540
const KWH_PER_CAR_AND_YEAR = 2700

const ParkingRoof = () => {
  const t = useTranslations('solarCarport.size')
  const [spaces, setSpaces] = useState(40)
  const kwh = spaces * KWH_PER_SPACE

  return (
    <>
      <div className="mx-auto max-w-[760px]">
        <RangeField
          label={t('spaces')}
          value={spaces}
          display={String(spaces)}
          min={10}
          max={200}
          step={5}
          onChange={setSpaces}
        />
      </div>
      <FigureTiles
        items={[
          {
            icon: 'module',
            value: `${Math.round(spaces * KWP_PER_SPACE)} kWp`,
            label: t('power'),
          },
          {
            icon: 'sun',
            value: `${chf(Math.round(kwh / 1000) * 1000)} kWh`,
            label: t('yield'),
          },
          {
            icon: 'car',
            value: String(Math.round(kwh / KWH_PER_CAR_AND_YEAR)),
            label: t('cars'),
          },
        ]}
        note={t('note')}
      />
    </>
  )
}

export default ParkingRoof
