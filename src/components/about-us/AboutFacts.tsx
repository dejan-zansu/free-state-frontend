import { useTranslations } from 'next-intl'
import IconColumns from '@/components/IconColumns'

const FACTS = [
  { key: 'experience', icon: 'module' },
  { key: 'founded', icon: 'calendar' },
  { key: 'offices', icon: 'place' },
  { key: 'member', icon: 'warranty' },
] as const

const AboutFacts = () => {
  const t = useTranslations('aboutUs.facts')

  return (
    <section className="relative w-full bg-[#FDFFF5] py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[106px]">
        <h2 className="mb-12 lg:mb-20 text-foreground text-3xl sm:text-4xl lg:text-[45px] font-medium text-center">
          {t('title')}
        </h2>
        <IconColumns
          items={FACTS.map(({ key, icon }) => ({
            icon,
            title: t(`${key}.title`),
            body: t(`${key}.body`),
          }))}
        />
      </div>
    </section>
  )
}

export default AboutFacts
