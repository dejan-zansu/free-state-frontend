import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { LinkButton } from '@/components/ui/link-button'

const FounderSection = () => {
  const t = useTranslations('aboutUs.founder')
  const tIvan = useTranslations('team.grid.ivan')

  return (
    <section className="relative w-full overflow-hidden bg-[#F2F4E8] py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[106px] grid lg:grid-cols-[0.8fr_1fr] gap-x-20 gap-y-12 items-center">
        <div className="relative order-last aspect-[4/5] w-full max-w-[480px] overflow-hidden rounded-[30px] bg-[linear-gradient(180deg,#DCE6E1_0%,#C3D5CD_100%)] lg:order-first">
          <Image
            src="/images/team-ivan-320385.png"
            alt={tIvan('name')}
            fill
            sizes="(min-width: 1024px) 30rem, 100vw"
            className="object-cover object-top"
          />
        </div>

        <div>
          <h2 className="text-foreground text-3xl sm:text-4xl lg:text-[45px] font-medium text-balance">
            {t('title')}
          </h2>

          <p className="mt-6 text-foreground/80 text-lg lg:text-[22px] tracking-[-0.02em] max-w-[600px]">
            {t('description')}
          </p>

          <p className="mt-8 text-foreground text-lg font-semibold">
            {tIvan('name')}
          </p>
          <p className="mt-1 text-foreground/80 text-base">{t('role')}</p>

          <div className="mt-8">
            <LinkButton href="/team" variant="outline-primary">
              {t('cta')}
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FounderSection
