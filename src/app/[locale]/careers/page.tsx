import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import AdvisorSection from '@/components/page/AdvisorSection'
import IconSection from '@/components/page/IconSection'
import LightHero from '@/components/page/LightHero'
import { LinkButton } from '@/components/ui/link-button'
import CareersStayInformed from '@/components/careers/CareersStayInformed'
import { COMPANY_MAIN_MAILTO_HREF } from '@/lib/company-contact'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return generateSEOMetadata({
    locale: locale as SiteLocale,
    pathname: '/careers',
    title: t('careers.title') || '',
    description: t('careers.description') || '',
  })
}

const CareersPage = async () => {
  const t = await getTranslations('careersPage')
  const mailHref = `${COMPANY_MAIN_MAILTO_HREF}?subject=${encodeURIComponent(t('hero.subject'))}`

  return (
    <>
      <LightHero
        title={t('hero.title')}
        description={t('hero.description')}
        image="/images/photography/installers-handing-module-on-roof-1196.webp"
        imageClassName="object-[50%_70%]"
      >
        <LinkButton href={mailHref}>{t('hero.cta')}</LinkButton>
      </LightHero>
      <IconSection
        namespace="careersPage.areas"
        icons={{
          roof: 'helmet',
          electric: 'inverter',
          planning: 'plan',
          advice: 'phone',
        }}
      />
      <IconSection
        namespace="careersPage.apply"
        icons={{ mail: 'contract', call: 'phone', meet: 'team' }}
        numbered
        tone="sage"
      />
      <CareersStayInformed />
      <AdvisorSection namespace="careersPage" advisor="ivan" />
    </>
  )
}

export default CareersPage
