'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import EnergyIcon, { type EnergyIconName } from '@/components/icons/EnergyIcon'
import { cn } from '@/lib/utils'

type Node = 'modules' | 'house' | 'battery' | 'grid'

const NODES: { key: Node; icon: EnergyIconName; x: number; y: number }[] = [
  { key: 'modules', icon: 'module', x: 300, y: 110 },
  { key: 'battery', icon: 'battery', x: 90, y: 270 },
  { key: 'house', icon: 'house', x: 300, y: 270 },
  { key: 'grid', icon: 'grid', x: 510, y: 270 },
]

const LINES = {
  modulesHouse: 'M300 110V270',
  modulesBattery: 'M300 110H130a40 40 0 0 0-40 40V270',
  modulesGrid: 'M300 110H470a40 40 0 0 1 40 40V270',
  batteryHouse: 'M90 270H300',
  gridHouse: 'M510 270H300',
}

const TIMES: {
  key: string
  lines: (keyof typeof LINES)[]
  nodes: Node[]
}[] = [
  {
    key: 'morning',
    lines: ['modulesHouse', 'batteryHouse'],
    nodes: ['modules', 'battery', 'house'],
  },
  {
    key: 'noon',
    lines: ['modulesHouse', 'modulesBattery', 'modulesGrid'],
    nodes: ['modules', 'battery', 'house', 'grid'],
  },
  {
    key: 'evening',
    lines: ['batteryHouse'],
    nodes: ['battery', 'house'],
  },
  {
    key: 'winter',
    lines: ['modulesHouse', 'gridHouse'],
    nodes: ['modules', 'house', 'grid'],
  },
]

const EnergyDay = () => {
  const t = useTranslations('pageKit.day')
  const [active, setActive] = useState(1)
  const current = TIMES[active]

  return (
    <div className="grid items-center gap-x-20 gap-y-10 lg:grid-cols-2">
      <div className="w-full rounded-[20px] bg-[linear-gradient(180deg,#DCE6E1_0%,#C3D5CD_100%)] py-7 sm:py-0">
        <div className="relative aspect-[5/3]">
          <svg
            viewBox="0 0 600 360"
            className="absolute inset-0 size-full"
            fill="none"
            aria-hidden
          >
            {Object.entries(LINES).map(([key, d]) => (
              <path key={key} d={d} stroke="#062E25" strokeOpacity="0.2" />
            ))}
            {current.lines.map(line => (
              <g key={`${current.key}-${line}`} strokeLinecap="round">
                <path d={LINES[line]} stroke="#036B53" strokeWidth="6" />
                <path
                  d={LINES[line]}
                  className="flow-line"
                  stroke="#B7FE1A"
                  strokeWidth="3"
                  strokeDasharray="2 22"
                />
              </g>
            ))}
          </svg>
          {NODES.map(({ key, icon, x, y }) => (
            <div
              key={key}
              className="absolute flex w-28 -translate-x-1/2 -translate-y-[36px] flex-col items-center sm:-translate-y-[44px]"
              style={{ left: `${x / 6}%`, top: `${y / 3.6}%` }}
            >
              <span
                className={cn(
                  'grid size-[72px] place-items-center rounded-full border border-[#062E25]/30 bg-[#FDFFF5] transition-opacity duration-300 sm:size-[88px]',
                  !current.nodes.includes(key) && '[&>svg]:opacity-30'
                )}
              >
                <EnergyIcon name={icon} size={44} />
              </span>
              <span
                className={cn(
                  'text-center text-base font-medium',
                  key === 'modules' ? 'absolute bottom-full mb-1' : 'mt-1'
                )}
              >
                {t(`nodes.${key}`)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <ol className="border-t border-foreground/20">
        {TIMES.map(({ key }, index) => {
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
                    'size-4 shrink-0 rounded-full border border-foreground transition-colors duration-300',
                    isActive && 'bg-solar'
                  )}
                  aria-hidden
                />
                <span className="text-[22px] font-bold underline-offset-4 group-hover:underline group-focus-visible:underline">
                  {t(`times.${key}.title`)}
                </span>
              </button>
              <div
                className={cn(
                  'grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none',
                  isActive ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                )}
              >
                <p className="min-h-0 overflow-hidden pl-9 text-lg tracking-[-0.02em] text-foreground/80">
                  <span className="block pb-6">{t(`times.${key}.body`)}</span>
                </p>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export default EnergyDay
