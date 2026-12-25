import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import AdvisorSection from '@/components/page/AdvisorSection'
import IconSection from '@/components/page/IconSection'
import LightHero from '@/components/page/LightHero'
import { LinkButton } from '@/components/ui/link-button'
import PortfolioProjects from '@/components/PortfolioProjects'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return generateSEOMetadata({
    locale: locale as SiteLocale,
    pathname: '/portfolio',
    title: t('portfolio.title') || '',
    description: t('portfolio.description') || '',
  })
}

const PortfolioPage = async () => {
  const t = await getTranslations('portfolioPage')

  return (
    <>
      <LightHero title={t('hero.title')} description={t('hero.description')} />
      <PortfolioProjects />
      <IconSection
        namespace="portfolioPage.path"
        icons={{ check: 'roof', build: 'module', run: 'meter' }}
        numbered
      >
        <LinkButton href="/how-it-works" variant="outline-primary">
          {t('path.cta')}
        </LinkButton>
      </IconSection>
      <AdvisorSection namespace="portfolioPage" advisor="ivan" />
    </>
  )
}

export default PortfolioPage
