import { useTranslations } from 'next-intl'
import IconColumns from '@/components/IconColumns'

const TOPICS = [
  { key: 'advice', icon: 'team' },
  { key: 'invoice', icon: 'contract' },
  { key: 'service', icon: 'service' },
  { key: 'fault', icon: 'phone' },
] as const

const ContactTopics = () => {
  const t = useTranslations('contactPage.topics')

  return (
    <section className="w-full bg-[#FDFFF5] py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[106px]">
        <h2 className="mb-12 lg:mb-20 text-center text-foreground text-3xl sm:text-4xl lg:text-[45px] font-medium">
          {t('title')}
        </h2>
        <IconColumns
          items={TOPICS.map(({ key, icon }) => ({
            icon,
            title: t(`items.${key}.title`),
            body: t(`items.${key}.body`),
          }))}
        />
      </div>
    </section>
  )
}

export default ContactTopics
