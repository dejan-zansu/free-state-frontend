import AboutFacts from '@/components/about-us/AboutFacts'
import AboutFreeState from '@/components/about-us/AboutFreeState'
import FeaturedProject from '@/components/about-us/FeaturedProject'
import FounderSection from '@/components/about-us/FounderSection'
import LocationsCTA from '@/components/about-us/LocationsCTA'
import SolutionsSection from '@/components/about-us/SolutionsSection'
import ContactMap from '@/components/ContactMap'
import PageHero from '@/components/PageHero'
import { LinkButton } from '@/components/ui/link-button'
import { useTranslations } from 'next-intl'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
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
    pathname: '/about-us',
    title: t('aboutUs.title') || '',
    description: t('aboutUs.description') || '',
  })
}

const AboutUsPage = () => {
  const t = useTranslations('aboutUs')
  return (
    <div>
      <div className="bg-[#EAEDDF]">
        <PageHero
          backgroundImage="/images/photography/installer-carrying-module-roof-ridge-scaffold-1219.webp"
          overlayClassName="bg-[linear-gradient(180deg,rgba(6,46,37,0.82)_0%,rgba(6,46,37,0.62)_60%,rgba(6,46,37,0.5)_100%)]"
          className="bg-[#062E25]"
          title={t('hero.title')}
          titleClassName="normal-case"
          description={t('hero.description')}
          descriptionClassName="max-w-[640px]"
        >
          <div className="mt-8 pb-16">
            <LinkButton href="/portfolio" variant="primary">
              {t('hero.cta')}
            </LinkButton>
          </div>
        </PageHero>
      </div>

      <AboutFreeState />
      <AboutFacts />
      <FounderSection />
      <FeaturedProject />
      <SolutionsSection />
      <LocationsCTA />
      <ContactMap />
    </div>
  )
}

export default AboutUsPage
