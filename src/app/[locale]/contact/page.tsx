import ContactMap from '@/components/ContactMap'
import ContactForm from '@/components/contact/ContactForm'
import ContactHero from '@/components/contact/ContactHero'
import ContactTopics from '@/components/contact/ContactTopics'
import { getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return generateSEOMetadata({
    locale: locale as SiteLocale,
    pathname: '/contact',
    title: t('contact.title') || '',
    description: t('contact.description') || '',
  })
}

const ContactPage = () => (
  <div className="relative bg-background">
    <ContactHero />
    <ContactTopics />
    <ContactForm />
    <ContactMap />
  </div>
)

export default ContactPage
