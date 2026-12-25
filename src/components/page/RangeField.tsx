'use client'

import { useId } from 'react'

interface RangeFieldProps {
  label: string
  value: number
  display: string
  min: number
  max: number
  step: number
  onChange: (value: number) => void
}

const RangeField = ({
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
}: RangeFieldProps) => {
  const id = useId()

  return (
    <div>
      <div className="flex items-baseline justify-between gap-6">
        <label htmlFor={id} className="text-lg tracking-[-0.02em]">
          {label}
        </label>
        <output
          htmlFor={id}
          className="shrink-0 text-[22px] font-medium whitespace-nowrap tabular-nums"
        >
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={event => onChange(Number(event.target.value))}
        className="range-field mt-3 w-full"
        style={{
          backgroundSize: `${((value - min) / (max - min)) * 100}% 100%`,
        }}
      />
    </div>
  )
}

export default RangeField
