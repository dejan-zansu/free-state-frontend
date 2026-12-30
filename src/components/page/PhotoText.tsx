import { Check } from 'lucide-react'
import Image from 'next/image'
import type { ReactNode } from 'react'
import EnergyIcon, { type EnergyIconName } from '@/components/icons/EnergyIcon'
import { cn } from '@/lib/utils'

interface PhotoTextProps {
  title: string
  paragraphs?: string[]
  bullets?: string[]
  image?: string
  imageAlt?: string
  imageClassName?: string
  icon?: EnergyIconName
  photoRight?: boolean
  portrait?: boolean
  tone?: 'cream' | 'sage'
  children?: ReactNode
}

const PhotoText = ({
  title,
  paragraphs = [],
  bullets = [],
  image,
  imageAlt = '',
  imageClassName,
  icon,
  photoRight = false,
  portrait = false,
  tone = 'cream',
  children,
}: PhotoTextProps) => (
  <section
    className={cn(
      'relative w-full py-16 md:py-24 text-foreground',
      tone === 'cream' ? 'bg-[#FDFFF5]' : 'bg-[#F2F4E8]'
    )}
  >
    <div className="mx-auto grid max-w-[1440px] items-center gap-x-20 gap-y-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-[106px]">
      <div
        data-icon-host
        className={cn(
          'relative w-full overflow-hidden rounded-[20px] bg-[linear-gradient(180deg,#DCE6E1_0%,#C3D5CD_100%)]',
          portrait
            ? 'mx-auto aspect-[2/3] max-w-[440px]'
            : 'aspect-[4/3] lg:aspect-[1/1]',
          photoRight && 'lg:order-last'
        )}
      >
        {image ? (
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes={portrait ? '440px' : '(min-width: 1024px) 50vw, 100vw'}
            className={cn('object-cover', imageClassName)}
          />
        ) : (
          icon && (
            <div className="absolute inset-0 grid place-items-center">
              <EnergyIcon name={icon} size={220} />
            </div>
          )
        )}
      </div>

      <div>
        <h2 className="text-3xl sm:text-4xl lg:text-[45px] font-medium text-balance">
          {title}
        </h2>
        {paragraphs.map(paragraph => (
          <p
            key={paragraph}
            className="mt-6 text-lg tracking-[-0.02em] text-foreground/80"
          >
            {paragraph}
          </p>
        ))}
        {bullets.length > 0 && (
          <ul className="mt-8 border-t border-foreground/20">
            {bullets.map(bullet => (
              <li
                key={bullet}
                className="flex gap-4 border-b border-foreground/20 py-4 text-lg tracking-[-0.02em]"
              >
                <Check
                  className="mt-1 size-5 shrink-0 text-[#036B53]"
                  aria-hidden
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}
        {children && (
          <div className="mt-8 flex flex-wrap gap-3">{children}</div>
        )}
      </div>
    </div>
  </section>
)

export default PhotoText
