'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import FigureTiles from '@/components/page/FigureTiles'
import RangeField from '@/components/page/RangeField'
import {
  chf,
  subsidyForKwp,
  type CostFigures,
} from '@/lib/pricing/public-cost-figures'

const MODULE_KWP = 0.45
const SQUARE_METRES_PER_KWP = 5

const SubsidyCalculator = ({ rates }: { rates: CostFigures['subsidy'] }) => {
  const t = useTranslations('foerderung.calculator')
  const [kwp, setKwp] = useState(10)

  return (
    <>
      <div className="mx-auto max-w-[760px]">
        <RangeField
          label={t('power')}
          value={kwp}
          display={`${kwp} kWp`}
          min={3}
          max={rates.tier2MaxKwp - 1}
          step={1}
          onChange={setKwp}
        />
      </div>
      <FigureTiles
        items={[
          {
            icon: 'coins',
            value: `CHF ${chf(subsidyForKwp(kwp, rates))}`,
            label: t('payment'),
          },
          {
            icon: 'module',
            value: String(Math.ceil(kwp / MODULE_KWP)),
            label: t('modules'),
          },
          {
            icon: 'roof',
            value: `${kwp * SQUARE_METRES_PER_KWP} m²`,
            label: t('area'),
          },
        ]}
        note={t('note', {
          tier1: chf(rates.tier1ChfPerKwp),
          max1: rates.tier1MaxKwp,
          tier2: chf(rates.tier2ChfPerKwp),
          max2: rates.tier2MaxKwp,
        })}
      />
    </>
  )
}

export default SubsidyCalculator
