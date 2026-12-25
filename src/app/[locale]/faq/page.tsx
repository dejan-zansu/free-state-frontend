import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import AdvisorSection from '@/components/page/AdvisorSection'
import LightHero from '@/components/page/LightHero'
import FaqExplorer from '@/components/faq/FaqExplorer'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildFAQPageJsonLd } from '@/lib/seo/structured-data'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return generateSEOMetadata({
    locale: locale as SiteLocale,
    pathname: '/faq',
    title: t('faq.title') || '',
    description: t('faq.description') || '',
  })
}

const TOPICS = [
  { key: 'gettingStarted', icon: 'house', href: '/how-it-works' },
  { key: 'installation', icon: 'roof', href: '/how-it-works' },
  { key: 'howItWorks', icon: 'sun', href: '/solar-systems' },
  { key: 'costsAndPayment', icon: 'coins', href: '/cost' },
  { key: 'maintenance', icon: 'service', href: '/service' },
  { key: 'battery', icon: 'battery', href: '/energy-storage' },
  { key: 'environment', icon: 'module', href: '/repowering' },
] as const

const FAQPage = async () => {
  const t = await getTranslations('faqPage')

  const topics = TOPICS.map(({ key, icon, href }) => ({
    key,
    icon,
    title: t(`sections.${key}.title`),
    link: { label: t(`links.${key}`), href },
    items: Object.values(
      t.raw(`sections.${key}.items`) as Record<
        string,
        { question: string; answer: string }
      >
    ),
  }))

  return (
    <>
      <JsonLd data={buildFAQPageJsonLd(topics.flatMap(topic => topic.items))} />
      <LightHero title={t('hero.title')} description={t('hero.description')} />
      <FaqExplorer topics={topics} />
      <AdvisorSection namespace="faqPage" />
    </>
  )
}

export default FAQPage
