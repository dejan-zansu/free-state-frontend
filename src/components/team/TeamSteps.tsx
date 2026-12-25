import { useTranslations } from 'next-intl'
import IconColumns from '@/components/IconColumns'
import { LinkButton } from '@/components/ui/link-button'

const STEPS = [
  { key: 'roof', icon: 'roof' },
  { key: 'visit', icon: 'team' },
  { key: 'offer', icon: 'contract' },
  { key: 'build', icon: 'sun' },
] as const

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

        <IconColumns
          as="ol"
          items={STEPS.map((step, index) => ({
            icon: step.icon,
            title: `${index + 1}. ${t(`items.${step.key}.title`)}`,
            body: t(`items.${step.key}.body`),
          }))}
        />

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
