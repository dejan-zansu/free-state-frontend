import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

const MODELS = [
  {
    key: 'free',
    href: '/solar-free',
    image:
      '/images/photography/pv-house-gable-green-hills-countryside-1151.webp',
  },
  {
    key: 'abo',
    href: '/solar-abo',
    image:
      '/images/photography/tiled-roof-four-black-modules-wooden-gable-0718.webp',
  },
  {
    key: 'direct',
    href: '/solar-direct',
    image: '/images/photography/house-roof-black-pv-two-faces-clouds-0709.webp',
  },
] as const

const SolutionsSection = () => {
  const t = useTranslations('cost.models')

  return (
    <section className="relative w-full bg-[#F2F4E8] py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[106px]">
        <div className="flex flex-col items-center text-center mb-10 lg:mb-16">
          <h2 className="text-foreground text-3xl sm:text-4xl lg:text-[45px] font-medium text-balance">
            {t('title')}
          </h2>

          <p className="mt-5 text-foreground/80 text-lg lg:text-[22px] tracking-[-0.02em] max-w-[640px]">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
          {MODELS.map(({ key, href, image }) => (
            <Link key={key} href={href} className="group flex flex-col">
              <div className="relative w-full aspect-[3/2] mb-6 overflow-hidden rounded-[16px]">
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out-quint group-hover:scale-[1.04] motion-reduce:transform-none"
                />
              </div>
              <p className="text-foreground/80 text-base">{t(`${key}.name`)}</p>
              <h3 className="mt-2 text-foreground text-[22px] font-bold text-balance">
                {t(`${key}.headline`)}
              </h3>
              <p className="mt-3 mb-5 text-foreground/80 text-base">
                {t(`${key}.tagline`)}
              </p>
              <span className="mt-auto inline-flex items-center gap-2 text-foreground text-base font-medium group-hover:underline group-hover:underline-offset-4">
                {t(`${key}.cta`)}
                <ArrowRight
                  className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
                  aria-hidden
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SolutionsSection
