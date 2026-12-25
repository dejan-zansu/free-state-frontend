import { useTranslations } from 'next-intl'
import FAQAccordionSection from '@/components/faq/FAQAccordionSection'

const PageFaq = ({ namespace }: { namespace: string }) => {
  const t = useTranslations(`${namespace}.faq`)
  const items = t.raw('items') as Record<
    string,
    { question: string; answer: string }
  >

  return (
    <div className="bg-[#FDFFF5]">
      <FAQAccordionSection title={t('title')} items={Object.values(items)} />
    </div>
  )
}

export default PageFaq
