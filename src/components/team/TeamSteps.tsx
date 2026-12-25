import { useTranslations } from 'next-intl'
import EnergyIcon, { type EnergyIconName } from '@/components/icons/EnergyIcon'
import { LinkButton } from '@/components/ui/link-button'

const STEPS: { key: string; icon: EnergyIconName }[] = [
  { key: 'roof', icon: 'roof' },
  { key: 'visit', icon: 'team' },
  { key: 'offer', icon: 'contract' },
  { key: 'build', icon: 'sun' },
]

const TeamSteps = () => {
  const t = useTranslations('team.steps')

  return (
    <section className="relative w-full bg-[#FDFFF5] py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[106px]">
        <div className="flex flex-col items-center text-center mb-12 lg:mb-20">
          <h2 className="text-foreground text-3xl sm:text-4xl lg:text-[45px] font-medium text-center">
            {t('title')}
          </h2>

          <p className="mt-5 text-foreground text-lg lg:text-[22px] tracking-[-0.02em] max-w-[562px]">
            {t('subtitle')}
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 lg:gap-0">
          {STEPS.map((step, index) => (
            <li
              key={step.key}
              data-icon-host
              className="flex flex-col items-start lg:px-8 lg:first:pl-0 lg:last:pr-0 lg:not-first:border-l lg:border-foreground/20"
            >
              <EnergyIcon
                name={step.icon}
                size={72}
                className="text-foreground"
              />
              <h3 className="mt-6 lg:mt-8 text-foreground text-[22px] font-bold">
                {index + 1}. {t(`items.${step.key}.title`)}
              </h3>
              <p className="mt-3 text-foreground/80 text-base tracking-[-0.02em]">
                {t(`items.${step.key}.body`)}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-12 lg:mt-16 flex justify-center">
          <LinkButton href="/calculator" variant="primary">
            {t('cta')}
          </LinkButton>
        </div>
      </div>
    </section>
  )
}

export default TeamSteps
