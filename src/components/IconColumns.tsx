import EnergyIcon, { type EnergyIconName } from '@/components/icons/EnergyIcon'
import { cn } from '@/lib/utils'

export type IconColumn = {
  icon: EnergyIconName
  title: string
  body: string
}

const IconColumns = ({
  items,
  as: List = 'ul',
}: {
  items: IconColumn[]
  as?: 'ul' | 'ol'
}) => (
  <List
    className={cn(
      'grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12 lg:gap-0',
      items.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
    )}
  >
    {items.map(item => (
      <li
        key={item.title}
        data-icon-host
        className="flex flex-col items-start lg:px-8 lg:first:pl-0 lg:last:pr-0 lg:not-first:border-l lg:border-foreground/20"
      >
        <EnergyIcon name={item.icon} size={72} className="text-foreground" />
        <h3 className="mt-6 lg:mt-8 text-foreground text-[22px] font-bold">
          {item.title}
        </h3>
        <p className="mt-3 text-foreground/80 text-base tracking-[-0.02em]">
          {item.body}
        </p>
      </li>
    ))}
  </List>
)

export default IconColumns
