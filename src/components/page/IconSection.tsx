import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import IconColumns from '@/components/IconColumns'
import type { EnergyIconName } from '@/components/icons/EnergyIcon'
import PageSection from './PageSection'

interface IconSectionProps {
  namespace: string
  icons: Record<string, EnergyIconName>
  numbered?: boolean
  tone?: 'cream' | 'sage'
  id?: string
  values?: Record<string, string>
  children?: ReactNode
}

const IconSection = ({
  namespace,
  icons,
  numbered = false,
  tone,
  id,
  values,
  children,
}: IconSectionProps) => {
  const t = useTranslations(namespace)

  return (
    <PageSection
      title={t('title')}
      description={t.has('description') ? t('description') : undefined}
      tone={tone}
      id={id}
    >
      <IconColumns
        as={numbered ? 'ol' : 'ul'}
        items={Object.entries(icons).map(([key, icon], index) => ({
          icon,
          title: `${numbered ? `${index + 1}. ` : ''}${t(`items.${key}.title`, values)}`,
          body: t(`items.${key}.body`, values),
        }))}
      />
      {children && (
        <div className="mt-12 flex flex-wrap justify-center gap-3 lg:mt-16">
          {children}
        </div>
      )}
    </PageSection>
  )
}

export default IconSection
