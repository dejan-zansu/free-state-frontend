import { cn } from '@/lib/utils'

interface RangeBarsProps {
  items: { label: string; value: string; from: number; to: number }[]
}

const RangeBars = ({ items }: RangeBarsProps) => {
  const max = Math.max(...items.map(item => item.to))

  return (
    <dl className="space-y-10">
      {items.map(({ label, value, from, to }, index) => (
        <div key={label}>
          <div className="flex flex-col gap-x-6 sm:flex-row sm:items-baseline sm:justify-between">
            <dt className="text-lg tracking-[-0.02em]">{label}</dt>
            <dd className="text-[22px] lg:text-[28px] font-medium tabular-nums">
              {value}
            </dd>
          </div>
          <div className="mt-3 flex h-5 w-full" aria-hidden>
            <div
              className={cn(
                'h-full rounded-l-full',
                from === to && 'rounded-r-full',
                index === items.length - 1 ? 'bg-[#062E25]' : 'bg-[#036B53]'
              )}
              style={{ width: `${(from / max) * 100}%` }}
            />
            {to > from && (
              <div
                className="h-full rounded-r-full bg-[repeating-linear-gradient(120deg,#062E25_0_3px,transparent_3px_9px)]"
                style={{ width: `${((to - from) / max) * 100}%` }}
              />
            )}
          </div>
        </div>
      ))}
    </dl>
  )
}

export default RangeBars
