import { useTranslations } from 'next-intl'
import type { EnergyIconName } from '@/components/icons/EnergyIcon'
import PageSection from './PageSection'
import TopicCards from './TopicCards'

interface TopicSectionProps {
  namespace: string
  topics: { key: string; href: string; icon?: EnergyIconName; image?: string }[]
  tone?: 'cream' | 'sage'
  id?: string
}

const TopicSection = ({ namespace, topics, tone, id }: TopicSectionProps) => {
  const t = useTranslations(namespace)
  const tKit = useTranslations('pageKit')

  return (
    <PageSection
      title={t('title')}
      description={t.has('description') ? t('description') : undefined}
      tone={tone}
      id={id}
    >
      <TopicCards
        cta={tKit('more')}
        items={topics.map(({ key, ...topic }) => ({
          ...topic,
          title: t(`items.${key}.title`),
          body: t(`items.${key}.body`),
        }))}
      />
    </PageSection>
  )
}

export default TopicSection
