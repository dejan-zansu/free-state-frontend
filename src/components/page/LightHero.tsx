import Image from 'next/image'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface LightHeroProps {
  title: string
  description?: string
  image?: string
  imageAlt?: string
  imageClassName?: string
  imageTall?: boolean
  children?: ReactNode
}

const LightHero = ({
  title,
  description,
  image,
  imageAlt = '',
  imageClassName = 'object-center',
  imageTall = false,
  children,
}: LightHeroProps) => (
  <section className="relative z-20 overflow-hidden rounded-b-[40px] bg-[#F2F4E8] pt-32 lg:pt-[140px] text-foreground">
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[106px]">
      <div className="flex flex-col items-center text-center">
        <h1 className="max-w-[1000px] text-4xl sm:text-5xl md:text-6xl lg:text-[70px] font-medium text-balance">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-[680px] text-lg lg:text-[22px] tracking-[-0.02em] text-foreground/80">
            {description}
          </p>
        )}
        {children && (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {children}
          </div>
        )}
      </div>

      {image ? (
        <div
          className={cn(
            'relative mt-12 mb-10 aspect-[4/3] overflow-hidden rounded-[20px] sm:aspect-[2/1] lg:mt-14 lg:mb-14',
            !imageTall && 'lg:aspect-[2.4/1]'
          )}
        >
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(min-width: 1440px) 1228px, 100vw"
            className={`object-cover ${imageClassName}`}
          />
        </div>
      ) : (
        <div className="h-14 lg:h-20" />
      )}
    </div>
  </section>
)

export default LightHero
