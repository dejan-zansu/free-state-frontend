import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface PageSectionProps {
  title?: string
  description?: string
  tone?: 'cream' | 'sage'
  id?: string
  className?: string
  children: ReactNode
}

const PageSection = ({
  title,
  description,
  tone = 'cream',
  id,
  className,
  children,
}: PageSectionProps) => (
  <section
    id={id}
    className={cn(
      'relative w-full scroll-mt-24 py-16 md:py-24 text-foreground',
      tone === 'cream' ? 'bg-[#FDFFF5]' : 'bg-[#F2F4E8]',
      className
    )}
  >
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[106px]">
      {title && (
        <div className="mb-12 flex flex-col items-center text-center lg:mb-16">
          <h2 className="max-w-[900px] text-3xl sm:text-4xl lg:text-[45px] font-medium text-balance">
            {title}
          </h2>
          {description && (
            <p className="mt-5 max-w-[680px] text-lg lg:text-[22px] tracking-[-0.02em] text-foreground/80">
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </div>
  </section>
)

export default PageSection
