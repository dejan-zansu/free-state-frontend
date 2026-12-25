'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const STEPS = [
  { key: 'evaporator', x: 110, y: 180 },
  { key: 'compressor', x: 300, y: 70 },
  { key: 'condenser', x: 490, y: 180 },
  { key: 'valve', x: 300, y: 290 },
] as const

const HeatPumpCycle = () => {
  const t = useTranslations('heatPumpsHowItWorks.cycle')
  const [active, setActive] = useState(0)

  return (
    <div className="grid items-center gap-x-20 gap-y-10 lg:grid-cols-2">
      <div className="rounded-[20px] bg-[linear-gradient(180deg,#DCE6E1_0%,#C3D5CD_100%)] p-4 sm:p-8">
        <svg
          viewBox="0 0 600 360"
          className="block w-full"
          fill="none"
          aria-hidden
        >
          <line
            x1="300"
            y1="112"
            x2="300"
            y2="248"
            stroke="#062E25"
            strokeOpacity="0.25"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
          <g strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M300 290H150a40 40 0 0 1-40-40V110a40 40 0 0 1 40-40h150"
              stroke="#6FA9B8"
            />
            <path
              d="M300 70h150a40 40 0 0 1 40 40v140a40 40 0 0 1-40 40H300"
              stroke="#D98B55"
            />
          </g>
          <path
            d="M300 290H150a40 40 0 0 1-40-40V110a40 40 0 0 1 40-40h300a40 40 0 0 1 40 40v140a40 40 0 0 1-40 40H300"
            className="flow-line"
            stroke="#FDFFF5"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="2 22"
          />
          {STEPS.map(({ key, x, y }, index) => (
            <g
              key={key}
              onClick={() => setActive(index)}
              className="cursor-pointer"
            >
              <circle
                cx={x}
                cy={y}
                r="38"
                stroke="#062E25"
                strokeWidth="2"
                className={cn(
                  'transition-colors duration-300',
                  index === active ? 'fill-[#B7FE1A]' : 'fill-[#FDFFF5]'
                )}
              />
              <text
                x={x}
                y={y + 9}
                textAnchor="middle"
                className="fill-[#062E25] text-[26px] font-medium"
              >
                {index + 1}
              </text>
            </g>
          ))}
          <text
            x="205"
            y="188"
            textAnchor="middle"
            className="fill-[#062E25] text-[22px]"
          >
            {t('outside')}
          </text>
          <text
            x="393"
            y="188"
            textAnchor="middle"
            className="fill-[#062E25] text-[22px]"
          >
            {t('inside')}
          </text>
        </svg>
      </div>

      <ol className="border-t border-foreground/20">
        {STEPS.map(({ key }, index) => {
          const isActive = index === active
          return (
            <li key={key} className="border-b border-foreground/20">
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-expanded={isActive}
                className="group flex w-full items-center gap-5 py-5 text-left"
              >
                <span
                  className={cn(
                    'grid size-10 shrink-0 place-items-center rounded-full border border-foreground text-base font-medium transition-colors duration-300',
                    isActive && 'bg-solar'
                  )}
                  aria-hidden
                >
                  {index + 1}
                </span>
                <span className="text-[22px] font-bold underline-offset-4 group-hover:underline group-focus-visible:underline">
                  {t(`steps.${key}.title`)}
                </span>
              </button>
              <div
                className={cn(
                  'grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none',
                  isActive ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                )}
              >
                <p className="min-h-0 overflow-hidden pl-[60px] text-lg tracking-[-0.02em] text-foreground/80">
                  <span className="block pb-6">{t(`steps.${key}.body`)}</span>
                </p>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export default HeatPumpCycle
