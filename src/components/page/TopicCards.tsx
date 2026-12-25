import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import type { ComponentProps } from 'react'
import EnergyIcon, { type EnergyIconName } from '@/components/icons/EnergyIcon'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

export type TopicCard = {
  title: string
  body: string
  href: string
  image?: string
  icon?: EnergyIconName
}

const COLUMNS: Record<number, string> = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'sm:grid-cols-2 xl:grid-cols-4',
  5: 'sm:grid-cols-2 lg:grid-cols-3',
  6: 'sm:grid-cols-2 lg:grid-cols-3',
}

const TopicCards = ({ items, cta }: { items: TopicCard[]; cta: string }) => (
  <ul
    className={cn(
      'grid grid-cols-1 gap-x-8 gap-y-10 sm:gap-y-12',
      COLUMNS[items.length] ?? 'md:grid-cols-3'
    )}
  >
    {items.map(({ title, body, href, image, icon }) => (
      <li key={href}>
        <Link
          href={href as ComponentProps<typeof Link>['href']}
          data-icon-host
          className={cn(
            'group flex h-full',
            image ? 'flex-col' : 'gap-5 sm:flex-col sm:gap-0'
          )}
        >
          <div
            className={cn(
              'relative shrink-0 overflow-hidden bg-[linear-gradient(180deg,#DCE6E1_0%,#C3D5CD_100%)]',
              image
                ? 'mb-6 aspect-[3/2] w-full rounded-[20px]'
                : 'size-[88px] rounded-[16px] sm:mb-6 sm:aspect-[3/2] sm:size-auto sm:w-full sm:rounded-[20px]'
            )}
          >
            {image ? (
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-500 ease-out-quint group-hover:scale-[1.04] motion-reduce:transform-none"
              />
            ) : (
              icon && (
                <div className="absolute inset-0 grid place-items-center max-sm:[&>svg]:size-14">
                  <EnergyIcon name={icon} size={120} />
                </div>
              )
            )}
          </div>
          <div className="flex grow flex-col items-start">
            <h3 className="text-[22px] font-bold text-balance">{title}</h3>
            <p className="mt-2 mb-4 text-base sm:mt-3 sm:mb-5 tracking-[-0.02em] text-foreground/80">
              {body}
            </p>
            <span className="mt-auto inline-flex items-center gap-2 text-base font-medium group-hover:underline group-hover:underline-offset-4">
              {cta}
              <span className="sr-only">: {title}</span>
              <ArrowRight
                className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
                aria-hidden
              />
            </span>
          </div>
        </Link>
      </li>
    ))}
  </ul>
)

export default TopicCards
